import { Button } from "@/src/shared/components/ui/button";

interface FormActionsProps {
  isPending: boolean;
  canRetry: boolean;
  error: string | null;
  errorId: string;
  onFillExample: () => void;
}

function getSubmitLabel(isPending: boolean, canRetry: boolean): string {
  if (isPending) return "Отмечаем главное…";
  return canRetry ? "Повторить" : "Получить итоги";
}

export function FormActions({
  isPending,
  canRetry,
  error,
  errorId,
  onFillExample,
}: FormActionsProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-1 p-2 lg:justify-end lg:gap-2 lg:p-3">
      <Button
        type="submit"
        disabled={isPending}
        title="Enter. Новая строка: Shift + Enter"
        className="order-last grow lg:grow-0"
      >
        {getSubmitLabel(isPending, canRetry)}
      </Button>
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="min-w-0 flex-1 basis-full text-center text-sm text-destructive lg:basis-48 lg:pl-2 lg:text-left"
        >
          {error}
        </p>
      ) : (
        !isPending && (
          <Button
            variant="ghost"
            onClick={onFillExample}
            className="grow lg:grow-0"
          >
            Вставить пример
          </Button>
        )
      )}
    </div>
  );
}
