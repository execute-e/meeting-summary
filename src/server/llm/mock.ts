import "server-only";
import { type CompleteJson, LlmError } from "./llm-client";

const DELAY_MS = 2_000;

const DEFAULT_ANSWER = {
  summary:
    "Команда договорилась выпустить первую версию личного кабинета в пятницу. Тёмную тему в неё не берут и вернутся к ней после запуска.",
  tasks: [
    {
      title: "подготовить макет страницы оплаты",
      assignee: "Аня",
      deadline: "до среды",
    },
    { title: "проверить форму обратной связи", assignee: "Борис" },
    { title: "обновить инструкцию для поддержки" },
  ],
};

const LONG_ANSWER = {
  summary: DEFAULT_ANSWER.summary,
  tasks: ["Аня", "Борис", "Константин Константинопольский", null].flatMap(
    (assignee) =>
      Array.from({ length: 5 }, (_, index) => ({
        title: `согласовать с подрядчиком и командой поддержки пункт ${index + 1} плана запуска`,
        assignee,
        deadline: index % 2 ? null : "до конца следующей недели",
      })),
  ),
};

// * the transcript text picks the scenario, any other text gets DEFAULT_ANSWER
const SCENARIOS: Record<string, () => unknown> = {
  "/empty": () => ({ summary: "Обсудили итоги квартала.", tasks: [] }),
  "/long": () => LONG_ANSWER,
  "/error": () => {
    throw new LlmError("overloaded");
  },
};

export const completeJsonWithMock: CompleteJson = async ({ user }) => {
  console.warn("LLM_MOCK is on: the answer does not depend on the transcript");
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS));

  const scenario = SCENARIOS[user];
  return scenario ? scenario() : DEFAULT_ANSWER;
};
