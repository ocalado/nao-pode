import { coresDosTimes } from '../lib/cores';
import type { Time } from '../lib/jogo';

export function Placar({ times }: { times: Time[] }) {
  return (
    <ul className="overflow-hidden rounded-xl border-[3px] border-white">
      {times.map((time, i) => (
        <li
          key={i}
          className={`flex items-baseline justify-between gap-4 px-4 pt-3 pb-2 text-xl font-bold text-white ${coresDosTimes[i]}`}
        >
          <span className="min-w-0 break-words">{time.nome}</span>
          <span className="text-2xl font-black tabular-nums">{time.pontos}</span>
        </li>
      ))}
    </ul>
  );
}
