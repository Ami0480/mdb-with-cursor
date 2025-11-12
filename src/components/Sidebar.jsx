import { useState, useEffect } from "react";
import { movieService } from "../services/api";

function Sidebar({ filters, onFilterChange, onClearFilters }) {
  const [genres, setGenres] = useState([]);
  const [certifications] = useState(["G", "PG", "PG-13", "R", "NC-17"]);
  const [languages] = useState([
    "en",
    "es",
    "fr",
    "de",
    "it",
    "ja",
    "ko",
    "zh",
  ]);
  const [streamingPlatforms] = useState([
    "Netflix",
    "Amazon Prime",
    "Disney+",
    "Hulu",
    "HBO Max",
  ]);

  useEffect(() => {
    const fetchGenres = async () => {
      const genreList = await movieService.getGenres();
      setGenres(genreList);
    };
    fetchGenres();
  }, []);

  const handleFilterChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const handleMultiSelect = (key, value) => {
    const currentValues = filters[key] || [];
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value];
    handleFilterChange(key, newValues);
  };

  return (
    <aside className="w-full md:w-72 bg-gray-50 p-6 md:sticky md:top-0 md:h-screen md:overflow-y-auto">
      <h2 className="text-xl font-bold mb-6 text-charcoal-brew">Filters</h2>

      {/* Genres */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2 text-charcoal-brew">
          Genres
        </label>
        <div className="space-y-2 max-h-32 overflow-y-auto">
          {genres.map((genre) => (
            <label key={genre.id} className="flex items-center">
              <input
                type="checkbox"
                checked={(filters.genres || []).includes(genre.id)}
                onChange={() => handleMultiSelect("genres", genre.id)}
                className="mr-2"
              />
              <span className="text-sm">{genre.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Certification */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2 text-charcoal-brew">
          Certification
        </label>
        <select
          value={filters.certification || ""}
          onChange={(e) => handleFilterChange("certification", e.target.value)}
          className="w-full p-2 border border-gray-300 rounded"
        >
          <option value="">All</option>
          {certifications.map((cert) => (
            <option key={cert} value={cert}>
              {cert}
            </option>
          ))}
        </select>
      </div>

      {/* Language */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2 text-charcoal-brew">
          Language
        </label>
        <select
          value={filters.language || ""}
          onChange={(e) => handleFilterChange("language", e.target.value)}
          className="w-full p-2 border border-gray-300 rounded"
        >
          <option value="">All</option>
          {languages.map((lang) => (
            <option key={lang} value={lang}>
              {lang.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      {/* Keywords */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2 text-charcoal-brew">
          Keywords
        </label>
        <input
          type="text"
          value={filters.keywords || ""}
          onChange={(e) => handleFilterChange("keywords", e.target.value)}
          placeholder="Enter keywords"
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      {/* Release Year */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2 text-charcoal-brew">
          Release Year
        </label>
        <div className="flex gap-2">
          <input
            type="number"
            value={filters.yearFrom || ""}
            onChange={(e) => handleFilterChange("yearFrom", e.target.value)}
            placeholder="From"
            className="w-full p-2 border border-gray-300 rounded"
          />
          <input
            type="number"
            value={filters.yearTo || ""}
            onChange={(e) => handleFilterChange("yearTo", e.target.value)}
            placeholder="To"
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>
      </div>

      {/* Ratings */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2 text-charcoal-brew">
          Min Rating
        </label>
        <input
          type="number"
          min="0"
          max="10"
          step="0.1"
          value={filters.rating || ""}
          onChange={(e) => handleFilterChange("rating", e.target.value)}
          placeholder="0-10"
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      {/* Popularity */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2 text-charcoal-brew">
          Min Popularity
        </label>
        <input
          type="number"
          min="0"
          value={filters.popularity || ""}
          onChange={(e) => handleFilterChange("popularity", e.target.value)}
          placeholder="0+"
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>

      {/* Streaming Platforms */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2 text-charcoal-brew">
          Streaming Platforms
        </label>
        <div className="space-y-2 max-h-24 overflow-y-auto">
          {streamingPlatforms.map((platform) => (
            <label key={platform} className="flex items-center">
              <input
                type="checkbox"
                checked={(filters.platforms || []).includes(platform)}
                onChange={() => handleMultiSelect("platforms", platform)}
                className="mr-2"
              />
              <span className="text-sm">{platform}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={onClearFilters}
        className="w-full bg-charcoal-brew text-white py-2 px-4 rounded hover:bg-opacity-90 transition"
      >
        Clear Filters
      </button>
    </aside>
  );
}

export default Sidebar;
