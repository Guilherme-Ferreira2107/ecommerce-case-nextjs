import Link from "next/link";
import { EmptyState } from "@/components/ui/EmptyState";

export default function ProductNotFound() {
  return (
    <EmptyState
      title="Esse produto não existe"
      description="Pode ter sido removido do catálogo, ou o link está incorreto."
      action={
        <Link href="/" className="text-brand font-medium hover:underline">
          Voltar à vitrine
        </Link>
      }
    />
  );
}
