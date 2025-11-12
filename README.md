# Movie Database (MDB) Web Application

A responsive movie database web application built with React, Tailwind CSS, and JavaScript, integrating The Movie Database (TMDB) API.

## Features

- **Modern UI**: Clean, responsive design with Helvetica font, Matcha Cream (#9BB29E) and Charcoal Brew (#484149) color scheme
- **Movie Discovery**: Browse popular movies with poster, title, and release date
- **Advanced Filtering**: Filter movies by genres, certification, language, keywords, release year, ratings, popularity, and streaming platforms
- **Search Functionality**: Real-time movie search without page reload
- **Movie Details**: Click on any movie card to view detailed information, trailers, and reviews
- **Load More**: Infinite scroll-like functionality to load additional movies
- **Movies & People Forms**: Add or search for movies and people in the database
- **Newsletter Subscription**: Subscribe with email validation

## Setup Instructions

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Get TMDB API Key**

   - Visit [https://www.themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)
   - Sign up for a free account
   - Generate an API key

3. **Configure API Key**

   - Open `src/services/api.js`
   - Replace `YOUR_TMDB_API_KEY` with your actual API key

4. **Run the Development Server**

   ```bash
   npm run dev
   ```

5. **Build for Production**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Header with navigation
│   ├── Footer.jsx          # Footer with links
│   ├── Sidebar.jsx         # Filter sidebar
│   ├── MovieCard.jsx       # Movie card component
│   └── MovieModal.jsx      # Movie detail modal
├── pages/
│   ├── Home.jsx           # Main page with movie grid
│   ├── MoviesForm.jsx     # Movies add/search form
│   ├── PeopleForm.jsx     # People add/search form
│   └── Subscribe.jsx      # Newsletter subscription
├── services/
│   └── api.js             # TMDB API service
├── App.jsx                # Main app component
├── main.jsx              # Entry point
└── index.css             # Global styles
```

## Technologies Used

- **React 18**: UI library
- **React Router**: Navigation
- **Tailwind CSS**: Styling
- **Vite**: Build tool
- **Axios**: HTTP client
- **TMDB API**: Movie data source

## Color Scheme

- **Matcha Cream**: #9BB29E (Header/Footer background)
- **Charcoal Brew**: #484149 (Text color)
- **White**: Main background
- **Black**: Primary text

## Notes

- The application uses the TMDB API for movie data
- Some features like adding movies/people are demo implementations
- Streaming platform filtering is client-side as TMDB doesn't provide this directly
- Make sure to add your TMDB API key before running the application
