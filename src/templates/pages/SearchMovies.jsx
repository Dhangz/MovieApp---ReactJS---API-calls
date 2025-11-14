import { useParams, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import { BASE_URL, API_KEY } from '../../services/api'
import MovieCard from "../MovieCard";
import LoadingSpinner from "../LoadingSpinner";

export default function SearchMovies() {

    let { search } = useParams();
    const [movies, setMovies] = useState([])
    const [query, setQuery] = useState(search);
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setIsLoading(true);
        try {
          fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(search)}`
          )
            .then((response) => {
              if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
              }
              return response.json();
            })
            .then((data) => {
              console.log(data.results);
                setMovies(data.results);
                setIsLoading(false);
            });
        } catch (error) {
          console.log(error);
        }
    }, [search])

    return (isLoading ? <LoadingSpinner /> :  <>
  <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
    <h2 className="text-2xl font-bold border-l-4 text-gray-400 border-gray-400 pl-3">
      Search Movies: {search}
    </h2>

    <div className="flex justify-center sm:justify-end items-center">
      
      <form  className="relative" onSubmit={(e) => {
        e.preventDefault();
        navigate(`/${query}`);
        
      } }>
        <input 
          type="text"
          className="bg-gray-700 h-10 px-5 pr-10 rounded-full text-sm text-gray-400 focus:outline-none transition-all duration-300 ease-in-out w-full sm:w-48 focus:sm:w-64"
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          
        />
        <button type="submit" className="absolute right-0 top-0 mt-3 mr-4">
          <svg className="h-4 w-4 fill-current text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M12.9 14.32a8 8 0 1 1 1.41-1.41l5.35 5.33-1.42 1.42-5.33-5.34zM8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12z" />
          </svg>
        </button>
      </form>
    </div>
  </div>

  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
    {movies.map((movie) => {
      return <MovieCard key={movie.id} movie={movie} />
    })}
  </div>
</> )
}
