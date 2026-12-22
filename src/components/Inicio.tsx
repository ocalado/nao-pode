import { Botao } from './Botao';
import { Explosao } from './Explosao';
import { Quadro } from './Quadro';

const pontos = [
  { valor: '+1', cor: 'bg-verde', texto: 'Acertou a palavra' },
  { valor: '0', cor: 'bg-white', texto: 'Falou uma proibida' },
  { valor: '−1', cor: 'bg-proibido text-white', texto: 'Pulou a carta' },
];

export function Inicio({ aoComecar }: { aoComecar: () => void }) {
  return (
    <Quadro cor="bg-amarelo" ponto="#ff9d2e">
      <Explosao cor="fill-proibido" className="baixa:h-56 -mx-1 my-auto h-72">
        <h1
          aria-label="Não Pode"
          className="letreiro letreiro-contornado -rotate-6 text-center text-7xl leading-[0.9]"
        >
          Não
          <br />P
          <svg viewBox="0 0 64 64" className="-mx-0.5 inline size-[0.8em] align-[-0.06em]">
            <circle cx="32" cy="32" r="31" className="fill-tinta" />
            <circle
              cx="32"
              cy="32"
              r="19.5"
              className="stroke-proibido fill-white"
              strokeWidth="11"
            />
            <path d="M17 17 47 47" className="stroke-tinta" strokeWidth="15" />
            <path d="M16 16 48 48" className="stroke-proibido" strokeWidth="9" />
          </svg>
          de
        </h1>
      </Explosao>
      <section aria-label="Regras do jogo" className="border-tinta border-4 bg-white">
        <p className="px-4 py-3 text-[min(1.125rem,4.6vw)] leading-snug">
          Faça seu time adivinhar a palavra sem falar nenhuma das 5 proibidas.
        </p>
        <ul className="border-tinta divide-tinta divide-y-[3px] border-t-4">
          {pontos.map((p) => (
            <li key={p.valor} className="flex items-stretch">
              <span
                className={`letreiro border-tinta grid w-14 shrink-0 place-items-center border-r-[3px] py-1.5 text-2xl leading-none ${p.cor}`}
              >
                {p.valor}
              </span>
              <span className="self-center px-3 leading-tight">{p.texto}</span>
            </li>
          ))}
        </ul>
      </section>
      <Botao estilo="vermelho" grande onClick={aoComecar}>
        Começar
      </Botao>
    </Quadro>
  );
}
