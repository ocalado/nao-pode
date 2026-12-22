import { useEffect } from 'react';

/** Impede o celular de apagar a tela enquanto `ativo`. */
export function useTelaAcesa(ativo: boolean) {
  useEffect(() => {
    if (!ativo || !('wakeLock' in navigator)) return;
    let trava: WakeLockSentinel | null = null;
    let cancelado = false;

    const pedir = async () => {
      if (document.visibilityState !== 'visible') return;
      try {
        const nova = await navigator.wakeLock.request('screen');
        if (cancelado) void nova.release();
        else trava = nova;
      } catch {
        // Negado (bateria fraca, por exemplo): o jogo funciona do mesmo jeito.
      }
    };

    void pedir();
    document.addEventListener('visibilitychange', pedir);
    return () => {
      cancelado = true;
      document.removeEventListener('visibilitychange', pedir);
      void trava?.release();
    };
  }, [ativo]);
}
