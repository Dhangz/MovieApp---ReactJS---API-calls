import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useEffect } from "react";
export default function SideMenu() {
  const [isOpen, setIsOpen] = useState(false);

  

  return (
    <>
      {/* Menu Button (for mobile) */}
      <button
        onClick={() => setIsOpen(true)}
        id="menu-btn"
        className="md:hidden text-white text-2xlmd:hidden p-2 m-2 text-white bg-green-500 rounded"
      >
        &#9776;
      </button>

      {/* Side Menu */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-[#1c1c1c] z-50 p-6 transform transition-transform duration-300 md:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          onClick={() => setIsOpen(false)}
          className="text-white text-2xl mb-6"
        >
          &times;
        </button>
        <nav className="flex flex-col space-y-4 text-md">

           <NavLink
        to="/"
        className={({ isActive }) =>
          isActive ? " hover:text-blue-800 text-blue-900 font-bold" : "text-white"
        }
      >
        Movies
      </NavLink>
      <NavLink
        to="/movies"
        className={({ isActive }) =>
          isActive ? " hover:text-blue-800 text-blue-900 font-bold" : "text-white"
        }
      >
        Favorites
      </NavLink>
       <NavLink
        to="/login"
        className={({ isActive }) =>
          isActive ? " hover:text-blue-800 text-blue-900 font-bold" : "text-white"
        }
      >
        Login
      </NavLink>
        </nav>
      </aside>

      {/* Optional overlay when menu is open */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
}
