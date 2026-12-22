const RAIO = 38;
const VOLTA = 2 * Math.PI * RAIO;

/** O anel da placa de proibição, que se fecha conforme o tempo passa. */
export function Anel({ restanteMs, totalMs }: { restanteMs: number; totalMs: number }) {
  const segundos = Math.ceil(restanteMs / 1000);
  const fracao = Math.min(1, restanteMs / totalMs);
  return (
    <div
      role="timer"
      aria-label={`${segundos} segundos restantes`}
      className="baixa:size-16 relative size-24 shrink-0"
    >
      <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r="50" className="fill-tinta" />
        <circle cx="50" cy="50" r="46" className="fill-white" />
        <circle
          cx="50"
          cy="50"
          r={RAIO}
          fill="none"
          strokeWidth="16"
          strokeDasharray={VOLTA}
          strokeDashoffset={VOLTA * (1 - fracao)}
          className="stroke-proibido"
        />
        <circle cx="50" cy="50" r="30" className="stroke-tinta fill-white" strokeWidth="4" />
      </svg>
      <span
        aria-hidden="true"
        className={`letreiro baixa:text-2xl absolute inset-0 grid place-items-center text-4xl tracking-normal ${segundos <= 10 ? 'text-proibido' : ''}`}
      >
        {segundos}
      </span>
    </div>
  );
}
