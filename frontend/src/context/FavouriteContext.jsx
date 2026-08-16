import React, { createContext, useContext, useState, useEffect } from 'react';

const FavouriteContext = createContext();

export const FavouriteProvider = ({ children }) => {
  const [favourites, setFavourites] = useState(() => {
    const saved = localStorage.getItem('ardo_favourites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('ardo_favourites', JSON.stringify(favourites));
  }, [favourites]);

  const toggleFavourite = (vehicle) => {
    setFavourites(prev => {
      const exists = prev.some(item => item.id === vehicle.id);
      if (exists) {
        return prev.filter(item => item.id !== vehicle.id);
      }
      return [...prev, vehicle];
    });
  };

  const isFavourite = (id) => favourites.some(item => item.id === id);

  return (
    <FavouriteContext.Provider value={{ favourites, toggleFavourite, isFavourite }}>
      {children}
    </FavouriteContext.Provider>
  );
};

export const useFavourite = () => useContext(FavouriteContext);
