import {
    AnimationClip,
    Bone,
    BufferAttribute,
    BufferGeometry,
    CanvasTexture,
    ClampToEdgeWrapping,
    Euler,
    Float32BufferAttribute,
    FrontSide,
    MathUtils,
    Matrix4,
    Mesh,
    MeshStandardMaterial,
    NumberKeyframeTrack,
    Quaternion,
    QuaternionKeyframeTrack,
    SkinnedMesh,
    SRGBColorSpace,
    Texture,
    Uint16BufferAttribute,
    Vector3,
    VectorKeyframeTrack,
} from "three";

export { DEFAULT_ASSET_BASE_URL, createMotion } from "./orbitMotion";

export const GAIT_DISTANCE = 0.44;
export const MODEL_SCALE = 0.76 / 1.7;

const UP = new Vector3(0, 1, 0);

function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

function damp(value, target, lambda, dt) {
    return value + (target - value) * (1 - Math.exp(-lambda * dt));
}

function stepPlanet(m, dt, auto, reduced, autoRoll = -0.032) {
    m.time += dt;
    if (!auto) {
        m.dragging = false;
        m.planetVelocity = m.pitchVelocity = 0;
        m.dragTarget = m.planetAngle;
        m.pitchTarget = m.pitchAngle;
        return;
    }
    if (m.dragging) {
        const acceleration = 90 * (m.dragTarget - m.planetAngle) - 18 * m.planetVelocity;
        m.planetVelocity += acceleration * dt;
    } else {
        const desired = auto && !reduced && m.time - m.lastInteraction > 3.5 ? autoRoll : 0;
        m.planetVelocity = damp(m.planetVelocity, desired, reduced ? 12 : 5, dt);
    }
    m.planetVelocity = clamp(m.planetVelocity, -1.15, 1.15);
    m.planetAngle += m.planetVelocity * dt;
}

export function createGlobeMotion() {
    return {
        delta: new Quaternion(),
        orientation: new Quaternion().setFromEuler(new Euler(0.1, 0.5, 0)),
        angular: new Vector3(),
        route: 0,
    };
}

export function stepGlobeMotion(globe, m, dt, auto, reduced) {
    const roaming = auto && !reduced && !m.dragging && m.time - m.lastInteraction > 3.5;
    if (roaming) globe.route += 0.24 * dt;
    stepPlanet(m, dt, auto, reduced, -0.24 * Math.cos(globe.route));
    if (!auto) {
        globe.angular.set(0, 0, 0);
        return;
    }
    if (m.dragging) {
        m.pitchVelocity += (70 * (m.pitchTarget - m.pitchAngle) - 17 * m.pitchVelocity) * dt;
    } else {
        m.pitchVelocity = MathUtils.damp(
            m.pitchVelocity,
            roaming ? 0.24 * Math.sin(globe.route) : 0,
            6,
            dt
        );
    }
    m.pitchVelocity = MathUtils.clamp(m.pitchVelocity, -0.55, 0.55);
    m.pitchAngle += m.pitchVelocity * dt;
    globe.angular.set(m.pitchVelocity, m.planetVelocity * 0.45, -m.planetVelocity);
    const speed = globe.angular.length();
    if (speed > 1e-8) {
        globe.delta.setFromAxisAngle(globe.angular.multiplyScalar(1 / speed), speed * dt);
        globe.orientation.premultiply(globe.delta).normalize();
    }
}

export function createSurfaceMotion() {
    return {
        current: new Vector3(0, 1, 0),
        target: new Vector3(0, 1, 0),
        velocity: new Vector3(),
        error: new Vector3(),
        worldNormal: new Vector3(),
        worldVelocity: new Vector3(),
        inverse: new Quaternion(),
        initialized: false,
    };
}

