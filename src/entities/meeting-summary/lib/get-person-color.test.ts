import { expect, it } from "vitest";
import { getPersonColor } from "./get-person-color";

const colors = Array.from({ length: 24 }, (_, index) => getPersonColor(index));
const parsed = colors.map((color) => color.match(/[\d.]+/g)!.map(Number));

it("does not repeat a colour in a large meeting", () => {
  expect(new Set(colors).size).toBe(colors.length);
});

it("stays light enough for the dark text", () => {
  for (const [lightness] of parsed) expect(lightness).toBeGreaterThan(0.75);
});

it("leaves green to dates", () => {
  for (const [, , hue] of parsed) expect(hue > 120 && hue < 200).toBe(false);
});
