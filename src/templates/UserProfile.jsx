import { useEffect, useState } from 'react';
import { googleLogout } from '@react-oauth/google';
import { FiLogOut, FiUser } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthProvider';

export default function UserProfile() {
  const [showDropdown, setShowDropdown] = useState(false);

  const [user, setUser] = useState(null)
  const navigate = useNavigate();
  const { logout } = useAuth() 

  useEffect(() => {
    const storeUser = localStorage.getItem('user')
    // console.log('UserProfile: ',  storeUser)
    if(storeUser){
        try {
          setUser(JSON.parse(storeUser))
        } catch(error){
          console.error('Failed to parse user info:', error);
        }
    } else {
      console.warn('No user info found in localStorage');
    }
  }, [])

  const handleLogout = () => {
    googleLogout();
    logout();
    setShowDropdown(false);
    localStorage.removeItem('user');
    console.log('logging out')
    navigate('/login')
    
  };

  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="flex items-center gap-2 hover:opacity-80 transition"
      >
        <img
          src={user?.picture || 'https://via.placeholder.com/48'}
          alt="Troy"
          className="w-10 h-10 rounded-full border-2 border-blue-800"
        />
        {/* <span className="text-white font-semibold hidden md:block">
          {user?.name}
        </span> */}
      </button>

      {showDropdown && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setShowDropdown(false)}
          />

          {/* Dropdown Menu */}
          <div className="absolute right-0 mt-2 w-64 bg-gray-800 rounded-lg shadow-lg overflow-hidden z-20 border border-gray-700">
            <div className="p-4 border-b border-gray-700">
              <div className="flex items-center gap-3">
                <img
            
                  src={user?.picture || 'https://via.placeholder.com/48'}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="text-white font-semibold">{user?.name}</p>
                  <p className="text-gray-400 text-sm">{user?.email}</p>
                </div>
              </div>
            </div>

            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-white hover:bg-gray-700 transition"
            >
              <FiLogOut size={18} />
              <span>Sign Out</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}