
export default function Pagination({ totalPages, currentPage, onPageChange }) {
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    
  return (
     <div className="flex justify-center items-center gap-2 mt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 border rounded hover:bg-green-500 hover:text-white disabled:opacity-50"
      >
        Previous
        
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-3 py-2 border rounded ${
            currentPage === page
              ? 'bg-green-500 text-white'
              : 'hover:bg-green-500 hover:text-white'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 border rounded hover:bg-green-500 hover:text-white disabled:opacity-50"
      >
        Next
      </button>
    </div>
  )
}
