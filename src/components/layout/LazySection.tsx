import React, { Suspense } from 'react';

// Essential content is present immediately; lazy imports split code, not visibility.
export const LazySection: React.FC<{children: React.ReactNode; fallback?: React.ReactNode; className?: string; rootMargin?: string}> = ({ children, fallback = null, className = '' }) => (
  <div className={className}><Suspense fallback={fallback}>{children}</Suspense></div>
);
