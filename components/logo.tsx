export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display text-lg font-semibold tracking-tight ${className}`}>
      <span aria-hidden="true" className="relative inline-flex size-5 items-center justify-center">
        <span className="absolute inset-0 rounded-full border border-current opacity-60" />
        <span className="size-2.5 rounded-full bg-primary" />
      </span>
      <span>
        not<span className="text-festival">·</span>ex
      </span>
    </span>
  )
}
