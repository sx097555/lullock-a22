// Old Oak Rings: a slow forest-firefly bedtime puzzle. One session, one puzzle:
// turn the rings, settle them, watch the wood grow darker and quieter,
// and close with a short breathing cue. No score, no timer, no fail state.
export const TITLE = "Old Oak Rings";
export const TAGLINE = "Turn the old oak's year-rings until the bark channel runs clear from heart to edge.";
export const MECHANIC = "tree-rings";
export const RING_COUNT = 3;
export const MARKS_PER_RING = [6, 8, 10];
export const TOLERANCE = 0.09;
export const PALETTE = {
  skyTop: '#2b1d10', skyBot: '#120b05', ring: '#7a5230',
  mark: '#e8b06a', glow: '#ffb45e', text: '#f2e3c8', leaf: '#8a6a3f',
};
export const PAD_BASE = [98.0, 146.83];
export const BREATH = { inhale: 5, exhale: 5, cycles: 3 };
export const STEP = 1 / 60;
