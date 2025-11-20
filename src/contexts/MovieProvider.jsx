import {createContext, useState, useContext, useEffect} from "react"

const MovieContext = createContext()

export const useMovie = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error('useMovie must be used within MovieProvider');
  }
  return context;
};

export const MovieProvider = ({children}) => {

    const [favorites, setFavorites] = useState(() => {
    const storedFavs = localStorage.getItem("favorites");
    try {
      return storedFavs ? JSON.parse(storedFavs) : null;
    } catch {
      return null;
    }
  });

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    }, [favorites])

    const addToFavorites = (movie) => {
        setFavorites(prev => [...prev, movie])
    }

    const removeFromFavorites = (movieId) => {
        setFavorites(prev => prev.filter(movie => movie.id !== movieId))
    }
    
    const isFavorite = (movieId) => {
        return favorites.some(movie => movie.id === movieId)
    }

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite
    }

    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}