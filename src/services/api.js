export const API_KEY = '2ea84aa151d747c9e08a944f47a633ad';

export const BASE_URL = 'https://api.themoviedb.org/3';

export const getPopularMovies = async (page = 1) => {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`);
  const data = await response.json();
  return {
    results: data.results,
    totalPages: data.total_pages
  };
};



export const getMovieById = async (movieId) => {
  const response = await fetch(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=en-US`);
  const data = await response.json();
  return {
    results: data.results
  }
}


export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}`
  );
  const data = await response.json();
  return data.results;
};

export const getGenres = async () => {
  const response = await fetch(
    `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`
  );
  const data = await response.json();
  return data.genres;
};



// export const getMoviesByGenre = async (genreId, page = 1) => {
//   const response = await fetch(
//     `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&page=${page}`
//   );
//   const data = await response.json();
//   return {
//     results: data.results,
//     totalPages: data.total_pages,
//   };
// };


export const getKeywordIds = async (query) => {
  if (!query) return null;

  const response = await fetch(
    `${BASE_URL}/search/keyword?api_key=${API_KEY}&query=${query}`
  );

  const data = await response.json();

  if (!data.results || data.results.length === 0) return null;

  return data.results.map((k) => k.id).join(",");
};

export const filterMovies = async ({ query, genre, year, minRating, page = 1 }) => {
  // SEARCH ONLY (no filters)
  if (query && !genre && !year && !minRating) {
    const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}`;
    const res = await fetch(url);
    return res.json();
  }

  // DISCOVER WITH FILTERS
  const params = new URLSearchParams({
    api_key: API_KEY,
    page
  });

  if (query) params.append("query", query);
  if (genre) params.append("with_genres", genre);
  if (year) params.append("primary_release_year", year);
  if (minRating) params.append("vote_average.gte", minRating);

  const url = `${BASE_URL}/discover/movie?${params.toString()}`;
  const res = await fetch(url);
  return res.json();
};



