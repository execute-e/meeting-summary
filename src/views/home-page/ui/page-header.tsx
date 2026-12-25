import { SITE_NAME } from "@/src/shared/const/site";

export function PageHeader() {
  return (
    <header className="flex h-12 shrink-0 items-center px-4 lg:h-14 lg:px-5">
      <h1 className="font-display text-lg font-medium">
        <span className="marker whitespace-nowrap">{SITE_NAME}</span>
      </h1>
    </header>
  );
}
