import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";
import { movieService, PLATFORM_IDS } from "../services/api";

function Home() {
  const location = useLocation();
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selectedMovieId, setSelectedMovieId] = useState(null);
  const [searchQuery, setSearchQuery] = useState(
    location.state?.searchQuery || ""
  );
  const [filters, setFilters] = useState({});

  useEffect(() => {
    fetchMovies(1);
  }, []);

  // Reset to default when navigating to home without search query
  useEffect(() => {
    if (location.pathname === "/" && !location.state?.searchQuery) {
      setSearchQuery("");
      setFilters({});
    }
  }, [location.pathname, location.state]);

  useEffect(() => {
    if (location.state?.searchQuery) {
      setSearchQuery(location.state.searchQuery);
      // Clear location state to prevent re-triggering on navigation
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  useEffect(() => {
    if (searchQuery) {
      handleSearch(searchQuery);
    } else if (Object.keys(filters).length > 0) {
      applyFilters();
    } else {
      // Only reset to 12 movies when clearing search/filters, not when movies array grows
      // fetchMovies already handles setting filteredMovies correctly for initial load and Load More
      if (movies.length > 0 && filteredMovies.length === 0) {
        // Only set initial 12 if filteredMovies is empty (initial state)
        setFilteredMovies(movies.slice(0, 12));
      }
    }
  }, [searchQuery, filters]);

  const fetchMovies = async (page = 1) => {
    setLoading(true);
    try {
      const data = await movieService.getPopularMovies(page);
      if (page === 1) {
        const allMovies = data.results || [];
        setMovies(allMovies);
        // Always display exactly 12 movies initially
        setFilteredMovies(allMovies.slice(0, 12));
      } else {
        const newMovies = data.results || [];
        setMovies((prev) => [...prev, ...newMovies]);
        // Append new movies to filtered movies for Load More functionality
        setFilteredMovies((prev) => [...prev, ...newMovies]);
      }
      setTotalPages(data.total_pages || 1);
      setCurrentPage(data.page || 1);
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    if (!query.trim()) {
      // Reset to 12 popular movies when search is cleared
      setFilteredMovies(movies.slice(0, 12));
      return;
    }

    setLoading(true);
    try {
      const data = await movieService.searchMovies(query);
      setFilteredMovies(data.results || []);
    } catch (error) {
      console.error("Error searching movies:", error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = async () => {
    if (Object.keys(filters).length === 0) {
      // Always show 12 movies when no filters are applied
      setFilteredMovies(movies.slice(0, 12));
      return;
    }

    setLoading(true);
    try {
      const filterParams = {};

      if (filters.genres && filters.genres.length > 0) {
        filterParams.with_genres = filters.genres.join(",");
      }
      if (filters.certification) {
        filterParams.certification_country = "US";
        filterParams.certification = filters.certification;
      }
      if (filters.language) {
        filterParams.with_original_language = filters.language;
      }
      if (filters.yearFrom) {
        filterParams["primary_release_date.gte"] = `${filters.yearFrom}-01-01`;
      }
      if (filters.yearTo) {
        filterParams["primary_release_date.lte"] = `${filters.yearTo}-12-31`;
      }
      if (filters.rating) {
        filterParams["vote_average.gte"] = filters.rating;
      }
      if (filters.popularity) {
        filterParams["vote_count.gte"] = filters.popularity;
      }

      // Handle streaming platform filtering
      if (filters.platforms && filters.platforms.length > 0) {
        // Map platform names to provider IDs
        const providerIds = filters.platforms
          .map((platform) => PLATFORM_IDS[platform])
          .filter((id) => id !== undefined);

        if (providerIds.length > 0) {
          // Use with_watch_providers parameter - comma-separated for OR logic
          // TMDB returns movies available on ANY of the selected platforms
          filterParams.with_watch_providers = providerIds.join(",");
          filterParams.watch_region = "US";
        }
      }

      const data = await movieService.discoverMovies(filterParams);
      let filtered = data.results || [];

      // Client-side filtering for keywords (not available in TMDB API directly)
      if (filters.keywords) {
        const keywordLower = filters.keywords.toLowerCase();
        filtered = filtered.filter(
          (movie) =>
            movie.title?.toLowerCase().includes(keywordLower) ||
            movie.overview?.toLowerCase().includes(keywordLower)
        );
      }

      setFilteredMovies(filtered);
    } catch (error) {
      console.error("Error applying filters:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = async () => {
    if (
      currentPage < totalPages &&
      !searchQuery &&
      Object.keys(filters).length === 0 &&
      !loading
    ) {
      await fetchMovies(currentPage + 1);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({});
    setSearchQuery("");
    // Reset to the first 12 movies from the current movies array
    if (movies.length > 0) {
      setFilteredMovies(movies.slice(0, 12));
    }
  };

  return (
    <div className="flex flex-col md:flex-row">
      <Sidebar
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
      />

      <main className="flex-1 p-8" role="main">
        <h1 className="text-3xl font-bold mb-8 text-charcoal-brew">
          {searchQuery
            ? `Search Results for "${searchQuery}"`
            : Object.keys(filters).length > 0
            ? "Filtered Movies"
            : "Popular Movies"}
        </h1>

        {loading && filteredMovies.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600" role="status" aria-live="polite">
              Loading movies...
            </p>
          </div>
        ) : filteredMovies.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No movies found.</p>
          </div>
        ) : (
          <>
            <section aria-label="Movie listings">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredMovies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onClick={() => setSelectedMovieId(movie.id)}
                  />
                ))}
              </div>
            </section>

            {!searchQuery &&
              Object.keys(filters).length === 0 &&
              currentPage < totalPages && (
                <div className="text-center mt-8">
                  <button
                    onClick={handleLoadMore}
                    disabled={loading}
                    className="bg-matcha-cream text-charcoal-brew py-3 px-6 rounded-lg font-semibold hover:bg-opacity-90 transition focus:outline-none focus:ring-2 focus:ring-matcha-cream disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Load more movies"
                  >
                    {loading ? "Loading..." : "Load More"}
                  </button>
                </div>
              )}
          </>
        )}
      </main>

      {selectedMovieId && (
        <MovieModal
          movieId={selectedMovieId}
          onClose={() => setSelectedMovieId(null)}
        />
      )}
    </div>
  );
}

export default Home;
