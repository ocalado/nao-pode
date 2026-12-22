import { useEffect, useSyncExternalStore } from 'react';

/** As telas antes da partida. Ficam no endereço para o botão voltar do celular funcionar. */
export type Passo = 'inicio' | 'times' | 'regras';

function lerPasso(): Passo {
  const passo = window.location.hash.slice(1);
  return passo === 'times' || passo === 'regras' ? passo : 'inicio';
}

function assinar(aoMudar: () => void) {
  window.addEventListener('hashchange', aoMudar);
  return () => window.removeEventListener('hashchange', aoMudar);
}

export function irPara(passo: Passo) {
  window.location.hash = passo === 'inicio' ? '' : passo;
}

export function usePasso(): Passo {
  const passo = useSyncExternalStore(assinar, lerPasso);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [passo]);
  return passo;
}
