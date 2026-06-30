import { cn } from '@/lib/utils'

type BadgeVariant = 'gold' | 'purple' | 'green' | 'blue' | 'yellow' | 'red' | 'ghost'

interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  className?: string
}

const variantStyles: Record<BadgeVariant, string> = {
  gold:   'bg-gold/15 text-gold border-gold/30',
  purple: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
  green:  'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  blue:   'bg-blue-500/15 text-blue-300 border-blue-500/30',
  yellow: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/30',
  red:    'bg-red-500/15 text-red-300 border-red-500/30',
  ghost:  'bg-white/5 text-white/60 border-white/10',
}

export function Badge({ children, variant = 'ghost', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border',
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
