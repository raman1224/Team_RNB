import React from 'react'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  isLoading?: boolean
  icon?: React.ReactNode
  children: React.ReactNode
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    className = '',
    variant = 'primary',
    size = 'md',
    isLoading = false,
    icon,
    children,
    disabled,
    ...props
  }, ref) => {
    const baseClasses = `
      inline-flex items-center justify-center
      font-medium rounded-xl
      transition-all duration-300
      focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500
      disabled:opacity-50 disabled:cursor-not-allowed
      transform active:scale-95
    `

    const variantClasses = {
      primary: `
        bg-gradient-to-r from-primary-500 to-primary-600
        text-white shadow-lg
        hover:shadow-xl hover:from-primary-600 hover:to-primary-700
        hover:-translate-y-0.5
      `,
      secondary: `
        bg-gradient-to-r from-secondary-500 to-secondary-600
        text-white shadow-lg
        hover:shadow-xl hover:from-secondary-600 hover:to-secondary-700
        hover:-translate-y-0.5
      `,
      ghost: `
        glass text-gray-700 dark:text-gray-200
        hover:shadow-lg hover:bg-white/60 dark:hover:bg-gray-800/60
        hover:-translate-y-0.5
      `,
      outline: `
        border-2 border-primary-500 text-primary-500
        hover:bg-primary-500 hover:text-white hover:shadow-lg
        hover:-translate-y-0.5
      `,
      danger: `
        bg-gradient-to-r from-red-500 to-red-600
        text-white shadow-lg
        hover:shadow-xl hover:from-red-600 hover:to-red-700
        hover:-translate-y-0.5
      `
    }

    const sizeClasses = {
      xs: 'px-2 py-1 text-xs gap-1',
      sm: 'px-3 py-2 text-sm gap-2',
      md: 'px-4 py-2.5 text-base gap-2',
      lg: 'px-6 py-3 text-lg gap-3',
      xl: 'px-8 py-4 text-xl gap-3'
    }

    const classes = `
      ${baseClasses}
      ${variantClasses[variant]}
      ${sizeClasses[size]}
      ${className}
    `

    return (
      <motion.button
        ref={ref}
        className={classes}
        disabled={disabled || isLoading}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Loading...</span>
          </>
        ) : (
          <>
            {icon && <span>{icon}</span>}
            {children}
          </>
        )}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'


export { Button }
