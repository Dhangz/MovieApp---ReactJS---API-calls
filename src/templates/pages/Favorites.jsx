import MovieCard from "../../templates/MovieCard";
import { useMovieContext } from "../../contexts/MovieProvider";

function Favorites() {
  const { favorites } = useMovieContext(localStorage.getItem("favorites"));

  return (
    <div className="px-6 py-12 max-w-7xl mx-auto">
      
          <h2 className="text-2xl font-bold mb-6 border-l-4 text-blue-900 border-blue-900 pl-3">
            Favorite Movies
          </h2>
          {
            favorites.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {
                  favorites.map((movie) => {
                    return <MovieCard key={movie.id} movie={movie} />
                  })
                }
              </div>
            ) : (
                <div className="bg-none h-75vh flex items-center justify-center">
          <div className=" p-8 rounded-lg shadow-lg max-w-md w-full">
            <h1 className="text-4xl font-bold text-blue-900 mb-8">
              No Favorite Movies Yet
            </h1>
            <p className="text-blue-400 mb-6">
              Start adding movies to your favorites and they will appear here!
            </p>
            {/* <a
              href={'/'}
              className="inline-block py-3 px-6 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold"
            >
              Go back to homepage
            </a> */}
          </div>
        </div>
            )
          }

    </ div>
  )

}

export default Favorites
