import { Link } from 'react-router-dom';
import '../css/Favorites.css';
import MovieCard from '../components/MovieCard';
import { useMovieContext } from '../context/MovieContext';

function Favorite(){
    const { favorites } = useMovieContext();
    const favoriteCount = favorites.length;

    return (
        <div className="favorites">
            <section className="favorites-hero">
                <div className="favorites-copy">
                    <p className="favorites-kicker">Your Watchlist</p>
                    <h1>Keep the movies worth revisiting in one clean shelf.</h1>
                    <p className="favorites-description">
                        Save standout films, build a personal shortlist, and come back when you are ready to watch.
                    </p>
                </div>

                <div className="favorites-summary">
                    <div className="summary-card">
                        <span className="summary-value">{favoriteCount}</span>
                        <span className="summary-label">Saved titles</span>
                    </div>
                    <div className="summary-card">
                        <span className="summary-value">{favoriteCount > 0 ? 'Ready' : 'Start'}</span>
                        <span className="summary-label">{favoriteCount > 0 ? 'Your picks are waiting' : 'Building your list'}</span>
                    </div>
                </div>
            </section>

            {favoriteCount > 0 ? (
                <section className="favorites-panel">
                    <div className="favorites-grid">
                        {favorites.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                </section>
            ) : (
                <section className="favorites-panel favorites-empty">
                    <div className="favorites-empty-icon">+</div>
                    <h2>No favorites yet</h2>
                    <p>
                        Tap the heart on any movie card to save it here. Once you start, this page becomes your quick-access collection.
                    </p>
                    <Link className="favorites-link" to="/">Browse movies</Link>
                </section>
            )}
        </div>
    );
}

export default Favorite;
