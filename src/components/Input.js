import React from 'react';
import clsx from 'clsx';

export const Input = React.forwardRef(({ className, label, error, icon: Icon, ...props }, ref) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && <label className="text-[13px] font-medium text-onSurface">{label}</label>}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-onSurface-muted">
            <Icon size={16} />
          </div>
        )}
        <input
          ref={ref}
          className={clsx(
            "w-full h-10 px-3 bg-surface-white border rounded-soft text-[14px] text-onSurface placeholder:text-onSurface-muted transition-all outline-none",
            "focus:border-primary focus:ring-2 focus:ring-primary/20",
            error ? "border-status-error" : "border-border",
            Icon && "pl-9",
            className
          )}
          {...props}
        />
      </div>
      {error && <span className="text-[12px] text-status-error">{error}</span>}
    </div>
  );
});

Input.displayName = 'Input';
