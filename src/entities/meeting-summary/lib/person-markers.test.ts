import { expect, it } from "vitest";
import { PERSON_COLORS } from "../const/person-colors";
import { getPersonMarkers } from "./person-markers";

const task = (assignee: string | null) => ({
  title: "Задача",
  assignee,
  deadline: null,
});

it("gives each person one colour, whatever the letter case", () => {
  const getMarker = getPersonMarkers(
    ["Борис", null, "Аня", "Борис"].map(task),
  );

  expect(getMarker("Борис")).toEqual({ "--marker": PERSON_COLORS[0] });
  expect(getMarker("БОРИС")).toEqual(getMarker("Борис"));
  expect(getMarker("Аня")).toEqual({ "--marker": PERSON_COLORS[1] });
});

it("starts over when there are more people than colours", () => {
  const names = [...PERSON_COLORS, "last"].map((_, index) => `Имя ${index}`);
  const getMarker = getPersonMarkers(names.map(task));

  expect(getMarker(names[names.length - 1])).toEqual(getMarker(names[0]));
});
