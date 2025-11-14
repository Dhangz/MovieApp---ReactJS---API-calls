import { BASE_URL, API_KEY } from '../../services/api.js';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { FaStar } from "react-icons/fa";

import { FaHeart } from "react-icons/fa";
import { MdFavoriteBorder } from "react-icons/md";
import { MdDownloadForOffline } from "react-icons/md";


export default function MovieDetails() {

    const { movieId } = useParams();
    const [movieData, setMovieData] = useState({});


    useEffect(() => {

        console.log(movieId)
        try {
            fetch(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=en-US`)
            .then((response) => {
               if (!response.ok){
                   throw new Error('Network response was not ok');
               }
                return response.json();
            }).then((data) => {
                console.log(data)
                setMovieData(data);
            })
            
        } catch (error) {
         console.log(error)   
        }
    }, [movieId])

    


  return (
    <div className="relative min-h-screen">
      <div
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${movieData.backdrop_path})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="absolute inset-0"
      />
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 py-8 ">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-1/3 ">
              <div className="rounded-lg overflow-hidden shadow-2xl mb-4 ">
                <img
                  className="w-full h-[460px] object-cover"
                  src={`https://image.tmdb.org/t/p/w500${movieData.poster_path}`}
                  alt={movieData.original_title}
                />
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  className="py-2 w-full px-4 max-w-lg flex justify-center items-center bg-blue-900 hover:bg-blue-800 focus:ring-blue-800 focus:ring-offset-blue-500 text-white transition ease-in duration-200 text-center text-base font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg"
                >
                  <MdDownloadForOffline className="w-6 h-6 mr-2" />
                  Download
                </button>
                <button
                  type="button"
                  className="py-2 px-2 max-w-md flex justify-center items-center bg-blue-900 hover:bg-blue-800 focus:ring-blue-800 focus:ring-offset-blue-500 text-white transition ease-in duration-200 text-center text-base font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg"
                >
                  <MdFavoriteBorder className="w-6 h-6" />
                  
                </button>
                {/* <button className="flex-1 bg-gray-900 text-white py-2 px-4 rounded-full font-bold hover:bg-gray-800 transition">
              Download
            </button>
                <button className="flex-1 bg-white/20 backdrop-blur-sm text-white py-2 px-4 rounded-full font-bold hover:bg-white/30 transition">
                  <MdFavoriteBorder/>
                </button> */}
              </div>
            </div>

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
                <h3 className="font-bold text-white text-xl mb-3">Overview</h3>
                <p className="text-gray-300 text-base leading-relaxed">
                  {movieData.overview}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
