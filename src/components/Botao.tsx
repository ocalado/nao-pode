import type { ComponentProps } from 'react';

const estilos = {
  cheio: 'bg-tinta text-white',
  claro: 'bg-white text-tinta',
  texto: 'underline underline-offset-4',
  discreto: '',
};

interface Props extends ComponentProps<'button'> {
  estilo?: keyof typeof estilos;
  grande?: boolean;
}

export function Botao({ estilo = 'cheio', grande = false, className = '', ...props }: Props) {
  return (
    <button
      type="button"
      className={`rounded-lg px-2 py-3 font-bold transition-transform active:scale-[0.97] disabled:opacity-50 ${grande ? 'min-h-16 text-2xl' : 'min-h-12 text-lg'} ${estilos[estilo]} ${className}`}
      {...props}
    />
  );
}
