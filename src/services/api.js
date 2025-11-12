import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY; // Fixed: now reads from .env
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

export const movieService = {
  getPopularMovies: async (page = 1) => {
    try {
      const response = await api.get("/movie/popular", {
        params: { page },
      });
      return response.data;
    } catch (error) {
      console.error("Error fetching popular movies:", error);
      // Return mock data if API fails
      return {
        results: [],
        total_pages: 1,
        page: 1,
      };
    }
  },

  searchMovies: async (query, page = 1) => {
    try {
      const response = await api.get("/search/movie", {
        params: { query, page },
      });
      return response.data;
    } catch (error) {
      console.error("Error searching movies:", error);
      return {
        results: [],
        total_pages: 1,
        page: 1,
      };
    }
  },

  getMovieDetails: async (movieId) => {
    try {
      const response = await api.get(`/movie/${movieId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching movie details:", error);
      return null;
    }
  },

  getMovieVideos: async (movieId) => {
    try {
      const response = await api.get(`/movie/${movieId}/videos`);
      return response.data.results || [];
    } catch (error) {
      console.error("Error fetching movie videos:", error);
      return [];
    }
  },

  getMovieReviews: async (movieId, page = 1) => {
    try {
      const response = await api.get(`/movie/${movieId}/reviews`, {
        params: { page },
      });
      return response.data;
    } catch (error) {
      console.error("Error fetching movie reviews:", error);
      return {
        results: [],
        total_pages: 1,
      };
    }
  },

  getGenres: async () => {
    try {
      const response = await api.get("/genre/movie/list");
      return response.data.genres || [];
    } catch (error) {
      console.error("Error fetching genres:", error);
      return [];
    }
  },

  discoverMovies: async (filters = {}, page = 1) => {
    try {
      const params = { page, ...filters };
      const response = await api.get("/discover/movie", { params });
      return response.data;
    } catch (error) {
      console.error("Error discovering movies:", error);
      return {
        results: [],
        total_pages: 1,
        page: 1,
      };
    }
  },

  searchPeople: async (query, page = 1) => {
    try {
      const response = await api.get("/search/person", {
        params: { query, page },
      });
      return response.data;
    } catch (error) {
      console.error("Error searching people:", error);
      return {
        results: [],
        total_pages: 1,
        page: 1,
      };
    }
  },

  getWatchProviders: async () => {
    try {
      const response = await api.get("/watch/providers/movie", {
        params: { watch_region: "US" },
      });
      return response.data.results || [];
    } catch (error) {
      console.error("Error fetching watch providers:", error);
      return [];
    }
  },
};

// Mapping of platform names to TMDB provider IDs (US region)
export const PLATFORM_IDS = {
  Netflix: 8,
  "Amazon Prime": 9,
  "Disney+": 337,
  Hulu: 15,
  "HBO Max": 384,
};

export { IMAGE_BASE_URL };
