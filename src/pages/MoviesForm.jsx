import { useState } from "react";
import { movieService } from "../services/api";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";

function MoviesForm() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMovieId, setSelectedMovieId] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      const data = await movieService.searchMovies(searchQuery.trim());
      setSearchResults(data.results || []);
    } catch (error) {
      console.error("Error searching movies:", error);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-6 py-8 max-w-6xl">
      <h1 className="text-3xl font-bold mb-8 text-charcoal-brew">Movies</h1>

      {/* Search Movies Form */}
      <div className="bg-gray-50 p-8 rounded-lg shadow-sm mb-8">
        <h2 className="text-2xl font-bold mb-6 text-charcoal-brew">
          Search Movies
        </h2>
        <form onSubmit={handleSearch} className="space-y-4">
          <div>
            <label
              htmlFor="movie-search"
              className="block text-sm font-semibold mb-2 text-charcoal-brew"
            >
              Search Query
            </label>
            <input
              id="movie-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter movie title, director, or genre..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-matcha-cream"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-charcoal-brew text-white py-3 px-6 rounded-lg font-semibold hover:bg-opacity-90 transition focus:outline-none focus:ring-2 focus:ring-matcha-cream disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </form>
      </div>

      {/* Search Results */}
      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-600">Searching movies...</p>
        </div>
      ) : searchResults.length > 0 ? (
        <div>
          <h2 className="text-2xl font-bold mb-6 text-charcoal-brew">
            Results ({searchResults.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {searchResults.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onClick={() => setSelectedMovieId(movie.id)}
              />
            ))}
          </div>
        </div>
      ) : searchQuery ? (
        <div className="text-center py-12">
          <p className="text-gray-600">No movies found for "{searchQuery}"</p>
        </div>
      ) : null}

      {selectedMovieId && (
        <MovieModal
          movieId={selectedMovieId}
          onClose={() => setSelectedMovieId(null)}
        />
      )}
    </div>
  );
}

export default MoviesForm;
