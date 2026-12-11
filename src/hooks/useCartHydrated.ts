"use client";

import { useEffect, useState } from "react";

/**
 * True só depois do primeiro effect no client. `useState(false)` sempre
 * parte do mesmo valor no server e no primeiro render do client — não tem
 * como dar mismatch de hidratação, independente de quão rápido (ou em que
 * ordem) o `persist` do Zustand termina de ler o localStorage em cada
 * componente.
 *
 * Tentativas anteriores leram `persist.hasHydrated()` direto no
 * `useState` inicial: parecia certo (mesmo valor nos dois lados em teoria),
 * mas essa página usa Partial Prerendering + hidratação seletiva do React,
 * que hidrata os `ProductCard` da vitrine como "ilhas" independentes,
 * cedendo o controle pro browser entre uma e outra — e o `persist` (que
 * resolve a leitura do localStorage de forma síncrona) já tinha terminado
 * a tempo do 2º card hidratar, mas não do 1º, dando um mismatch real
 * reportado pelo React (erro #418 em produção), não só um flicker visual.
 * Depender só do próprio ciclo de vida do componente (e não de um estado
 * compartilhado entre componentes) evita essa corrida.
 */
export function useCartHydrated(): boolean {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- padrão deliberado: o efeito só existe pra marcar "já hidratei", não pra sincronizar com nada externo
    setMounted(true);
  }, []);

  return mounted;
}
