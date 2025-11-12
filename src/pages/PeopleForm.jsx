import { useState } from "react";
import { movieService, IMAGE_BASE_URL } from "../services/api";

function PeopleForm() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      const data = await movieService.searchPeople(searchQuery.trim());
      setSearchResults(data.results || []);
    } catch (error) {
      console.error("Error searching people:", error);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-6 py-8 max-w-6xl">
      <h1 className="text-3xl font-bold mb-8 text-charcoal-brew">People</h1>

      {/* Search People Form */}
      <div className="bg-gray-50 p-8 rounded-lg shadow-sm mb-8">
        <h2 className="text-2xl font-bold mb-6 text-charcoal-brew">
          Search People
        </h2>
        <form onSubmit={handleSearch} className="space-y-4">
          <div>
            <label
              htmlFor="people-search"
              className="block text-sm font-semibold mb-2 text-charcoal-brew"
            >
              Search Query
            </label>
            <input
              id="people-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter name or role..."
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
          <p className="text-gray-600">Searching people...</p>
        </div>
      ) : searchResults.length > 0 ? (
        <div>
          <h2 className="text-2xl font-bold mb-6 text-charcoal-brew">
            Results ({searchResults.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {searchResults.map((person) => (
              <div
                key={person.id}
                className="bg-white rounded-lg shadow-md overflow-hidden p-6 hover:shadow-lg transition-shadow"
              >
                {person.profile_path ? (
                  <img
                    src={`${IMAGE_BASE_URL}${person.profile_path}`}
                    alt={person.name}
                    className="w-full h-64 object-cover rounded-lg mb-4"
                    loading="lazy"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/200x300?text=No+Photo";
                    }}
                  />
                ) : (
                  <div className="w-full h-64 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-gray-400">No Photo</span>
                  </div>
                )}
                <h3 className="font-bold text-lg mb-2 text-charcoal-brew">
                  {person.name}
                </h3>
                {person.known_for_department && (
                  <p className="text-sm text-gray-600 mb-2">
                    {person.known_for_department}
                  </p>
                )}
                {person.known_for && person.known_for.length > 0 && (
                  <div className="text-sm text-gray-500">
                    <p className="font-semibold mb-1">Known for:</p>
                    <ul className="list-disc list-inside">
                      {person.known_for.slice(0, 3).map((item, idx) => (
                        <li key={idx}>
                          {item.title || item.name || "Unknown"}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : searchQuery ? (
        <div className="text-center py-12">
          <p className="text-gray-600">No people found for "{searchQuery}"</p>
        </div>
      ) : null}
    </div>
  );
}

export default PeopleForm;
