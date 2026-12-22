import { coresDosTimes } from '../lib/cores';
import type { Time } from '../lib/jogo';

export function Placar({ times }: { times: Time[] }) {
  return (
    <ul className="border-tinta divide-tinta divide-y-4 border-4">
      {times.map((time, i) => (
        <li key={i} className="baixa:text-base flex items-stretch bg-white text-xl">
          <span className="baixa:py-1 min-w-0 flex-1 px-3 py-2 break-words">{time.nome}</span>
          <span
            className={`letreiro border-tinta baixa:text-2xl grid min-w-16 place-items-center border-l-4 px-3 text-3xl ${coresDosTimes[i]}`}
          >
            {time.pontos}
          </span>
        </li>
      ))}
    </ul>
  );
}
