export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Carregando produto"
      className="grid gap-8 lg:grid-cols-2"
    >
      <div className="bg-surface-muted aspect-square animate-pulse rounded-md" />
      <div className="flex flex-col gap-4">
        <div className="bg-surface-muted h-3 w-24 animate-pulse rounded" />
        <div className="bg-surface-muted h-9 w-3/4 animate-pulse rounded" />
        <div className="bg-surface-muted h-5 w-32 animate-pulse rounded" />
        <div className="bg-surface-muted h-20 animate-pulse rounded" />
        <div className="bg-surface-muted h-11 w-40 animate-pulse rounded-md" />
      </div>
    </div>
  );
}
