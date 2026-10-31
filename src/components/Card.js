import React from 'react';
import clsx from 'clsx';

export const Card = ({ children, className, ...props }) => {
  return (
    <div className={clsx("bg-surface-white border border-border rounded-card", className)} {...props}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className, title, description, action }) => (
  <div className={clsx("p-6 border-b border-border flex justify-between items-start", className)}>
    <div>
      {title && <h3 className="text-[18px] font-semibold text-onSurface">{title}</h3>}
      {description && <p className="text-[14px] text-onSurface-muted mt-1">{description}</p>}
      {children}
    </div>
    {action && <div>{action}</div>}
  </div>
);

export const CardContent = ({ children, className, ...props }) => (
  <div className={clsx("p-6", className)} {...props}>
    {children}
  </div>
);
