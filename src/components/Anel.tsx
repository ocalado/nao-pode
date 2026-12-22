const RAIO = 42;
const VOLTA = 2 * Math.PI * RAIO;

/** O anel da placa de proibição, que se fecha conforme o tempo passa. */
export function Anel({ restanteMs, totalMs }: { restanteMs: number; totalMs: number }) {
  const segundos = Math.ceil(restanteMs / 1000);
  const fracao = Math.min(1, restanteMs / totalMs);
  return (
    <div
      role="timer"
      aria-label={`${segundos} segundos restantes`}
      className="baixa:size-16 relative size-24"
    >
      <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r="50" className="fill-white" />
        <circle
          cx="50"
          cy="50"
          r={RAIO}
          fill="none"
          strokeWidth="12"
          className="stroke-neutral-200"
        />
        <circle
          cx="50"
          cy="50"
          r={RAIO}
          fill="none"
          strokeWidth="12"
          strokeDasharray={VOLTA}
          strokeDashoffset={VOLTA * (1 - fracao)}
          className="stroke-proibido"
        />
      </svg>
      <span
        aria-hidden="true"
        className={`baixa:text-2xl absolute inset-0 grid place-items-center pt-1 text-4xl font-black tabular-nums ${segundos <= 10 ? 'text-proibido' : 'text-tinta'}`}
      >
        {segundos}
      </span>
    </div>
  );
}
