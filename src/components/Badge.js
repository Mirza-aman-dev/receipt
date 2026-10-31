import React from 'react';
import clsx from 'clsx';

export const Badge = ({ children, status = 'default', className }) => {
  const variants = {
    default: "bg-surface-container text-onSurface-variant",
    success: "bg-status-success/10 text-status-success",
    warning: "bg-status-warning/10 text-status-warning",
    error: "bg-status-error/10 text-status-error",
    primary: "bg-primary/10 text-primary-dark"
  };

  return (
    <span className={clsx(
      "inline-flex items-center px-2 py-0.5 rounded-soft text-[12px] font-medium",
      variants[status],
      className
    )}>
      {children}
    </span>
  );
};