export function stepSurface(s, m, rotation, screenUp, dt, reduced, paused = false) {
    s.inverse.copy(rotation).invert();
    s.target.copy(screenUp).applyQuaternion(s.inverse).normalize();
    if (!s.initialized) {
        s.current.copy(s.target);
        s.initialized = true;
    }
    if (paused) {
        s.velocity.set(0, 0, 0);
        s.worldVelocity.set(0, 0, 0);
        s.worldNormal.copy(s.current).applyQuaternion(rotation);
        m.characterVelocity = 0;
        m.activity = MathUtils.damp(m.activity, 0, 10, dt);
        return;
    }
    const cosine = MathUtils.clamp(s.current.dot(s.target), -1, 1);
    const angle = Math.acos(cosine);
    s.error.copy(s.target).addScaledVector(s.current, -cosine);
    if (s.error.lengthSq() > 1e-12) s.error.normalize().multiplyScalar(angle);
    const stiffness = reduced ? 110 : 48;
    const damping = reduced ? 21 : 11;
    s.velocity.addScaledVector(s.error, stiffness * dt).multiplyScalar(Math.exp(-damping * dt));
    s.velocity.addScaledVector(s.current, -s.velocity.dot(s.current));
    s.current.addScaledVector(s.velocity, dt).normalize();
    s.velocity.addScaledVector(s.current, -s.velocity.dot(s.current));
    s.worldNormal.copy(s.current).applyQuaternion(rotation);
    s.worldVelocity.copy(s.velocity).applyQuaternion(rotation);
    const speed = s.velocity.length();
    m.characterTarget = Math.atan2(s.target.x, s.target.y);
    m.characterAngle = Math.atan2(s.current.x, s.current.y);
    if (Math.abs(s.worldVelocity.x) > 0.012) m.direction = Math.sign(s.worldVelocity.x);
    m.characterVelocity = speed * m.direction;
    m.activity = MathUtils.damp(m.activity, MathUtils.smoothstep(speed, 4e-3, 0.022), 9, dt);
    m.phase += ((speed * 2.25) / GAIT_DISTANCE) * Math.PI * 2 * dt;
}

export function disposeScene(scene) {
    const textures = new Set();
    const materials = new Set();
    const geometries = new Set();
    const skeletons = new Set();
    scene.traverse((node) => {
        if (!(node instanceof Mesh)) return;
        geometries.add(node.geometry);
        if (node instanceof SkinnedMesh) skeletons.add(node.skeleton);
        const list = Array.isArray(node.material) ? node.material : [node.material];
        for (const material of list) {
            materials.add(material);
            for (const value of Object.values(material)) {
                if (value instanceof Texture) textures.add(value);
            }
        }
    });
    geometries.forEach((geometry) => geometry.dispose());
    skeletons.forEach((skeleton) => skeleton.dispose());
    materials.forEach((material) => material.dispose());
    textures.forEach((texture) => {
        texture.dispose();
        if (typeof ImageBitmap !== "undefined" && texture.image instanceof ImageBitmap) {
            texture.image.close();
        }
    });
}

export function surfaceRadius(surface, x, y, z) {
    const u = ((((Math.atan2(x, z) / (2 * Math.PI)) % 1) + 1) % 1) * surface.width;
    const v = (Math.acos(Math.max(-1, Math.min(1, y))) / Math.PI) * (surface.height - 1);
    const x0 = Math.floor(u);
    const x1 = (x0 + 1) % surface.width;
    const y0 = Math.floor(v);
    const y1 = Math.min(y0 + 1, surface.height - 1);
    const tx = u - x0;
    const ty = v - y0;
    const a =
        surface.radii[y0 * surface.width + x0] * (1 - tx) +
        surface.radii[y0 * surface.width + x1] * tx;
    const b =
        surface.radii[y1 * surface.width + x0] * (1 - tx) +
        surface.radii[y1 * surface.width + x1] * tx;
    return a * (1 - ty) + b * ty;
}

