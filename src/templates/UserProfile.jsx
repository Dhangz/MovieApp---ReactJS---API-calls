import { useEffect, useState } from 'react';
import { googleLogout } from '@react-oauth/google';
import { FiLogOut, FiUser } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthProvider';
import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'

export default function UserProfile() {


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
      navigate('/login')
      
    }
  }, [])

  const handleLogout = () => {
    googleLogout();
    logout();
    localStorage.removeItem('user');
    console.log('logging out')
    navigate('/login')
    
  };

  return (
           <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
                      <Menu as="div" className="relative ml-3">
                        <MenuButton className="relative flex rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">
                          <span className="absolute -inset-1.5" />
                          <span className="sr-only">Open user menu</span>
                          <img
                            alt=""
                            src={user?.picture || 'https://i.pinimg.com/736x/9c/1c/13/9c1c132695bcf3bea4ef4f353bb0b755.jpg'}
                            className="size-8 rounded-full bg-gray-800 outline -outline-offset-1 outline-white/10 pointer" 
                          />
                        </MenuButton>
          
                        <MenuItems
                          transition
                          className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg outline outline-black/5 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
                        >
                          <MenuItem>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 data-focus:bg-gray-100 data-focus:outline-hidden"
                            >
                              Your profile
                            </a>
                          </MenuItem>
                          <MenuItem>
                            <a
                              href="#"
                              className="block px-4 py-2 text-sm text-gray-700 data-focus:bg-gray-100 data-focus:outline-hidden"
                            >
                              Settings
                            </a>
                          </MenuItem>
                          <MenuItem>
                            <span
                              onClick={handleLogout}
                              className="block px-4 py-2 text-sm text-gray-700 data-focus:bg-gray-100 data-focus:outline-hidden"
                            >
                              Sign out
                            </span>
                          </MenuItem>
                        </MenuItems>
                      </Menu>
                    </div>
  )

  // return (
  //   <div className="relative">
  //     <button
  //       onClick={() => setShowDropdown(!showDropdown)}
  //       className="flex items-center gap-2 hover:opacity-80 transition"
  //     >
  //       <img
  //         src={user?.picture || 'https://via.placeholder.com/48'}
  //         alt="Troy"
  //         className="w-10 h-10 rounded-full border-2 border-blue-800"
  //       />
  //       {/* <span className="text-white font-semibold hidden md:block">
  //         {user?.name}
  //       </span> */}
  //     </button>

  //     {showDropdown && (
  //       <>
  //         {/* Backdrop */}
  //         <div
  //           className="fixed inset-0 z-10"
  //           onClick={() => setShowDropdown(false)}
  //         />

  //         {/* Dropdown Menu */}
  //         <div className="absolute right-0 mt-2 w-64 bg-gray-800 rounded-lg shadow-lg overflow-hidden z-20 border border-gray-700">
  //           <div className="p-4 border-b border-gray-700">
  //             <div className="flex items-center gap-3">
  //               <img
            
  //                 src={user?.picture || 'https://via.placeholder.com/48'}
  //                 className="w-12 h-12 rounded-full"
  //               />
  //               <div>
  //                 <p className="text-white font-semibold">{user?.name}</p>
  //                 <p className="text-gray-400 text-sm">{user?.email}</p>
  //               </div>
  //             </div>
  //           </div>

  //           <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-white hover:bg-gray-700 transition"
  //           >
  //             <FiLogOut size={18} />
  //             <span>Sign Out</span>
  //           </button>
  //         </div>
  //       </>
  //     )}
  //   </div>
  // );
}