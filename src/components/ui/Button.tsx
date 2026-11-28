import type { ButtonHTMLAttributes } from 'react'

type Variante = 'tinta' | 'liberal' | 'fascista' | 'mostarda' | 'papel'

const cores: Record<Variante, string> = {
  tinta: 'bg-ink text-paper',
  liberal: 'bg-liberal text-paper',
  fascista: 'bg-fascista text-paper',
  mostarda: 'bg-mustard text-ink',
  papel: 'bg-paper text-ink',
}

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante
  grande?: boolean
}

export function Button({ variante = 'tinta', grande, className = '', ...props }: Props) {
  return (
    <button
      {...props}
      className={[
        'retro-box retro-press font-display uppercase tracking-wide cursor-pointer',
        'disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none',
        grande ? 'px-6 py-4 text-lg' : 'px-4 py-2 text-sm',
        cores[variante],
        className,
      ].join(' ')}
    />
  )
}
