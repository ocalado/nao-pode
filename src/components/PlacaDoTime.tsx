import type { ReactNode } from 'react';
import { coresDosTimes } from '../lib/cores';

/** Tela inteira na cor do time, com o filete branco das placas de rodovia. */
export function PlacaDoTime({ time, children }: { time: number; children: ReactNode }) {
  return (
    <main className={`area-segura flex min-h-dvh text-white ${coresDosTimes[time]}`}>
      <div className="flex w-full rounded-2xl border-[3px] border-white">
        <div className="mx-auto flex w-full max-w-md flex-col gap-4 p-4">{children}</div>
      </div>
    </main>
  );
}
