import React from 'react';

export const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  const base = "inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 active:scale-98 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-ardo-orange hover:bg-ardo-orangeHover text-white shadow-sm font-bold",
    orange: "bg-ardo-orange hover:bg-ardo-orangeHover text-white shadow-sm font-bold",
    navy: "bg-ardo-navy hover:bg-ardo-navyDark text-white shadow-sm font-bold",
    blue: "bg-ardo-blueAccent hover:bg-ardo-blueDark text-white shadow-sm font-bold",
    secondary: "bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold",
    outline: "border border-slate-200/90 hover:border-ardo-orange hover:text-ardo-orange hover:bg-slate-50 text-slate-700 bg-white font-bold",
    gold: "bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold shadow-sm",
    danger: "bg-rose-600 hover:bg-rose-700 text-white shadow-sm font-bold",
    ghost: "text-slate-600 hover:bg-slate-100 font-bold"
  };

  const sizes = {
    sm: "px-3.5 py-2 text-xs gap-1.5",
    md: "px-5 py-2.5 text-sm gap-2",
    lg: "px-7 py-3.5 text-base gap-2.5"
  };

  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
};
