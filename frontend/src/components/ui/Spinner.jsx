import React from 'react';

export const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return (
    <div className={`flex justify-center items-center py-6 ${className}`}>
      <div className={`${sizes[size]} border-3 border-brand-200 border-t-brand-600 rounded-full animate-spin`} />
    </div>
  );
};