export function makeSeamlessRun(source) {
    const reference = source.tracks.reduce((best, track) =>
        track.times.length > best.times.length ? track : best
    );
    const start = reference.times[0];
    const last = reference.times[reference.times.length - 1];
    const intervals = Array.from(reference.times)
        .slice(1)
        .map((time, i) => time - reference.times[i])
        .sort((a, b) => a - b);
    const step = intervals.length ? intervals[Math.floor(intervals.length / 2)] : 1 / 24;
    const period = Math.max(step, last - start + step);
    const frames = Math.max(40, Math.ceil(period * 120));
    const quaternion = new Quaternion();

    const tracks = source.tracks.map((track) => {
        const count = track.times.length;
        const size = track.getValueSize();
        const knots = Array.from(track.times, (time) => time - start);
        const samples = Array.from(track.values);
        const isRotation = track.name.endsWith(".quaternion");
        const isMorph = track.name.endsWith(".morphTargetInfluences");

        if (isRotation) {
            for (let i = 1; i < count; i++) {
                let dot = 0;
                for (let c = 0; c < 4; c++) dot += samples[(i - 1) * 4 + c] * samples[i * 4 + c];
                if (dot < 0) {
                    for (let c = 0; c < 4; c++) samples[i * 4 + c] *= -1;
                }
            }
        }

        const times = [];
        const values = [];
        for (let frame = 0; frame <= frames; frame++) {
            const time = frame === frames ? 0 : (frame / frames) * period;
            times.push((frame / frames) * period);
            let index = 0;
            while (index < count - 1 && knots[index + 1] <= time) index++;
            const previous = (index - 1 + count) % count;
            const next = (index + 1) % count;
            const after = (index + 2) % count;
            const t1 = knots[index];
            const t2 = next === 0 ? period + knots[0] : knots[next];
            const t0 = previous > index ? knots[previous] - period : knots[previous];
            const t3 = after <= next ? knots[after] + period : knots[after];
            const afterTime = t3 <= t2 ? t3 + period : t3;
            const length = Math.max(t2 - t1, 1e-6);
            const u = Math.max(0, Math.min(1, (time - t1) / length));

            for (let c = 0; c < size; c++) {
                const p0 = samples[previous * size + c];
                const p1 = samples[index * size + c];
                const p2 = samples[next * size + c];
                const p3 = samples[after * size + c];
                const a = count < 3 ? 0 : ((p2 - p0) / Math.max(t2 - t0, 1e-6)) * length;
                const b = count < 3 ? 0 : ((p3 - p1) / Math.max(afterTime - t1, 1e-6)) * length;
                values.push(
                    count === 1
                        ? p1
                        : isMorph
                          ? p1 + (p2 - p1) * u
                          : (2 * u ** 3 - 3 * u ** 2 + 1) * p1 +
                            (u ** 3 - 2 * u ** 2 + u) * a +
                            (-2 * u ** 3 + 3 * u ** 2) * p2 +
                            (u ** 3 - u ** 2) * b
                );
            }
            if (isRotation) {
                quaternion.fromArray(values, values.length - 4).normalize();
                quaternion.toArray(values, values.length - 4);
            }
        }
        const result = track.clone();
        result.times = new Float32Array(times);
        result.values = new Float32Array(values);
        return result;
    });

    return new AnimationClip("Courier_Run_Seamless", period, tracks);
}

export function makeIdle(scene) {
    const tracks = [];
    const breath = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), 9e-3);
    scene.traverse((node) => {
        if (node instanceof Mesh && node.morphTargetInfluences?.length) {
            const zeros = new Array(node.morphTargetInfluences.length).fill(0);
            tracks.push(
                new NumberKeyframeTrack(
                    `${node.name}.morphTargetInfluences`,
                    [0, 3],
                    [...zeros, ...zeros]
                )
            );
        }
        if (!(node instanceof Bone)) return;
        const q = node.quaternion.clone();
        const middle = q.clone();
        if (node.name === "Spine02" || node.name === "neck") middle.multiply(breath);
        tracks.push(
            new QuaternionKeyframeTrack(
                `${node.name}.quaternion`,
                [0, 1.5, 3],
                [...q.toArray(), ...middle.toArray(), ...q.toArray()]
            )
        );
        const p = node.position.clone();
        const inhale = p.clone();
        if (node.name === "Hips") inhale.y += 4e-3;
        tracks.push(
            new VectorKeyframeTrack(
                `${node.name}.position`,
                [0, 1.5, 3],
                [...p.toArray(), ...inhale.toArray(), ...p.toArray()]
            )
        );
        tracks.push(
            new VectorKeyframeTrack(
                `${node.name}.scale`,
                [0, 3],
                [...node.scale.toArray(), ...node.scale.toArray()]
            )
        );
    });
    return new AnimationClip("Courier_Idle", 3, tracks);
}

