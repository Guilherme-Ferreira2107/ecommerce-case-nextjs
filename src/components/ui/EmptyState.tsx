interface EmptyStateProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div
      role="status"
      className="border-line flex flex-col items-center gap-2 rounded-lg border border-dashed px-6 py-16 text-center"
    >
      <p className="text-ink font-semibold">{title}</p>
      {description && (
        <p className="text-ink-soft max-w-sm text-sm">{description}</p>
      )}
      {action}
    </div>
  );
}
