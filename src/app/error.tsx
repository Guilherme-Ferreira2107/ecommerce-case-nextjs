"use client";

import { ErrorState } from "@/components/ui/ErrorState";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorState
      title="Não conseguimos carregar a vitrine"
      description="Pode ser uma instabilidade momentânea na DummyJSON. Tente novamente em alguns segundos."
      onRetry={reset}
    />
  );
}
