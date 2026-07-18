import type { HTMLMotionProps } from 'framer-motion';
import { motion } from 'framer-motion';
import { forwardRef } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', children, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ y: -4, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'tween', ease: [0.22, 0.61, 0.36, 1], duration: 0.4 }}
        className={cn(
          'relative px-8 py-3 rounded-full font-sora font-semibold text-base overflow-hidden transition-all duration-300 flex items-center justify-center',
          variant === 'primary' &&
            'bg-primary text-white hover:bg-secondary hover:shadow-[0_0_20px_rgba(123,46,255,0.4)]',
          variant === 'secondary' &&
            'glass text-white hover:bg-white/5 border border-white/10 hover:border-white/20',
          className
        )}
        {...props}
      >
        <span className="relative z-10">{children as React.ReactNode}</span>
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
