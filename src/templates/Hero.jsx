import { useState, useEffect } from "react";
import { getGenres, filterMovies } from "../services/api";
import LoadingSpinner from "./LoadingSpinner";
import Error from './Error'
export default function Hero({
  setTotalPages,
  setMovies,
  setIsLoading,
  currentPage,
  setCurrentPage,
  isLoading,
}) {
  const [movieGenres, setMovieGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [minRating, setMinRating] = useState("");
  const [error, setError] = useState();
  const [query, setQuery] = useState("");

  //  useEffect(() => {
  //   if (!selectedGenre) return;

  //   const loadByGenre = async () => {
  //     setIsLoading(true);
  //     try {
  //       const { results, totalPages } = await getMoviesByGenre(selectedGenre, currentPage
  //       );
  //       console.log(results)
  //       setMovies(results);
  //       setTotalPages(totalPages);
  //     } catch (error) {
  //       console.log(error);
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   };

  //   loadByGenre();
  // }, [ currentPage]);

  const loadFilteredMovies = async () => {

    try {
        setIsLoading(true)
        const data = await filterMovies({
        genre: selectedGenre,
        year: selectedYear,
       minRating: minRating ? Number(minRating) : undefined,
        query,
        page: currentPage,
      });

      if(!data || !data.results){
        setError('No Movies Found.')
        setMovies([])
      }

      setMovies(data.results || []);
      setTotalPages(data.total_pages || 1);
      setError(null);
    } catch (error) {
      console.error("Failed to fetch movies:", err);
      setError("Something went wrong while loading movies.");
    } finally {
      setIsLoading(false)
    }
  };

  // Load all movie genres from the API
  useEffect(() => {
    const loadMovieGenres = async () => {
      try {
        const genres = await getGenres();
        // console.log(genres)
        setMovieGenres(genres);
      } catch (error) {
        console.log(error);
      }
    };

    loadMovieGenres();
  }, []);

  const onSubmitSearch = (e) => {
    e.preventDefault();
    loadFilteredMovies();
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }


  if (error) {
    return <Error />
  }

  return (
    <>
      <div className="relative max-w-7xl mx-auto">
        {/* <!-- Banner Section --> */}
        <div  style={{
          backgroundImage: `url(https://i.pinimg.com/1200x/30/35/16/303516b3d848265807856338aabd9572.jpg)`,
        }}  className="bg-auto bg-no-repeat bg-center max-w-7xl  h-54 flex flex-col items-center justify-center text-white px-4 opacity-50">
          <h1 className="text-center text-3xl font-extrabold mb-2 font-serif rounded-3xl">
            Search Movies according to your needs
          </h1>
          <p className="text-lg text-center">
            Discover the best moviees and make your dream become reality.
          </p>
        </div>

        {/* <!-- Search Bar Section --> */}
        <div className="px-4">
          {/* <!-- Adjust position for small devices --> */}
          <div className="relative w-full sm:absolute sm:-bottom-10 sm:left-0">
            <div className="bg-gray-300 border border-gray-400 shadow-7xl rounded-lg mx-auto max-w-full sm:max-w-4xl p-4">

              {error && ( <Error error={error}/> )}
              
              <form id="searchmovie" onSubmit={onSubmitSearch}>
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-2 flex-wrap">
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value)
                      setCurrentPage(1)
                    }}
                    placeholder="Search Movies"
                    className="flex-grow p-2 border border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
                  />
                  <select
                    value={selectedGenre}
                    onChange={(e) => {
                      setSelectedGenre(e.target.value)
                       setCurrentPage(1)
                    }}
                    className="p-2 border  border-gray-400  rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
                  >
                    <option value="">Select Genre</option>
                    {movieGenres.map((genre) => (
                      <option key={genre.id} value={genre.id}>
                        {genre.name}
                      </option>
                    ))}
                  </select>

                  {/* Year */}
                  <input
                    type="number"
                    placeholder="Year"
                    value={selectedYear}
                    onChange={(e) => {
                      setSelectedYear(e.target.value);
                       setCurrentPage(1);
                    }}
                    className="p-2 border border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
                  />

                  {/* Ratings */}
                  <input
                    type="number"
                    placeholder="Min Rating"
                    value={minRating}
                    min="0"
                    max="10"
                    onChange={(e) => {
                      setMinRating(e.target.value);
                       setCurrentPage(1)
                    }}
                    className="p-2 border border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
                  />

                  <button
                    type="submit"
                    className="bg-blue-800 text-white p-2 justify-center rounded-md hover:bg-red-700 w-full sm:w-auto flex-shrink-0 mt-2 sm:mt-0"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="size-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607z"
                      />
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
