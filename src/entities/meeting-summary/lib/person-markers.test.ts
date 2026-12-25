import { expect, it } from "vitest";
import { getPersonColor } from "./get-person-color";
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

  expect(getMarker("Борис")).toEqual({ "--marker": getPersonColor(0) });
  expect(getMarker("БОРИС")).toEqual(getMarker("Борис"));
  expect(getMarker("Аня")).toEqual({ "--marker": getPersonColor(1) });
});
