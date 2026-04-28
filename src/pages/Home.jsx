import MovieCard from '../components/MovieCard';
import '../css/Home.css';
import { useState } from 'react';
import { useEffect } from 'react';
import { searchMovies , getPopularMovies } from '../services/api';

function Home(){
    const [searchQuery, setSearchQuery] = useState('');
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            } catch (error) {
                console.error("Error fetching popular movies:", error);
                setError(error);
            }
            finally {
                setLoading(false);
            }
        };

        loadPopularMovies();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim() === '') {
            return;
        }
        setLoading(true);
        searchMovies(searchQuery)
            .then((results) => {
                setMovies(results);
                setError(null);
            })
            .catch((error) => {
                console.error("Error searching movies:", error);
                setError(error);
            })
            .finally(() => {
                setLoading(false);
            });
    };

    const filteredMovies = movies.filter((movie) =>
        movie.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const pageTitle = searchQuery.trim()
        ? `Results for "${searchQuery}"`
        : 'Trending movies';

    const pageDescription = searchQuery.trim()
        ? `Browse ${filteredMovies.length} matching titles and refine your search anytime.`
        : 'Popular picks, fresh posters, and a faster way to find your next watch.';

    return (
        <div className="home">
            <section className="home-hero">
                <div className="home-copy">
                    <p className="home-kicker">Movie Explorer</p>
                    <h1>Search bold stories, cult classics, and tonight&apos;s next pick.</h1>
                    <p className="home-description">
                        Discover popular releases instantly or search the catalog for a specific title.
                    </p>
                    <div className="home-stats">
                        <div className="stat-chip">
                            <span className="stat-value">{movies.length}</span>
                            <span className="stat-label">Loaded now</span>
                        </div>
                        <div className="stat-chip">
                            <span className="stat-value">{filteredMovies.length}</span>
                            <span className="stat-label">Matching titles</span>
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSearch} className="search-panel">
                    <label className="search-label" htmlFor="movie-search">Find a movie</label>
                    <div className="search-form">
                        <input
                            id="movie-search"
                            type="text"
                            placeholder="Search for a movie..."
                            className="search-input"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <button type="submit" className="search-button">Search</button>
                    </div>
                    <p className="search-hint">Try: Dune, Inception, Interstellar, Parasite</p>
                </form>
            </section>

            <section className="results-section">
                <div className="results-header">
                    <div>
                        <p className="results-kicker">Collection</p>
                        <h2>{pageTitle}</h2>
                    </div>
                    <p className="results-description">{pageDescription}</p>
                </div>

                {error && <p className="error-message">Error fetching movies: {error.message}</p>}

                {loading ? (
                    <div className="status-panel">
                        <div className="status-spinner" />
                        <p>Loading movies...</p>
                    </div>
                ) : filteredMovies.length > 0 ? (
                    <div className="movies-grid">
                        {filteredMovies.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                ) : (
                    <div className="status-panel empty-state">
                        <p className="empty-title">No movies matched that search.</p>
                        <p className="empty-copy">Adjust the title or clear the search to explore what&apos;s trending.</p>
                    </div>
                )}
            </section>
        </div>
    );
}

export default Home
