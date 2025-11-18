
import { useState, useEffect, use } from "react";
import MovieCard from "../MovieCard";
import { BASE_URL, API_KEY } from '../../services/api'
import LoadingSpinner from "../LoadingSpinner";
import { useNavigate } from "react-router-dom";
import ReactPaginate from 'react-paginate';

export default function HomePage() {

  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const navigate = useNavigate();


  useEffect(() => {
    setIsLoading(true);
    try {
      fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${currentPage}`)
      .then((response) => {

        if (!response.ok){
          throw new Error(`HTTP error! status: ${response.status}`); 
        }
        return response.json()
      })
      .then((data) => {
        
        setMovies(data.results)
        setTotalPages(data.total_pages ); 
        setIsLoading(false);
      })
    } catch (error) {
      console.log(error)
    } 
    
  }, [currentPage])

  function handleSearch(e){
    e.preventDefault();
    navigate(`/${searchQuery}`);
    setSearchQuery('');
  }

  const handlePageClick = (event) => {
    setCurrentPage(event.selected + 1); 
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }


  return (
  <div className="px-6 py-12 max-w-7xl mx-auto bg-gray-900">
  <div className=" mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
    <h2 className="text-2xl font-bold border-l-4 text-blue-900 border-blue-900 pl-3">
      Trending Movies
    </h2>

    <div className="flex justify-center sm:justify-end items-center">
      
      <form onSubmit={handleSearch} className="relative">
        <input 
          type="text"
          className="bg-gray-700 h-10 px-5 pr-10 rounded-full text-sm text-blue-400 focus:outline-none transition-all duration-300 ease-in-out w-full sm:w-48 focus:sm:w-64"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="absolute right-0 top-0 mt-3 mr-4">
          <svg className="h-4 w-4 fill-current text-blue-800" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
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

   <ReactPaginate
            breakLabel="..."
            nextLabel="Next >"
            onPageChange={handlePageClick}
            pageRangeDisplayed={3}
            marginPagesDisplayed={2}
            pageCount={totalPages}
            previousLabel="< Prev"
            forcePage={currentPage - 1}
            
            containerClassName="flex justify-center items-center gap-2 mt-8 flex-wrap"
            pageClassName="min-w-[30px]"
            pageLinkClassName="block px-3 py-2 border border-blue-900 rounded text-gray-400 hover:bg-blue-800 hover:text-white transition"
            previousLinkClassName="px-4 py-2 border border-blue-900 rounded text-gray-400 hover:bg-blue-800 hover:text-white transition"
            nextLinkClassName="px-4 py-2 border border-blue-900 rounded text-gray-400 hover:bg-blue-800 hover:text-white transition"
            activeLinkClassName="bg-blue-900 text-white border-blue-800"
            disabledLinkClassName="opacity-50  cursor-not-allowed pointer-events-none"
            breakClassName="px-3 py-2"
          />
  </ div>
  );


  
}