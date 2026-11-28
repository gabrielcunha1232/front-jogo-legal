import type { InputHTMLAttributes } from 'react'

export function Field({ label, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs font-bold uppercase tracking-widest">{label}</span>
      <input
        {...props}
        className="retro-box bg-white/60 px-3 py-2 text-base shadow-hard-sm outline-none focus:bg-white focus:shadow-hard"
      />
    </label>
  )
}
