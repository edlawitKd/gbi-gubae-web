import { useState, useEffect } from "react";

export default function useFavorites(key) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(key)) || [];
    setFavorites(saved);
  }, [key]);

  const toggleFavorite = (item) => {
    let updated = [];
    if (favorites.some((f) => f.id === item.id)) {
      updated = favorites.filter((f) => f.id !== item.id);
    } else {
      updated = [...favorites, item];
    }
    setFavorites(updated);
    localStorage.setItem(key, JSON.stringify(updated));
  };

  const isFavorite = (id) => favorites.some((f) => f.id === id);

  return { favorites, toggleFavorite, isFavorite };
}