export class BagSuspension {
    restOrientation = new Quaternion();
    animatedOrientation = new Quaternion();
    animatedPosition = new Vector3();
    localAnchor = new Vector3();
    gravityTilt = new Quaternion();
    pelvisYaw = new Quaternion();
    inverseRest = new Quaternion();
    xAxis = new Vector3(1, 0, 0);
    hangingOrientation = new Quaternion();
    sceneOrientation = new Quaternion();
    parentOrientation = new Quaternion();
    swing = new Quaternion();
    angles = new Euler();
    inverseScene = new Matrix4();
    anchor = new Vector3();
    previousAnchor = new Vector3();
    velocity = new Vector3();
    previousVelocity = new Vector3();
    acceleration = new Vector3();
    initialized = false;
    applied = false;
    pitch = 0;
    roll = 8e-3;
    pitchVelocity = 0;
    rollVelocity = 0;

    constructor(scene) {
        this.scene = scene;
        const bone = scene.getObjectByName("CourierBag");
        if (!(bone instanceof Bone)) throw new Error("Courier bag attachment is missing.");
        this.bone = bone;
        scene.updateWorldMatrix(true, true);
        scene.getWorldQuaternion(this.sceneOrientation);
        bone.getWorldQuaternion(this.restOrientation);
        this.restOrientation.premultiply(this.sceneOrientation.invert());
        this.inverseRest.copy(this.restOrientation).invert();
    }

    restore() {
        if (!this.applied) return;
        this.bone.position.copy(this.animatedPosition);
        this.bone.quaternion.copy(this.animatedOrientation);
        this.applied = false;
    }

    update(dt, activity, turnRate, reduced, bodyLean = 0) {
        if (dt <= 0 || !this.bone.parent) return;
        this.animatedPosition.copy(this.bone.position);
        this.animatedOrientation.copy(this.bone.quaternion);
        this.inverseScene.copy(this.scene.matrixWorld).invert();
        this.bone.getWorldPosition(this.anchor).applyMatrix4(this.inverseScene);
        if (!this.initialized) {
            this.previousAnchor.copy(this.anchor);
            this.initialized = true;
        }
        this.velocity.copy(this.anchor).sub(this.previousAnchor).divideScalar(dt);
        this.acceleration.copy(this.velocity).sub(this.previousVelocity).divideScalar(dt);
        this.previousVelocity.lerp(this.velocity, 1 - Math.exp(-14 * dt));
        this.previousAnchor.copy(this.anchor);
        const gravity = Math.max(4, 9.81 + this.acceleration.y);
        const targetPitch = reduced
            ? 0
            : MathUtils.clamp(Math.atan2(this.acceleration.z, gravity), -0.1, 0.1);
        const targetRoll = reduced
            ? 0
            : MathUtils.clamp(
                  Math.atan2(-this.acceleration.x, gravity) + Math.abs(turnRate) * 1e-3,
                  -0.012,
                  0.045
              );
        const steps = Math.ceil(dt / (1 / 120));
        const h = dt / steps;
        for (let i = 0; i < steps; i++) {
            this.pitchVelocity += ((targetPitch - this.pitch) * 72 - this.pitchVelocity * 11) * h;
            this.rollVelocity += ((targetRoll - this.roll) * 64 - this.rollVelocity * 10) * h;
            this.pitch = MathUtils.clamp(this.pitch + this.pitchVelocity * h, -0.12, 0.12);
            this.roll = MathUtils.clamp(this.roll + this.rollVelocity * h, -0.012, 0.05);
        }
        this.scene.getWorldQuaternion(this.sceneOrientation);
        this.bone
            .getWorldQuaternion(this.pelvisYaw)
            .premultiply(this.parentOrientation.copy(this.sceneOrientation).invert())
            .multiply(this.inverseRest);
        this.pelvisYaw.set(0, this.pelvisYaw.y, 0, this.pelvisYaw.w).normalize();
        this.bone.parent.getWorldQuaternion(this.parentOrientation).invert();
        this.swing.setFromEuler(this.angles.set(this.pitch, 0, this.roll));
        this.gravityTilt.setFromAxisAngle(this.xAxis, -bodyLean);
        this.hangingOrientation
            .copy(this.parentOrientation)
            .multiply(this.sceneOrientation)
            .multiply(this.gravityTilt)
            .multiply(this.pelvisYaw)
            .multiply(this.swing)
            .multiply(this.restOrientation);
        this.bone.quaternion
            .copy(this.animatedOrientation)
            .slerp(this.hangingOrientation, 1 - activity * 0.3);
        this.localAnchor.copy(this.anchor).addScaledVector(this.xAxis, -9e-3 * (1 - activity * 0.5));
        this.localAnchor.y -= 0.027;
        this.localAnchor.applyMatrix4(this.scene.matrixWorld);
        this.bone.parent.worldToLocal(this.localAnchor);
        this.bone.position.copy(this.localAnchor);
        this.bone.updateWorldMatrix(false, true);
        this.applied = true;
    }
}

