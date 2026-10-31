import React from 'react';
import clsx from 'clsx';

export const Select = React.forwardRef(({ className, label, error, options, ...props }, ref) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && <label className="text-[13px] font-medium text-onSurface">{label}</label>}
      <select
        ref={ref}
        className={clsx(
          "w-full h-10 px-3 bg-surface-white border rounded-soft text-[14px] text-onSurface outline-none appearance-none cursor-pointer transition-all",
          "focus:border-primary focus:ring-2 focus:ring-primary/20",
          error ? "border-status-error" : "border-border",
          className
        )}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236B7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 0.75rem center',
          backgroundSize: '16px'
        }}
        {...props}
      >
        {options?.map((opt, i) => (
          <option key={i} value={opt.value || opt}>{opt.label || opt}</option>
        ))}
      </select>
      {error && <span className="text-[12px] text-status-error">{error}</span>}
    </div>
  );
});

Select.displayName = 'Select';
