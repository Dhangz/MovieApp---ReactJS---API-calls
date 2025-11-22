import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { MdDownloadForOffline } from "react-icons/md";
import LoadingSpinner from "../LoadingSpinner.jsx";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { useMovie } from "../../contexts/MovieProvider.jsx";
import { getMovieById, getSimilarMovieById } from "../../services/api.js";
export default function MovieDetails() {
  const { movieId } = useParams();
  const [movieData, setMovieData] = useState({});
  const [similarMovieData, setSimilarMovieData] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const { isFavorite, removeFromFavorites, addToFavorites } = useMovie();
  const favorited = isFavorite(Number(movieId));

  useEffect(() => {
    getMovieDetails();
    getSimilarMovieDetails();
  }, [movieId]);


   const getSimilarMovieDetails = async () => {
      try {
        const loadMovieDetails = await getSimilarMovieById(movieId);
        console.log("Similar Movies: ", loadMovieDetails.results)
        setSimilarMovieData(loadMovieDetails.results);
        setIsLoading(false);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false)
      }
    };

    const getMovieDetails = async () => {
      try {
        setIsLoading(true)
        const loadMovieDetails = await getMovieById(movieId);
        // console.log(loadMovieDetails.results)
        setMovieData(loadMovieDetails.results);
        setIsLoading(false);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false)
      }
    };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    e.preventDefault();

    if (favorited) {
      removeFromFavorites(Number(movieId));
    } else {
      addToFavorites(movieData);
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Full-Page Backdrop */}
      <div
        className="absolute inset-0 opacity-90 blur-sm bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${movieData.backdrop_path})`,
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gray-900/70" />

      {/* Foreground Content */}
      <div className="relative z-10 py-12 min-h-screen flex items-start">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Poster Section */}
            <div className="md:w-1/3 w-full">
              <div className="rounded-lg overflow-hidden shadow-2xl mb-4">
                <img
                  className="w-full md:h-[460px] object-cover"
                  src={`https://image.tmdb.org/t/p/w500${movieData.poster_path}`}
                  alt={movieData.original_title}
                />
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  className="py-2 w-full px-4 max-w-lg flex justify-center items-center bg-blue-900 hover:bg-blue-800 text-white font-semibold shadow-md rounded-lg transition"
                >
                  <MdDownloadForOffline className="w-6 h-6 mr-2" />
                  Download
                </button>

                <button
                  onClick={handleFavoriteClick}
                  type="button"
                  className="py-2 px-2 max-w-md flex justify-center items-center bg-blue-900 hover:bg-blue-800 text-white font-semibold shadow-md rounded-lg transition"
                >
                  {favorited ? (
                    <AiFillHeart className="text-red-500  cursor-pointer w-6 h-6" />
                  ) : (
                    <AiOutlineHeart className="cursor-pointer w-6 h-6" />
                  )}
                </button>
              </div>
            </div>

            {/* Movie Details */}
            <div className="md:w-2/3">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
                {movieData.original_title}
              </h2>

              <p className="text-gray-300 text-lg mb-4">
                {movieData.release_date?.split("-")[0]}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {movieData.genres?.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-3 py-1 bg-white/10 backdrop-blur-sm text-white rounded-full text-sm border border-white/20"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 mb-4">
                <FaHeart className="w-6 h-6 text-red-500" />
                <span className="font-bold text-white text-lg">
                  {movieData.vote_count?.toLocaleString()} votes
                </span>
              </div>

              <div className="flex items-center gap-3 mb-6">
                <FaStar className="w-6 h-6 text-yellow-400" />
                <span className="font-bold text-white text-lg">
                  {movieData.vote_average?.toFixed(1)} / 10
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-bold text-white text-xl mb-3">Overview </h3>
                <p className="text-gray-300 text-base leading-relaxed">
                  {movieData.overview}
                </p>
              </div>
            </div>
            {
              similarMovieData.length >= 1 && (
                 <div className="p-6 sm:p-6 sm:w-6/12 lg:w-4/12 ">
              <div className="text-sm sm:text-sm  uppercase text-gray-200 font-bold mb-3 sm:mb-5">
                Similar Movies
              </div>
              <ul className="grid grid-cols-3 sm:grid-cols-2 gap-5">
                {
                   similarMovieData.filter(movie => {
                    const year = parseInt(movie.release_date?.slice(0, 4));
                    return year >= 2010 && year <= 2025;
                  }).slice(0, 4).map((similarMovie) => {
                      return <li key={similarMovie.id}>
                        <Link to={`/movie/${similarMovie.id}`}>
                          <img
                          className="hover:opacity-75 object-cover rounded-lg w-full h-32 sm:h-38 border-3 border-gray-400 hover:border-blue-700"
                          src={
                            similarMovie.backdrop_path ? `https://image.tmdb.org/t/p/w500${similarMovie.backdrop_path}` : "/no-image.png"}
                        />
                        </Link>
                        
                      </li>;
                  })
                }
              </ul>
            </div>
              )
            }
           
          </div>
        </div>
      </div>
    </div>
  );
}