export class CourierGreeting {
    joints;
    sceneRotation = new Quaternion();
    inverseParent = new Quaternion();
    aim = new Quaternion();
    twist = new Quaternion();
    target = new Quaternion();
    direction = new Vector3();
    palm = new Vector3();
    wantedPalm = new Vector3();
    cross = new Vector3();
    restBendNormal = new Vector3();
    bendNormal = new Vector3();
    upperDirection = new Vector3(-0.55, -0.65, 0.52).normalize();
    forearmDirection = new Vector3();
    phase = 0;
    applied = false;
    weight = 0;

    constructor(scene) {
        this.scene = scene;
        scene.updateWorldMatrix(true, true);
        const inverseScene = scene.getWorldQuaternion(new Quaternion()).invert();
        this.joints = ["RightArm", "RightForeArm", "RightHand"].map((name) => {
            const bone = scene.getObjectByName(name);
            if (!(bone instanceof Bone)) throw new Error(`Greeting joint ${name} is missing.`);
            const rest = bone.getWorldQuaternion(new Quaternion()).premultiply(inverseScene);
            const direction = UP.clone().applyQuaternion(rest).normalize();
            const palm = new Vector3(1, 0, 0).addScaledVector(direction, -direction.x).normalize();
            return { bone, rest, direction, palm, animated: bone.quaternion.clone() };
        });
        this.restBendNormal
            .crossVectors(this.joints[0].direction, this.joints[1].direction)
            .normalize();
    }

    restore() {
        if (!this.applied) return;
        for (const joint of this.joints) joint.bone.quaternion.copy(joint.animated);
        this.applied = false;
    }

    step(dt, ready, reduced) {
        this.weight = MathUtils.damp(this.weight, ready ? 1 : 0, ready ? 4 : 9, dt);
        if (this.weight < 1e-4) {
            this.weight = 0;
            this.phase = 0;
        }
        if (ready && this.weight > 0.85 && !reduced) this.phase += dt * Math.PI * 2 * 0.9;
    }

    apply(reduced) {
        if (this.weight === 0) return;
        this.scene.getWorldQuaternion(this.sceneRotation);
        const wave =
            Math.sin(this.phase) *
            (reduced ? 0 : 0.12) *
            MathUtils.smoothstep(this.weight, 0.85, 0.99);
        this.forearmDirection.set(-0.08 + wave * 0.35, 0.94, 0.33).normalize();
        this.bendNormal.crossVectors(this.upperDirection, this.forearmDirection).normalize();
        this.joints.forEach((joint, index) => {
            joint.animated.copy(joint.bone.quaternion);
            if (index === 0) this.direction.copy(this.upperDirection);
            else if (index === 1) this.direction.copy(this.forearmDirection);
            else this.direction.set(-0.06 + wave, 0.97, 0.22);
            this.direction.normalize();
            this.aim.setFromUnitVectors(joint.direction, this.direction);
            this.target.copy(this.aim).multiply(joint.rest);
            this.palm
                .copy(this.restBendNormal)
                .addScaledVector(joint.direction, -this.restBendNormal.dot(joint.direction))
                .normalize()
                .applyQuaternion(this.aim);
            this.wantedPalm
                .copy(this.bendNormal)
                .addScaledVector(this.direction, -this.bendNormal.dot(this.direction))
                .normalize();
            const angle = Math.atan2(
                this.direction.dot(this.cross.crossVectors(this.palm, this.wantedPalm)),
                this.palm.dot(this.wantedPalm)
            );
            this.twist.setFromAxisAngle(this.direction, angle);
            this.target.premultiply(this.twist);
            joint.bone.parent.getWorldQuaternion(this.inverseParent).invert();
            this.target.premultiply(this.sceneRotation).premultiply(this.inverseParent);
            joint.bone.quaternion.slerp(this.target, this.weight);
            joint.bone.updateWorldMatrix(false, true);
        });
        this.applied = true;
    }
}

