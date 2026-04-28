import {createContext, useState , useEffect , useContext} from 'react';

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({children}) => {
    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        const storedFavorites = localStorage.getItem('favorites')

        if (storedFavorites) {
            setFavorites(JSON.parse(storedFavorites));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);

    const addFavorite = (movie) => {
        setFavorites((prevFavorites) => {
            if (!prevFavorites.some((fav) => fav.id === movie.id)) {
                return [...prevFavorites, movie];
            }
            return prevFavorites;
        });
    };

    const removeFavorite = (movieId) => {
        setFavorites((prevFavorites) => prevFavorites.filter((fav) => fav.id !== movieId));
    };

    const isFavorite = (movieId) => {
        return favorites.some((fav) => fav.id === movieId);
    }

    const value = {
        favorites,
        setFavorites,
        addFavorite,
        removeFavorite,
        isFavorite
    };

    return (
        <MovieContext.Provider value={value}>
            {children}
        </MovieContext.Provider>
    );
}