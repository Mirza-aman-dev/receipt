import React from 'react';
import clsx from 'clsx';

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className, 
  icon: Icon,
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium rounded-soft transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-primary text-surface-white hover:bg-primary-dark shadow-sm",
    secondary: "bg-surface-white text-onSurface border border-border hover:bg-surface-container-low shadow-sm",
    outline: "bg-transparent text-onSurface border border-border hover:bg-surface-container-low",
    ghost: "bg-transparent text-onSurface-variant hover:bg-surface-container-low hover:text-onSurface",
    danger: "bg-status-error text-surface-white hover:opacity-90 shadow-sm",
  };
  
  const sizes = {
    sm: "h-8 px-3 text-[13px]",
    md: "h-10 px-4 text-[14px]",
    lg: "h-12 px-6 text-[16px]",
    icon: "h-10 w-10 p-2",
  };

  return (
    <button 
      className={clsx(baseStyles, variants[variant], sizes[size], className)} 
      {...props}
    >
      {Icon && <Icon size={size === 'sm' ? 14 : 18} className={clsx(children && "mr-2")} />}
      {children}
    </button>
  );
};