export function optimizeRigidBag(scene) {
    scene.updateWorldMatrix(true, true);
    const candidates = [];
    scene.traverse((node) => {
        if (node instanceof SkinnedMesh && node.name.startsWith("Delivery_Bag")) {
            candidates.push(node);
        }
    });
    for (const mesh of candidates) {
        if (Object.keys(mesh.geometry.morphAttributes).length) continue;
        const weights = mesh.geometry.getAttribute("skinWeight");
        const indices = mesh.geometry.getAttribute("skinIndex");
        if (!weights || !indices) continue;
        let joint = -1;
        let rigid = true;
        for (let vertex = 0; vertex < weights.count && rigid; vertex++) {
            let total = 0;
            for (let channel = 0; channel < 4; channel++) {
                const weight = weights.getComponent(vertex, channel);
                if (weight < 1e-6) continue;
                const index = indices.getComponent(vertex, channel);
                if (joint < 0) joint = index;
                if (index !== joint) {
                    rigid = false;
                    break;
                }
                total += weight;
            }
            if (Math.abs(total - 1) > 1e-4) rigid = false;
        }
        if (!rigid || joint < 0) continue;
        const bone = mesh.skeleton.bones[joint];
        const bind = new Matrix4().multiplyMatrices(
            mesh.skeleton.boneInverses[joint],
            mesh.bindMatrix
        );
        const geometry = mesh.geometry.clone().applyMatrix4(bind);
        geometry.deleteAttribute("skinIndex");
        geometry.deleteAttribute("skinWeight");
        geometry.computeBoundingBox();
        geometry.computeBoundingSphere();
        const bag = new Mesh(geometry, mesh.material);
        bag.name = mesh.name;
        bag.castShadow = mesh.castShadow;
        bag.receiveShadow = mesh.receiveShadow;
        bag.renderOrder = mesh.renderOrder;
        bag.matrixAutoUpdate = false;
        mesh.removeFromParent();
        bone.add(bag);
        let shared = false;
        scene.traverse((node) => {
            if (node instanceof Mesh && node.geometry === mesh.geometry) shared = true;
        });
        if (!shared) mesh.geometry.dispose();
    }
}

function cleanShirtCubeIcon(bodyMesh) {
    const materials = Array.isArray(bodyMesh.material)
        ? bodyMesh.material
        : [bodyMesh.material];
    for (const mat of materials) {
        if (!(mat instanceof MeshStandardMaterial) || !mat.map?.image) continue;
        const oldMap = mat.map;
        const img = oldMap.image;
        const w = img.width || 1024;
        const h = img.height || 1024;
        const texCanvas = document.createElement("canvas");
        texCanvas.width = w;
        texCanvas.height = h;
        const tctx = texCanvas.getContext("2d");
        if (!tctx) continue;
        tctx.drawImage(img, 0, 0, w, h);

        // Sample clean blue shirt pixel right above-left of the original component chest icon
        const sx = Math.round(w * (560 / 1024));
        const sy = Math.round(h * (436 / 1024));
        const px = tctx.getImageData(sx, sy, 1, 1).data;
        tctx.fillStyle = `rgb(${px[0]}, ${px[1]}, ${px[2]})`;
        tctx.fillRect(
            Math.round(w * (558 / 1024)),
            Math.round(h * (438 / 1024)),
            Math.round(w * (32 / 1024)),
            Math.round(h * (30 / 1024))
        );

        const cleanedMap = new CanvasTexture(texCanvas);
        cleanedMap.flipY = oldMap.flipY;
        cleanedMap.wrapS = oldMap.wrapS;
        cleanedMap.wrapT = oldMap.wrapT;
        cleanedMap.colorSpace = oldMap.colorSpace;
        cleanedMap.anisotropy = 8;
        cleanedMap.needsUpdate = true;
        mat.map = cleanedMap;
        mat.needsUpdate = true;
        oldMap.dispose();
        if (typeof ImageBitmap !== "undefined" && img instanceof ImageBitmap) img.close();
    }
}

