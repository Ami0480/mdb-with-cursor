import { useState, useEffect } from "react";
import { movieService, IMAGE_BASE_URL } from "../services/api";

function MovieModal({ movieId, onClose }) {
  const [movie, setMovie] = useState(null);
  const [videos, setVideos] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      setLoading(true);
      const [movieData, videosData, reviewsData] = await Promise.all([
        movieService.getMovieDetails(movieId),
        movieService.getMovieVideos(movieId),
        movieService.getMovieReviews(movieId),
      ]);
      setMovie(movieData);
      setVideos(videosData);
      setReviews(reviewsData.results || []);
      setLoading(false);
    };

    if (movieId) {
      fetchMovieDetails();
    }
  }, [movieId]);

  if (loading || !movie) {
    return (
      <div
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        role="dialog"
        aria-modal="true"
        aria-label="Loading movie details"
      >
        <div className="bg-white rounded-lg p-8">
          <p role="status" aria-live="polite">
            Loading...
          </p>
        </div>
      </div>
    );
  }

  const trailer = videos.find(
    (v) => v.type === "Trailer" && v.site === "YouTube"
  );
  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : "https://via.placeholder.com/300x450?text=No+Poster";

  const altText = movie.poster_path
    ? `Poster for ${movie.title}${
        movie.release_date
          ? ` (${new Date(movie.release_date).getFullYear()})`
          : ""
      }`
    : `No poster available for ${movie.title}`;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="movie-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-charcoal-brew text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-opacity-90 z-10 focus:outline-none focus:ring-2 focus:ring-matcha-cream"
            aria-label="Close movie details"
          >
            ×
          </button>

          <div className="grid md:grid-cols-2 gap-6 p-6">
            <div>
              <img
                src={posterUrl}
                alt={altText}
                className="w-full rounded-lg"
                loading="lazy"
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/300x450?text=No+Poster";
                }}
              />
            </div>

            <div>
              <h2
                id="movie-title"
                className="text-3xl font-bold mb-4 text-charcoal-brew"
              >
                {movie.title}
              </h2>
              <p className="text-gray-600 mb-4">{movie.overview}</p>

              <dl className="space-y-2 mb-4">
                <div>
                  <dt className="font-semibold inline">Release Date:</dt>
                  <dd className="inline ml-2">
                    <time dateTime={movie.release_date || undefined}>
                      {movie.release_date || "N/A"}
                    </time>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold inline">Rating:</dt>
                  <dd className="inline ml-2">
                    {movie.vote_average?.toFixed(1)}/10
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold inline">Runtime:</dt>
                  <dd className="inline ml-2">{movie.runtime} minutes</dd>
                </div>
                <div>
                  <dt className="font-semibold inline">Genres:</dt>
                  <dd className="inline ml-2">
                    {movie.genres?.map((g) => g.name).join(", ") || "N/A"}
                  </dd>
                </div>
              </dl>

              {trailer && (
                <div className="mb-6">
                  <h3 className="font-bold text-lg mb-2 text-charcoal-brew">
                    Trailer
                  </h3>
                  <div className="aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${trailer.key}`}
                      title={`${movie.title} Trailer`}
                      className="w-full h-full rounded"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                </div>
              )}

              <div>
                <h3 className="font-bold text-lg mb-2 text-charcoal-brew">
                  Reviews
                </h3>
                <div className="space-y-4 max-h-64 overflow-y-auto">
                  {reviews.length > 0 ? (
                    reviews.map((review) => (
                      <article
                        key={review.id}
                        className="border-l-4 border-matcha-cream pl-4"
                      >
                        <p className="font-semibold">{review.author}</p>
                        <p className="text-sm text-gray-600">
                          {review.content}
                        </p>
                      </article>
                    ))
                  ) : (
                    <p className="text-gray-500">No reviews available.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieModal;
