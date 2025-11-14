
export default function SideMenu() {
  return (
    <>
      <aside
        id="side-menu"
        className="fixed top-0 left-0 h-full w-64 bg-[#1c1c1c] z-50 p-6 transform -translate-x-full transition-transform duration-300 md:hidden"
      >
        <button id="close-btn" className="text-white text-2xl mb-6">
          &times;
        </button>
        <nav className="space-y-4 text-md">
          <a href="#" className="block text-white hover:text-green-500">
            Home
          </a>
          <a href="#" className="block text-white hover:text-green-500">
            Trending
          </a>
          <a href="#" className="block text-white hover:text-green-500">
            Genres
          </a>
          <a href="#" className="block text-white hover:text-green-500">
            Movies
          </a>
          <a href="#" className="block text-white hover:text-green-500">
            Login
          </a>
        </nav>
      </aside>
      
    </>
  );
}
