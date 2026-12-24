import { cn } from "cn";

// * lines of a text where only the main things are marked
const LINES = [
  { width: "w-40" },
  { width: "w-60", mark: "w-20 bg-marker" },
  { width: "w-52" },
  { width: "w-60", mark: "w-20 bg-marker-date" },
  { width: "w-40" },
];

export function EmptyResult() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-5 py-8 lg:gap-8 lg:py-12 text-center">
      <div
        aria-hidden
        className="flex flex-col items-center gap-3 max-[20rem]:[zoom:0.75]"
      >
        {LINES.map(({ width, mark }, index) => (
          <div
            key={index}
            className={cn(
              "flex h-3.5 justify-center rounded-sm bg-foreground/7",
              width,
            )}
          >
            {mark && (
              <div className={cn("-my-1 rounded-xs ring-4 ring-background", mark)} />
            )}
          </div>
        ))}
      </div>
      <p className="max-w-64 text-pretty">
        Здесь останется главное: резюме, задачи и сроки
      </p>
    </div>
  );
}
