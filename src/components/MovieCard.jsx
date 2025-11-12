import { IMAGE_BASE_URL } from "../services/api";

function MovieCard({ movie, onClick }) {
  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : "https://via.placeholder.com/300x450?text=No+Poster";

  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";

  const altText = movie.poster_path
    ? `Poster for ${movie.title}${
        releaseYear !== "N/A" ? ` (${releaseYear})` : ""
      }`
    : `No poster available for ${movie.title}`;

  return (
    <article
      onClick={onClick}
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-shadow duration-300 focus-within:ring-2 focus-within:ring-matcha-cream"
      tabIndex={0}
      role="button"
      aria-label={`View details for ${movie.title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <img
        src={posterUrl}
        alt={altText}
        className="w-full h-96 object-cover"
        loading="lazy"
        onError={(e) => {
          e.target.src = "https://via.placeholder.com/300x450?text=No+Poster";
        }}
      />
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 text-charcoal-brew line-clamp-2">
          {movie.title}
        </h3>
        <time
          dateTime={movie.release_date || undefined}
          className="text-sm text-gray-600"
        >
          {releaseYear}
        </time>
      </div>
    </article>
  );
}

export default MovieCard;
