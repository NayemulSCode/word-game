import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../../utils/cn';

interface CardProps extends HTMLMotionProps<'div'> {
  glass?: boolean;
}

export const Card: React.FC<CardProps> = ({
  className,
  children,
  glass = true,
  ...props
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className={cn(
        'rounded-3xl p-6 shadow-xl backdrop-blur-3xl',
        glass 
          ? 'bg-white/70 border border-white/50 shadow-indigo-500/10' 
          : 'bg-white',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};
