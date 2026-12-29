import React, { useRef } from 'react';
import { m, useInView, useReducedMotion } from 'framer-motion';

interface AnimatedContentProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

export const AnimatedContent: React.FC<AnimatedContentProps> = ({ 
  children, 
  className = '', 
  delay = 0,
  direction = 'up'
}) => {

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const reduced = useReducedMotion();
  const offset = direction === 'up' ? {y: 12} : direction === 'down' ? {y:-12} : direction === 'left' ? {x:12} : {x:-12};
  return (
    <m.div
      ref={ref}
      initial={false}
      animate={inView || reduced ? {x:0,y:0,opacity:1} : {...offset,opacity:1}}
      transition={{ duration: 0.5, delay: inView ? Math.min(delay,0.15) : 0 }}
      className={className}
    >
      {children}
    </m.div>
  );
};
