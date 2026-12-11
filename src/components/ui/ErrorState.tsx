interface ErrorStateProps {
  title: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorState({ title, description, onRetry }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="border-danger/30 bg-danger-soft flex flex-col items-center gap-3 rounded-lg border px-6 py-16 text-center"
    >
      <p className="text-ink font-semibold">{title}</p>
      {description && (
        <p className="text-ink-soft max-w-sm text-sm">{description}</p>
      )}
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="bg-brand text-brand-ink cursor-pointer rounded-md px-4 py-2 text-sm font-medium"
        >
          Tentar novamente
        </button>
      )}
    </div>
  );
}
