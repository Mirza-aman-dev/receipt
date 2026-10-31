import React from 'react';
import clsx from 'clsx';

export const SegmentedControl = ({ options, value, onChange, className }) => {
  return (
    <div className={clsx("inline-flex bg-surface-container-high p-1 rounded-soft", className)}>
      {options.map((option) => {
        const isActive = value === (option.value || option);
        return (
          <button
            key={option.value || option}
            onClick={() => onChange(option.value || option)}
            className={clsx(
              "px-4 py-1.5 text-[13px] font-medium rounded-sm transition-all duration-200",
              isActive 
                ? "bg-surface-white text-onSurface shadow-sm" 
                : "text-onSurface-variant hover:text-onSurface"
            )}
          >
            {option.label || option}
          </button>
        );
      })}
    </div>
  );
};
