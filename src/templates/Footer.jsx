import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-700 py-8 mt-10 text-center text-sm text-gray-400 max-w-7xl mx-auto ">
      <div className="max-w-6xl mx-auto px-4">
        <p>&copy; 2025 Movie Search App. All rights reserved.</p>
        <div className="mt-2 space-x-4">
          <a href="#" className="hover:text-blue-500">
            Terms
          </a>
          <a href="#" className="hover:text-blue-500">
            Privacy
          </a>
          <a href="#" className="hover:text-blue-500">
            Help
          </a>
        </div>
      </div>
    </footer>
  );
}
