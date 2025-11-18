export const API_KEY = '2ea84aa151d747c9e08a944f47a633ad';


export const BASE_URL = 'https://api.themoviedb.org/3';

// export const getPopularMovies = async () => {
//   const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`);
//   const data = await response.json();
//   return data.results;
// };

// export const searchMovies = async (query) => {
//   const response = await fetch(
//     `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
//       query
//     )}`
//   );
//   const data = await response.json();
//   return data.results;
// };