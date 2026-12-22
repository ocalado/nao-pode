import type { ComponentProps } from 'react';

const estilos = {
  amarelo: 'letreiro border-4 border-tinta bg-amarelo',
  verde: 'letreiro border-4 border-tinta bg-verde',
  vermelho: 'letreiro border-4 border-tinta bg-proibido text-white',
  branco: 'border-[3px] border-tinta bg-white',
  texto: 'underline underline-offset-4',
};

interface Props extends ComponentProps<'button'> {
  estilo?: keyof typeof estilos;
  grande?: boolean;
}

export function Botao({ estilo = 'amarelo', grande = false, className = '', ...props }: Props) {
  return (
    <button
      type="button"
      className={`rounded-xl px-2 leading-none whitespace-nowrap transition-transform active:scale-95 disabled:bg-neutral-300 disabled:text-neutral-600 ${grande ? 'min-h-16 text-3xl' : 'min-h-12 text-[min(1.125rem,4.6vw)]'} ${estilos[estilo]} ${className}`}
      {...props}
    />
  );
}
