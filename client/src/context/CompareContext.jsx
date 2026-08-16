import React, { createContext, useContext, useState, useEffect } from 'react';

const CompareContext = createContext();

export const CompareProvider = ({ children }) => {
  const [compareList, setCompareList] = useState(() => {
    const saved = localStorage.getItem('ardo_compare');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('ardo_compare', JSON.stringify(compareList));
  }, [compareList]);

  const toggleCompare = (vehicle) => {
    setCompareList(prev => {
      const exists = prev.some(item => item.id === vehicle.id);
      if (exists) {
        return prev.filter(item => item.id !== vehicle.id);
      }
      if (prev.length >= 4) {
        alert('You can compare a maximum of 4 vehicles at a time.');
        return prev;
      }
      return [...prev, vehicle];
    });
  };

  const removeCompare = (id) => {
    setCompareList(prev => prev.filter(item => item.id !== id));
  };

  const clearCompare = () => setCompareList([]);

  const isComparing = (id) => compareList.some(item => item.id === id);

  return (
    <CompareContext.Provider value={{ compareList, toggleCompare, removeCompare, clearCompare, isComparing }}>
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => useContext(CompareContext);
