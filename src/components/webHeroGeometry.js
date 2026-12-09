export const ARTBOARD = 1000;
export const ISO_X = 0.866;
export const ISO_Y = 0.5;
export const CX = 500;
export const CY = 500;
export const RING_FLATTEN = 0.57;
export const RING_RX = [400, 530];

export const BASE = { half: 168, radius: 40, top: 475, depth: 34 };
export const SEAM_GAP = 9;
export const MID = { half: 151, radius: 36, top: BASE.top - SEAM_GAP - 28, depth: 28 };
export const CAP = { half: 101, radius: 28, top: MID.top - 14, depth: 14 };

export const LEAF_PATH =
    "M11 0H19A3 3 0 0 1 22 3V11A11 11 0 0 1 11 22H3A3 3 0 0 1 0 19V11A11 11 0 0 1 11 0Z";
export const LEAF_TURNS = [0, 90, 180, 270];
export const LEAF_OPACITY = [1, 0.9, 0.8, 0.9];

export const LOGO_SIDE_COLORS = [
    "#062d66",
    "#083a82",
    "#094496",
    "#0b4da2",
    "#155ec2",
    "#1d6fe0",
];
export const LOGO_SCALE = 1.42;

export const FACE_MATRIX = {
    left: `${ISO_X} ${ISO_Y} 0 1`,
    right: `${ISO_X} ${-ISO_Y} 0 1`,
    top: `${ISO_X} ${ISO_Y} ${-ISO_X} ${ISO_Y}`,
};

export const EASE = [0.22, 1, 0.36, 1];

export const HERO_MOTION = {
    floatDistance: 10,
    floatSeconds: 6.5,
    tiltDegrees: 3.5,
    ringParallax: 12,
    backdropParallax: 5,
    orbitSeconds: [70, 95],
    orbitOpenOpacity: 0.15,
};

export const EXPLODE = {
    spring: { stiffness: 105, damping: 25, mass: 1 },
    gap: 94,
    aiLift: 12,
    topPlateY: 230,
    stagger: 0.05,
    scales: [0.63, 0.62, 0.7, 1.07, 1.06],
};

export const STAGE_CARDS = {
    left: { edge: -2, width: 31 },
    right: { edge: 0, width: 29 },
    restInset: 10,
    outward: 2,
    beadSeconds: 1.6,
};

export const PLATE_SLABS = [
    { ...BASE, top: BASE.top + 17, depth: 17 },
    { ...BASE, top: BASE.top, depth: 17 },
    MID,
    { ...CAP, top: CAP.top + 7, depth: 7 },
    { ...CAP, top: CAP.top, depth: 7 },
];

export const AI_PLATE = 2;
export const SKIRT = [0, 4, 0, 10, 10];

export const TARGET_TOPS = PLATE_SLABS.map(
    (_, i) =>
        EXPLODE.topPlateY +
        (PLATE_SLABS.length - 1 - i) * EXPLODE.gap -
        (i === AI_PLATE ? EXPLODE.aiLift : 0)
);

export const TRAVEL = PLATE_SLABS.map((slab, i) => TARGET_TOPS[i] - slab.top);

export function clamp01(v) {
    return Math.min(1, Math.max(0, v));
}

export function round2(n) {
    return Math.round(n * 100) / 100;
}

export function projectIso(x, y, cx = CX, cy = CY) {
    return [cx + (x - y) * ISO_X, cy + (x + y) * ISO_Y];
}

function footprint(half, radius, steps = 14) {
    const r = Math.min(radius, half);
    const c = half - r;
    const corners = [
        [c, c, 0],
        [-c, c, 90],
        [-c, -c, 180],
        [c, -c, 270],
    ];
    const pts = [];
    for (const [ox, oy, start] of corners) {
        for (let i = 0; i <= steps; i++) {
            const a = ((start + (90 * i) / steps) * Math.PI) / 180;
            pts.push([ox + r * Math.cos(a), oy + r * Math.sin(a)]);
        }
    }
    return pts;
}

