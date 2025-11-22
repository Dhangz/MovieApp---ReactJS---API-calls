import {createContext, useState, useContext, useEffect} from "react"
import { useAuth } from './AuthProvider';

const MovieContext = createContext()

export const useMovie = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error('useMovie must be used within MovieProvider');
  }
  return context;
};

export const MovieProvider = ({children}) => {

    const { user } = useAuth();
    const [favorites, setFavorites] = useState([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // const [favorites, setFavorites] = useState(() => {
    //   const storedFavs = localStorage.getItem("favorites");
    //   try {
    //     return storedFavs ? JSON.parse(storedFavs) : null;
    //   } catch {
    //     return null;
    //   }
    // });

    // useEffect(() => {
    //     localStorage.setItem('favorites', JSON.stringify(favorites))
    // }, [favorites])

   // ✅ Load favorites when user changes (only once per user)
    useEffect(() => {
      if (user && !isLoaded) {
        const userFavoritesKey = `favorites_${user.id}`;
        const storedFavs = localStorage.getItem(userFavoritesKey);
        
        if (storedFavs) {
          try {
            setFavorites(JSON.parse(storedFavs));
            console.log(`Loaded favorites for user ${user.id}:`, JSON.parse(storedFavs));
          } catch (error) {
            console.error('Error parsing favorites:', error);
            setFavorites([]);
          }
        } else {
          setFavorites([]);
        }
        setIsLoaded(true); // Mark as loaded
      } else if (!user && isLoaded) {
        // User logged out
        setFavorites([]);
        setIsLoaded(false);
      }
    }, [user, isLoaded]);

    // ✅ Save favorites when they change (but only after initial load)
    useEffect(() => {
      if (user && isLoaded) {
        const userFavoritesKey = `favorites_${user.id}`;
        localStorage.setItem(userFavoritesKey, JSON.stringify(favorites));
        console.log(`Saved favorites for user ${user.id}:`, favorites);
      }
    }, [favorites, user, isLoaded]);

    const addToFavorites = (movie) => {
        if (!user) {
      console.warn('User must be logged in to add favorites');
      return;
    }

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