export function attachShirtLogo(scene, logoUrl) {
    const bodyMesh = scene.getObjectByName("Delivery_Courier_Body_Mobile");
    if (!(bodyMesh instanceof SkinnedMesh) || !logoUrl) return;

    cleanShirtCubeIcon(bodyMesh);

    const geom = bodyMesh.geometry;
    const posAttr = geom.getAttribute("position");
    const normAttr = geom.getAttribute("normal");
    const skinIdxAttr = geom.getAttribute("skinIndex");
    const skinWtAttr = geom.getAttribute("skinWeight");
    const indexAttr = geom.getIndex();
    if (!posAttr || !normAttr || !skinIdxAttr || !skinWtAttr || !indexAttr) return;

    // Centered directly on top of the original component chest logo position
    const center = new Vector3(0.098, 1.15, 0.058);
    const patchNormal = new Vector3(0.22, 0.32, 0.91).normalize();
    const tangentRight = new Vector3().crossVectors(UP, patchNormal).normalize();
    const tangentUp = new Vector3().crossVectors(patchNormal, tangentRight).normalize();
    const patchSize = 0.074;
    const halfSpan = patchSize * 0.62;

    const remap = new Map();
    const positions = [];
    const normals = [];
    const uvs = [];
    const skinIndices = [];
    const skinWeights = [];
    const triIndices = [];
    const rel = new Vector3();

    const addVertex = (srcIndex) => {
        if (remap.has(srcIndex)) return remap.get(srcIndex);
        const dstIndex = positions.length / 3;
        remap.set(srcIndex, dstIndex);

        const nx = normAttr.getX(srcIndex);
        const ny = normAttr.getY(srcIndex);
        const nz = normAttr.getZ(srcIndex);
        const nLen = Math.hypot(nx, ny, nz) || 1;
        const ux = nx / nLen;
        const uy = ny / nLen;
        const uz = nz / nLen;

        const vx = posAttr.getX(srcIndex);
        const vy = posAttr.getY(srcIndex);
        const vz = posAttr.getZ(srcIndex);
        const offset = 0.0028;

        positions.push(vx + ux * offset, vy + uy * offset, vz + uz * offset);
        normals.push(ux, uy, uz);

        rel.set(vx - center.x, vy - center.y, vz - center.z);
        uvs.push(
            0.5 + rel.dot(tangentRight) / patchSize,
            0.5 + rel.dot(tangentUp) / patchSize
        );
        skinIndices.push(
            skinIdxAttr.getX(srcIndex),
            skinIdxAttr.getY(srcIndex),
            skinIdxAttr.getZ(srcIndex),
            skinIdxAttr.getW(srcIndex)
        );
        skinWeights.push(
            skinWtAttr.getX(srcIndex),
            skinWtAttr.getY(srcIndex),
            skinWtAttr.getZ(srcIndex),
            skinWtAttr.getW(srcIndex)
        );
        return dstIndex;
    };

    const p0 = new Vector3();
    const p1 = new Vector3();
    const p2 = new Vector3();
    const nAvg = new Vector3();

    for (let i = 0; i < indexAttr.count; i += 3) {
        const ia = indexAttr.getX(i);
        const ib = indexAttr.getX(i + 1);
        const ic = indexAttr.getX(i + 2);

        p0.set(posAttr.getX(ia), posAttr.getY(ia), posAttr.getZ(ia));
        p1.set(posAttr.getX(ib), posAttr.getY(ib), posAttr.getZ(ib));
        p2.set(posAttr.getX(ic), posAttr.getY(ic), posAttr.getZ(ic));

        rel.subVectors(p0, center);
        const u0 = rel.dot(tangentRight);
        const v0 = rel.dot(tangentUp);
        rel.subVectors(p1, center);
        const u1 = rel.dot(tangentRight);
        const v1 = rel.dot(tangentUp);
        rel.subVectors(p2, center);
        const u2 = rel.dot(tangentRight);
        const v2 = rel.dot(tangentUp);

        const maxU = Math.max(u0, u1, u2);
        const minU = Math.min(u0, u1, u2);
        const maxV = Math.max(v0, v1, v2);
        const minV = Math.min(v0, v1, v2);

        nAvg.set(
            normAttr.getX(ia) + normAttr.getX(ib) + normAttr.getX(ic),
            normAttr.getY(ia) + normAttr.getY(ib) + normAttr.getY(ic),
            normAttr.getZ(ia) + normAttr.getZ(ib) + normAttr.getZ(ic)
        ).normalize();

        if (
            maxU >= -halfSpan &&
            minU <= halfSpan &&
            maxV >= -halfSpan &&
            minV <= halfSpan &&
            maxU - minU < 0.14 &&
            maxV - minV < 0.14 &&
            Math.min(p0.z, p1.z, p2.z) > 0.01 &&
            nAvg.dot(patchNormal) > 0.45
        ) {
            triIndices.push(addVertex(ia), addVertex(ib), addVertex(ic));
        }
    }

    if (!triIndices.length) return;

    const patchGeometry = new BufferGeometry();
    patchGeometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
    patchGeometry.setAttribute("normal", new Float32BufferAttribute(normals, 3));
    patchGeometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
    patchGeometry.setAttribute("skinIndex", new Uint16BufferAttribute(skinIndices, 4));
    patchGeometry.setAttribute("skinWeight", new Float32BufferAttribute(skinWeights, 4));
    patchGeometry.setIndex(new BufferAttribute(new Uint16Array(triIndices), 1));

    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.wrapS = ClampToEdgeWrapping;
    texture.wrapT = ClampToEdgeWrapping;
    texture.anisotropy = 8;

    const drawBadge = (img) => {
        if (!ctx) return;
        ctx.clearRect(0, 0, 512, 512);
        ctx.save();
        ctx.beginPath();
        ctx.arc(256, 256, 206, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = "rgba(11, 77, 162, 0.25)";
        ctx.stroke();
        ctx.clip();
        if (img) {
            const pad = 88;
            ctx.drawImage(img, pad, pad, 512 - pad * 2, 512 - pad * 2);
        }
        ctx.restore();
        texture.needsUpdate = true;
    };

    drawBadge(null);
    const img = new Image();
    img.onload = () => drawBadge(img);
    img.src = logoUrl;

    const patchMaterial = new MeshStandardMaterial({
        map: texture,
        transparent: true,
        alphaTest: 0.05,
        roughness: 0.88,
        metalness: 0,
        side: FrontSide,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
    });

    const logoMesh = new SkinnedMesh(patchGeometry, patchMaterial);
    logoMesh.name = "Artlysoft_Shirt_Logo";
    logoMesh.frustumCulled = false;
    logoMesh.renderOrder = 1;
    logoMesh.bind(bodyMesh.skeleton, bodyMesh.bindMatrix.clone());
    (bodyMesh.parent ?? scene).add(logoMesh);
}

function chooseRenderQuality() {
    if (typeof navigator === "undefined") return "low";
    const preference = new URLSearchParams(location.search).get("quality");
    if (preference === "high") return "high";
    if (preference === "low") return "low";
    const mobile =
        matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 900;
    const limited =
        (navigator.hardwareConcurrency || 4) <= 4 ||
        (navigator.deviceMemory !== undefined && navigator.deviceMemory <= 4);
    const slowConnection =
        navigator.connection?.saveData ||
        /(^|-)2g$/.test(navigator.connection?.effectiveType || "");
    return mobile || limited || slowConnection ? "low" : "high";
}

export const renderQuality = chooseRenderQuality();
