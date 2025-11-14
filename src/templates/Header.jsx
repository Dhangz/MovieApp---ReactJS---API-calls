
import { Link } from "react-router-dom";
import UserProfile from "../Templates/UserProfile";
import { useAuth } from "../contexts/AuthProvider";


export default function Header() {

  const { isAuthenticated } = useAuth(); 

  return (
    <>
      <header className="bg-[#1c1c1c] z-40 shadow-md flex justify-between items-center px-4 py-4 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <button id="menu-btn" className="md:hidden text-white text-2xl">
            &#9776;
          </button>
          <Link to={'/'} className="text-xl font-bold text-blue-900 cursor-pointer select-none">
            Movie Search App
          </Link>
        </div>
        {
          isAuthenticated && <nav className="hidden md:flex space-x-6 text-md ">
          <Link to={'/'} className="hover:text-blue-800 text-blue-900  font-semibold">
            Home
          </Link>
          <Link to={'/favorites'} className="hover:text-blue-800 text-blue-900 font-semibold">
            Favorites
          </Link>
           {/* <Link to={''} className="hover:text-blue-800 text-blue-900 font-semibold">
            Login
          </Link> */}
          <UserProfile />
        </nav>
        }

      </header>

    </>
  );
}

