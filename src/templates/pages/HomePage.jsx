import { useState, useEffect } from "react";
import MovieCard from "../MovieCard";
import LoadingSpinner from "../LoadingSpinner";
import ReactPaginate from 'react-paginate';
import Hero from '../Hero';
import { getPopularMovies } from "../../services/api";

export default function HomePage() {

  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [activeFilters, setActiveFilters] = useState(null);


  useEffect(() => {
 
       if(!activeFilters) {
      const loadPopularMovies = async () => {
          try {
            const { results, totalPages } = await getPopularMovies(currentPage);
            console.log(results)
            setMovies(results);
            setTotalPages(totalPages)
            setIsLoading(false)
          } catch (err) {
            console.log(err);
            setError("Failed to load movies...");
          } 
        };
        loadPopularMovies();
        
    }
    
  }, [currentPage, activeFilters]);

  const handlePageClick = (event) => {
    setCurrentPage(event.selected + 1); 
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };


  return (
    <>
      { isLoading && <LoadingSpinner />}    
      {error && <Error error={error} />}
      <Hero
        setTotalPages={setTotalPages}
        setMovies={setMovies}
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        setCurrentPage={setCurrentPage}
        currentPage={currentPage}
        setActiveFilters={setActiveFilters}
      />
      <div className="px-6 py-12 max-w-7xl mx-auto bg-gray-900">
        <div className="mt-5 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-center gap-4">
          <h2 className="text-2xl dark:text-white lg:text-4xl my-6 font-semibold leading-7 lg:leading-9 ">
            {totalPages} Movies <em className="text-gray-400 text-2xl">(by latest) </em>
          </h2>
  
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {movies.map((movie) => {
            return <MovieCard key={movie.id} movie={movie} />;
          })}
        </div>

        {
          totalPages > 0 && <ReactPaginate
          breakLabel="..."
          nextLabel="Next >"
          onPageChange={handlePageClick}
          pageRangeDisplayed={3}
          marginPagesDisplayed={2}
          pageCount={totalPages}
          previousLabel="< Prev"
          forcePage={currentPage - 1}
          renderOnZeroPageCount={null}
          containerClassName="flex justify-center items-center gap-2 mt-8 flex-wrap"
          pageClassName="min-w-[30px]"
          pageLinkClassName="block px-3 py-2 border border-blue-900 rounded text-gray-400 hover:bg-blue-800 hover:text-white transition"
          previousLinkClassName="px-4 py-2 border border-blue-900 rounded text-gray-400 hover:bg-blue-800 hover:text-white transition"
          nextLinkClassName="px-4 py-2 border border-blue-900 rounded text-gray-400 hover:bg-blue-800 hover:text-white transition"
          activeLinkClassName="bg-blue-900 text-white border-blue-800"
          disabledLinkClassName="opacity-50  cursor-not-allowed pointer-events-none"
          breakClassName="px-3 py-2"
        />
        }

      </div>
    </>
  );


  
}