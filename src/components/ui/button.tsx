'use client'

import { cn } from '@/lib/utils'
import { type ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'link'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-200 select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
          {
            // Variants
            'bg-gold text-black hover:bg-gold-light active:scale-[0.98] shadow-lg hover:shadow-[0_0_20px_rgba(201,168,76,0.4)]':
              variant === 'primary',
            'border border-gold/40 text-gold hover:bg-gold/10 hover:border-gold active:scale-[0.98]':
              variant === 'outline',
            'text-white/70 hover:text-white hover:bg-white/5 active:scale-[0.98]':
              variant === 'ghost',
            'text-gold hover:text-gold-light underline-offset-4 hover:underline p-0 rounded-none':
              variant === 'link',
            // Sizes
            'text-xs px-4 py-2': size === 'sm',
            'text-sm px-6 py-2.5': size === 'md',
            'text-base px-8 py-3.5': size === 'lg',
            'w-full': fullWidth,
            'px-0 py-0': variant === 'link',
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export { Button }
