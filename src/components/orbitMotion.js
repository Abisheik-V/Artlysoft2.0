export const DEFAULT_ASSET_BASE_URL =
    "https://cdn.jsdelivr.net/gh/fadeichev2121/planet@b3f70fbf4b577845b1d9d5947c9410fb4d925dae/";

export function createMotion() {
    return {
        planetAngle: 0,
        planetVelocity: 0,
        dragTarget: 0,
        characterTarget: 0,
        characterAngle: 0,
        characterVelocity: 0,
        phase: 0,
        activity: 0,
        direction: 1,
        time: 0,
        dragging: false,
        lastInteraction: 0,
        pitchAngle: 0,
        pitchVelocity: 0,
        pitchTarget: 0,
        cameraHeading: 0,
        heading: 0,
        turnStep: 0,
    };
}
