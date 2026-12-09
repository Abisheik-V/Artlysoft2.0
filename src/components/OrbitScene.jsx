import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
    AnimationClip,
    AnimationMixer,
    FrontSide,
    LoopRepeat,
    MathUtils,
    Mesh,
    MeshStandardMaterial,
    Quaternion,
    SkinnedMesh,
    Vector3,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import {
    BagSuspension,
    CourierGreeting,
    GAIT_DISTANCE,
    MODEL_SCALE,
    attachShirtLogo,
    createGlobeMotion,
    createSurfaceMotion,
    disposeScene,
    makeIdle,
    makeSeamlessRun,
    optimizeRigidBag,
    renderQuality,
    stepGlobeMotion,
    stepSurface,
    surfaceRadius,
} from "./orbitEngine";
import { ORBIT_SURFACE } from "./orbitSurface";
import artlysoftLogo from "../assets/images/logo/artlysoft-logo.png";

const WORLD_UP = new Vector3(0, 1, 0);

function usePlanetAsset(assetBase, onReady) {
    const [asset, setAsset] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const abort = new AbortController();
        const draco = new DRACOLoader()
            .setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/")
            .setWorkerLimit(2);
        const loader = new GLTFLoader().setDRACOLoader(draco);
        let disposed = false;
        let scene;

        fetch(`${assetBase}models/whimsical-world.glb`, { signal: abort.signal })
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Planet asset could not load (${response.status})`);
                }
                return response.arrayBuffer();
            })
            .then(async (buffer) => {
                if (disposed) return;
                const gltf = await loader.parseAsync(buffer, `${assetBase}models/`);
                scene = gltf.scene;
                if (disposed) {
                    disposeScene(scene);
                    return;
                }
                scene.traverse((node) => {
                    node.updateMatrix();
                    node.matrixAutoUpdate = false;
                    if (!(node instanceof Mesh)) return;
                    const materials = Array.isArray(node.material) ? node.material : [node.material];
                    for (const mat of materials) {
                        if (mat instanceof MeshStandardMaterial) {
                            mat.side = FrontSide;
                            mat.metalness = 0;
                            mat.roughness = 0.86;
                            mat.normalScale.setScalar(0.65);
                            if (mat.map) mat.map.anisotropy = 4;
                        }
                    }
                });
                setAsset({ scene, surface: ORBIT_SURFACE });
                onReady?.(true);
            })
            .catch((reason) => {
                if (!disposed) {
                    setError(reason instanceof Error ? reason : new Error(String(reason)));
                }
            })
            .finally(() => {
                if (!disposed) draco.dispose();
            });

        return () => {
            disposed = true;
            abort.abort();
            draco.dispose();
            if (scene) disposeScene(scene);
        };
    }, [assetBase, onReady]);

    if (error) throw error;
    return asset;
}

function Courier({ assetBase, motionRef, paused, reduced, onReady }) {
    const facing = useRef(null);
    const lean = useRef(null);
    const greetingTurn = useRef(false);
    const turnVelocity = useRef(0);
    const controllerRef = useRef(null);
    const [courierScene, setCourierScene] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const abort = new AbortController();
        const draco = new DRACOLoader()
            .setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/")
            .setWorkerLimit(1);
        const loader = new GLTFLoader().setDRACOLoader(draco);
        let cancelled = false;
        let owned;

        fetch(`${assetBase}models/courier.glb`, { signal: abort.signal })
            .then(async (response) => {
                if (!response.ok) throw new Error(`Courier could not load (${response.status})`);
                const data = await response.arrayBuffer();
                if (cancelled) return;
                const gltf = await loader.parseAsync(data, `${assetBase}models/`);
                if (cancelled) {
                    disposeScene(gltf.scene);
                    return;
                }
                optimizeRigidBag(gltf.scene);
                attachShirtLogo(gltf.scene, artlysoftLogo);
                gltf.scene.traverse((node) => {
                    if (!(node instanceof Mesh)) return;
                    node.morphTargetInfluences?.fill(0);
                    if (node instanceof SkinnedMesh) node.frustumCulled = false;
                    const materials = Array.isArray(node.material) ? node.material : [node.material];
                    for (const material of materials) {
                        if (material instanceof MeshStandardMaterial) {
                            material.metalness = 0;
                            material.roughness = 0.9;
                            material.roughnessMap = null;
                            material.normalScale.setScalar(0.25);
                            if (material.map) material.map.anisotropy = 8;
                        }
                    }
                });
                const clips = gltf.animations.filter((animation) => animation.duration > 0.3);
                if (!clips.length) {
                    disposeScene(gltf.scene);
                    throw new Error("The courier run animation is missing.");
                }
                const clip = new AnimationClip(
                    "Courier_Run_Source",
                    -1,
                    clips.flatMap((animation) => animation.tracks)
                );
                const mixer = new AnimationMixer(gltf.scene);
                const bag = new BagSuspension(gltf.scene);
                const greeting = new CourierGreeting(gltf.scene);
                const idle = mixer.clipAction(makeIdle(gltf.scene)).play();
                const seamless = makeSeamlessRun(clip);
                const run = mixer.clipAction(seamless).setLoop(LoopRepeat, Infinity).play();
                run.zeroSlopeAtStart = false;
                run.zeroSlopeAtEnd = false;
                run.setEffectiveTimeScale(0);
                run.setEffectiveWeight(0);
                mixer.update(0);
                owned = {
                    scene: gltf.scene,
                    mixer,
                    idle,
                    run,
                    duration: seamless.duration,
                    bag,
                    greeting,
                };
                controllerRef.current = owned;
                setCourierScene(gltf.scene);
                onReady?.(true);
            })
            .catch((reason) => {
                if (!cancelled) {
                    setError(reason instanceof Error ? reason : new Error(String(reason)));
                }
            })
            .finally(() => {
                if (!cancelled) draco.dispose();
            });

        return () => {
            cancelled = true;
            abort.abort();
            draco.dispose();
            controllerRef.current = null;
            if (owned) {
                owned.mixer.stopAllAction();
                owned.mixer.uncacheRoot(owned.scene);
                disposeScene(owned.scene);
            }
        };
    }, [assetBase, onReady]);

    useFrame((_, delta) => {
        const asset = controllerRef.current;
        if (!asset || !facing.current || !lean.current) return;
        const dt = Math.min(delta, 0.05);
        const m = motionRef.current;
        if (!paused) greetingTurn.current = false;
        else if (m.activity < 0.06) greetingTurn.current = true;

        const desired = paused
            ? greetingTurn.current
                ? (m.cameraHeading ?? 0)
                : facing.current.rotation.y
            : (m.heading ?? 0) + Math.PI / 2;

        const turn = Math.atan2(
            Math.sin(desired - facing.current.rotation.y),
            Math.cos(desired - facing.current.rotation.y)
        );

        if (paused) {
            const acceleration = MathUtils.clamp(
                18 * turn - 8.5 * turnVelocity.current,
                -5.5,
                5.5
            );
            turnVelocity.current = MathUtils.clamp(
                turnVelocity.current + acceleration * dt,
                -2.2,
                2.2
            );
            if (Math.abs(turn) < 3e-3 && Math.abs(turnVelocity.current) < 0.025) {
                turnVelocity.current = 0;
            }
            facing.current.rotation.y += turnVelocity.current * dt;
        } else {
            const rotation = turn * (1 - Math.exp(-12 * dt));
            facing.current.rotation.y += rotation;
            turnVelocity.current = rotation / dt;
        }

        const turning =
            paused && greetingTurn.current && !reduced
                ? MathUtils.smoothstep(Math.abs(turnVelocity.current), 0.08, 1.2)
                : 0;
        asset.greeting.step(
            dt,
            paused &&
                greetingTurn.current &&
                Math.abs(turn) < 0.055 &&
                Math.abs(turnVelocity.current) < 0.13,
            reduced
        );
        lean.current.rotation.x = MathUtils.damp(
            lean.current.rotation.x,
            Math.min(Math.abs(m.characterVelocity) * 0.065, 0.09) * (reduced ? 0.35 : 1),
            9,
            dt
        );
        const activity = Math.max(m.activity, turning * 0.3) * (1 - asset.greeting.weight);
        asset.run.setEffectiveWeight(activity);
        asset.idle.setEffectiveWeight(1 - activity);
        asset.idle.paused = reduced;
        const playback = Math.max(
            ((Math.abs(m.characterVelocity) * 2.25) / GAIT_DISTANCE) * asset.duration,
            turning * 0.72
        );
        asset.run.setEffectiveTimeScale(MathUtils.damp(asset.run.timeScale, playback, 10, dt));
        asset.greeting.restore();
        asset.bag.restore();
        asset.mixer.update(dt);
        asset.scene.updateWorldMatrix(true, true);
        asset.greeting.apply(reduced);
        asset.bag.update(dt, activity, turnVelocity.current, reduced, lean.current.rotation.x);
    });

    if (error) throw error;

    return (
        <group ref={facing} rotation={[0, Math.PI / 2, 0]}>
            <group ref={lean}>
                <group scale={MODEL_SCALE}>
                    {courierScene && <primitive object={courierScene} dispose={null} />}
                </group>
            </group>
        </group>
    );
}

function AdaptiveResolution({ active }) {
    const setDpr = useThree((state) => state.setDpr);
    const maximum = Math.min(
        (typeof window !== "undefined" ? window.devicePixelRatio : 1) || 1,
        renderQuality === "low" ? 1.25 : 2
    );
    const minimum = Math.min(maximum, renderQuality === "low" ? 1 : 1.25);
    const sample = useRef({
        warmup: 3,
        time: 0,
        frames: 0,
        goodWindows: 0,
        dpr: maximum,
    });

    useEffect(() => {
        sample.current.warmup = 3;
        sample.current.time = 0;
        sample.current.frames = 0;
        sample.current.goodWindows = 0;
    }, [active]);

    useFrame((state, delta) => {
        const s = sample.current;
        if (!active || delta <= 0) return;
        if (s.warmup > 0) {
            s.warmup -= Math.min(delta, 0.1);
            return;
        }
        if (delta > 0.12) {
            s.time = 0;
            s.frames = 0;
            return;
        }
        s.time += delta;
        s.frames++;
        if (s.time < 2) return;
        const frameTime = s.time / s.frames;
        s.dpr = state.viewport.dpr;
        let next = s.dpr;
        if (frameTime > 1 / 48) {
            next = Math.max(minimum, s.dpr - 0.25);
            s.goodWindows = 0;
        } else if (frameTime < 1 / 57) {
            if (++s.goodWindows >= 4) {
                next = Math.min(maximum, s.dpr + 0.25);
                s.goodWindows = 0;
            }
        } else {
            s.goodWindows = 0;
        }
        s.time = 0;
        s.frames = 0;
        if (next !== s.dpr) {
            s.dpr = next;
            setDpr(next);
            s.warmup = 1;
        }
    });

    return null;
}

function ResponsiveCamera() {
    const size = useThree((state) => state.size);
    const getThree = useThree((state) => state.get);
    useEffect(() => {
        const { camera } = getThree();
        camera.zoom = size.width / (size.width < 700 ? 5.65 : 5.25);
        camera.updateProjectionMatrix();
    }, [size.width, size.height, getThree]);
    return null;
}

function World({ assetBase, motionRef, auto, reduced, onReady }) {
    const planet = useRef(null);
    const runner = useRef(null);
    const asset = usePlanetAsset(assetBase);
    const [courierReady, setCourierReady] = useState(false);

    useEffect(() => {
        onReady?.(!!asset && courierReady);
    }, [asset, courierReady, onReady]);

    const radius = useRef(2.2);
    const simRef = useRef(null);
    const size = useThree((state) => state.size);
    const small = size.width < 700;
    const zoom = size.width / (small ? 5.65 : 5.25);
    const centerY = (size.height / zoom) * (small ? 0.08 : 0.19) - 2.17;

    useFrame(({ camera }, delta) => {
        if (!asset || !courierReady || !planet.current || !runner.current) return;
        if (!simRef.current) {
            simRef.current = {
                surface: createSurfaceMotion(),
                globe: createGlobeMotion(),
                screenUp: new Vector3(),
                localVelocity: new Vector3(),
                cameraFront: new Vector3(),
                inverseRunner: new Quaternion(),
            };
        }
        const sim = simRef.current;
        const m = motionRef.current;
        const elapsed = Math.min(delta, 0.05);
        const count = Math.ceil(elapsed / (1 / 120));
        sim.screenUp.copy(WORLD_UP).applyQuaternion(camera.quaternion);
        for (let i = 0; i < count; i++) {
            const dt = elapsed / count;
            stepGlobeMotion(sim.globe, m, dt, auto, reduced);
            stepSurface(sim.surface, m, sim.globe.orientation, sim.screenUp, dt, reduced, !auto);
        }
        planet.current.quaternion.copy(sim.globe.orientation);
        const s = sim.surface;
        const r = surfaceRadius(asset.surface, s.current.x, s.current.y, s.current.z) * 2.25;
        radius.current = MathUtils.damp(radius.current, r + 8e-3, 25, elapsed);
        runner.current.position.copy(s.worldNormal).multiplyScalar(radius.current);
        runner.current.quaternion.setFromUnitVectors(WORLD_UP, s.worldNormal);
        sim.inverseRunner.copy(runner.current.quaternion).invert();
        sim.cameraFront
            .set(0, 0, 1)
            .applyQuaternion(camera.quaternion)
            .applyQuaternion(sim.inverseRunner);
        m.cameraHeading = Math.atan2(sim.cameraFront.x, sim.cameraFront.z);
        if (s.velocity.lengthSq() > 1e-4) {
            sim.localVelocity.copy(s.worldVelocity).applyQuaternion(sim.inverseRunner);
            m.heading = Math.atan2(-sim.localVelocity.z, sim.localVelocity.x);
        }
    }, -1);

    return (
        <group position={[0, centerY, 0]}>
            <group ref={planet} scale={2.25}>
                {asset && <primitive object={asset.scene} dispose={null} />}
            </group>
            <group ref={runner} visible={!!asset && courierReady}>
                <Courier
                    assetBase={assetBase}
                    motionRef={motionRef}
                    paused={!auto}
                    reduced={reduced}
                    onReady={setCourierReady}
                />
            </group>
        </group>
    );
}

export default function OrbitScene({ assetBase, motionRef, active, auto, reduced, onReady }) {
    const lowPower = renderQuality === "low";
    return (
        <Canvas
            orthographic
            camera={{ position: [0, 0, 9], zoom: 150, near: 0.1, far: 30 }}
            dpr={lowPower ? [1, 1.25] : [1, 2]}
            frameloop={active ? "always" : "never"}
            gl={{
                antialias: true,
                alpha: true,
                powerPreference: lowPower ? "low-power" : "high-performance",
            }}
        >
            <ResponsiveCamera />
            <AdaptiveResolution active={active} />
            <ambientLight intensity={0.9} />
            <hemisphereLight args={["#f1f5ff", "#8aabc5", 1.4]} />
            <directionalLight position={[-3, 5, 5]} intensity={2.6} color="#fff8f1" />
            <directionalLight position={[3, 2, -2]} intensity={1.8} color="#c5deff" />
            <World
                assetBase={assetBase}
                motionRef={motionRef}
                auto={auto}
                reduced={reduced}
                onReady={onReady}
            />
        </Canvas>
    );
}
