export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`font-display leading-none ${className}`}>
      BLE<span className="text-fascista">FE</span>
    </span>
  )
}
