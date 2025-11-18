// src/templates/MovieCard.jsx
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { useMovieContext } from "../contexts/MovieProvider";

import { Link, useNavigate } from "react-router-dom";

function MovieCard({ movie }) {
  const { addToFavorites, removeFromFavorites, isFavorite } = useMovieContext();
  
  const navigate = useNavigate();

  const favorited = isFavorite(movie.id);
  const year = movie?.release_date?.slice(0, 4) || movie?.first_air_date?.slice(0, 4) || '';

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    e.preventDefault();

    if (favorited) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites(movie);
    }
  };

  const handleViewDetails = (e) => {
    e.stopPropagation();
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div className="relative group bg-[#1c1c1c] rounded overflow-hidden shadow hover:shadow-lg transition">
      <Link to={`/movie/${movie.id}`}>
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="w-full h-52 object-fit group-hover:scale-105 transition-transform duration-300"
        />
      </Link>

      {/* Overlay with Button */}
      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
        <button
          onClick={handleViewDetails}
          className="bg-blue-800 px-6 py-3 rounded-lg text-sm hover:bg-blue-900 text-white font-bold transition-all transform cursor-pointer shadow-xl"
        >
          View Details
        </button>
      </div>

  
      <div className="p-2">
        <h3 className="text-sm font-semibold truncate text-white">{movie.title}</h3>
        <p className="text-xs text-gray-400">{year}</p>
      </div>

      <button
        // className="absolute top-2 right-2 text-2xl px-2 py-1 rounded-full   text-white z-20  transition-transform"
        className="absolute top-2 right-2 text-2sm px-1 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white z-20 hover:scale-110 transition-transform"
        onClick={handleFavoriteClick}
      >
        {favorited ? (
          <AiFillHeart className="text-red-500 cursor-pointer" />
        ) : (
          <AiOutlineHeart className="text-white cursor-pointer" />
        )}
      </button>
    </div>
  );
}

export default MovieCard;