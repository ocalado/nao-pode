import { useEffect, useEffectEvent, useState } from 'react';

/** Milissegundos restantes; chama `aoAcabar` quando chega a zero. */
export function useCronometro(terminaEm: number | null, paradoEm: number, aoAcabar: () => void) {
  const [restante, setRestante] = useState(paradoEm);
  const acabou = useEffectEvent(aoAcabar);

  useEffect(() => {
    if (terminaEm === null) return;
    const id = setInterval(() => {
      const falta = Math.max(0, terminaEm - Date.now());
      setRestante(falta);
      if (falta === 0) {
        clearInterval(id);
        acabou();
      }
    }, 100);
    return () => clearInterval(id);
  }, [terminaEm]);

  return terminaEm === null ? paradoEm : restante;
}