function toPath(pts) {
    return `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L")}Z`;
}

export function topPath(slab, inset = 0, cx = CX, dy = 0) {
    const half = slab.half - inset;
    const radius = Math.max(slab.radius - inset, 1);
    return toPath(
        footprint(half, radius).map(([x, y]) => projectIso(x, y, cx, slab.top + dy))
    );
}

function hull(points) {
    const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const build = (list) => {
        const out = [];
        for (const p of list) {
            while (out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], p) <= 0) {
                out.pop();
            }
            out.push(p);
        }
        out.pop();
        return out;
    };
    return [...build(pts), ...build([...pts].reverse())];
}

export function bodyPath(slab, inset = 0) {
    const half = slab.half - inset;
    const radius = Math.max(slab.radius - inset, 1);
    const outline = footprint(half, radius);
    const upper = outline.map(([x, y]) => projectIso(x, y, CX, slab.top));
    const lower = outline.map(([x, y]) => projectIso(x, y, CX, slab.top + slab.depth));
    return toPath(hull([...upper, ...lower]));
}

export function facePoint(slab, side, u, v) {
    const { half, top, depth } = slab;
    if (side === "left") {
        const [x, y] = projectIso(-half + 2 * half * u, half, CX, top);
        return [x, y + depth * v];
    }
    const [x, y] = projectIso(half, half - 2 * half * u, CX, top);
    return [x, y + depth * v];
}

export function ringPoint(rx, angleDeg) {
    const a = (angleDeg * Math.PI) / 180;
    return [round2(CX + rx * Math.cos(a)), round2(CY + rx * RING_FLATTEN * Math.sin(a))];
}

export function ringPath(rx) {
    const ry = rx * RING_FLATTEN;
    return `M${CX + rx} ${CY}A${rx} ${ry} 0 1 1 ${CX - rx} ${CY}A${rx} ${ry} 0 1 1 ${CX + rx} ${CY}Z`;
}

export function plateProgress(i, p) {
    const delay = Math.abs(i - AI_PLATE) * EXPLODE.stagger;
    return clamp01((p - delay) / (1 - delay));
}

export function plateY(i, p) {
    return TRAVEL[i] * plateProgress(i, p);
}

export function plateScale(i, p) {
    return 1 + (EXPLODE.scales[i] - 1) * plateProgress(i, p);
}

export function tipX(i, side) {
    const { half, radius } = PLATE_SLABS[i];
    const offset = 0.866 * (2 * half - 0.586 * radius) * EXPLODE.scales[i];
    return CX + (side === "right" ? 1 : -1) * offset;
}

export function cornerY(i) {
    return TARGET_TOPS[i] + PLATE_SLABS[i].depth / 2;
}

export function lineEnds(plate, card, side) {
    const dir = side === "right" ? 1 : -1;
    return { plateX: plate + dir * 7, nodeX: card - dir * 10 };
}

export const ORBIT_NODES = [
    { ring: 0, angle: 20, size: 7 },
    { ring: 0, angle: 110, size: 5.5 },
    { ring: 0, angle: 200, size: 8 },
    { ring: 0, angle: 290, size: 6 },
    { ring: 1, angle: 60, size: 6 },
    { ring: 1, angle: 132, size: 8 },
    { ring: 1, angle: 204, size: 5.5 },
    { ring: 1, angle: 276, size: 7 },
    { ring: 1, angle: 348, size: 6.5 },
];

export const BACKDROP_NODES = [
    [118, 132],
    [318, 82],
    [690, 96],
    [884, 188],
    [936, 470],
    [70, 512],
    [150, 858],
    [850, 846],
];

export const TECHNICAL_DOTS = Array.from({ length: 26 }, (_, i) => {
    const a = (i * 137.5 * Math.PI) / 180;
    const r = 160 + ((i * 53) % 340);
    return [
        round2(CX + r * Math.cos(a) * 1.02),
        round2(CY + r * Math.sin(a) * RING_FLATTEN * 1.6),
        0.8 + (i % 3) * 0.5,
    ];
});
