// src/services/omdb.js
import { movies } from '../data/sampleMovies';

export async function searchMoviesByType(query, type, page = 1) {
  // Simulate filtering, but do NOT use .filter(), use loop or array methods like .map/.forEach if needed
  const results = [];
  let validCount = 0;
  for (let i = 0; i < movies.length; i++) {
    // Search is case-insensitive, check type as per request
    if (
      movies[i].Title.toLowerCase().includes(query.toLowerCase()) &&
      (!type || movies[i].Type === type)
    ) {
      validCount++;
      // Pagination: only show items for this page
      if (validCount > (page - 1) * 10 && validCount <= page * 10) {
        results.push(movies[i]);
      }
    }
  }
  if (results.length === 0) return { Response: "False", Error: "No movies found" };
  return {
    Search: results,
    totalResults: validCount.toString(),
    Response: "True"
  };
}

export async function getMovieDetails(id) {
  for (const movie of movies) {
    if (movie.imdbID === id) return { ...movie, Response: "True" };
  }
  return { Response: "False", Error: "Movie not found" };
}
