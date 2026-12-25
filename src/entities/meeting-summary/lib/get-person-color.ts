// * hues of the oklch circle without the green ones, those belong to dates
const FIRST_HUE = 200;
const HUE_RANGE = 280;
// * the first person gets yellow, the usual colour of a marker
const START = 0.93;
// * steps of the golden ratio keep any number of points far from each other
const GOLDEN_RATIO = 0.618034;

// * all are light, so the dark text is readable on any colour. The next one is
// * taken when the hues get too close
const LIGHTNESS = [0.88, 0.78, 0.94];
const PEOPLE_PER_LIGHTNESS = 8;
const CHROMA = 0.12;

export function getPersonColor(index: number): string {
  const position = (START + index * GOLDEN_RATIO) % 1;
  const hue = Math.round((FIRST_HUE + position * HUE_RANGE) % 360);
  const lightness =
    LIGHTNESS[Math.floor(index / PEOPLE_PER_LIGHTNESS) % LIGHTNESS.length];

  return `oklch(${lightness} ${CHROMA} ${hue})`;
}
