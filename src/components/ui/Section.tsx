import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import type { ReactNode, FC } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  id?: string;
  delay?: number;
}

export const Section: FC<SectionProps> = ({ 
  children, 
  className, 
  title, 
  subtitle, 
  id, 
  delay = 0 
}) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay }}
      className={cn("w-full py-24 px-8 md:px-16", className)}
    >
      {(title || subtitle) && (
        <div className="mb-20 text-center">
          {title && (
            <motion.span
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              whileInView={{ opacity: 1, letterSpacing: "0.2em" }}
              transition={{ duration: 1.5 }}
              className="text-gold font-sans text-xs uppercase tracking-[0.2em] mb-4 block"
            >
              {title}
            </motion.span>
          )}
          {subtitle && (
            <h2 className="text-on-surface font-serif text-4xl md:text-5xl tracking-tight">
              {subtitle}
            </h2>
          )}
        </div>
      )}
      {children}
    </motion.section>
  );
};
