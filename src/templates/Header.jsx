import { Disclosure, DisclosureButton, DisclosurePanel} from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthProvider'


import UserProfile from './UserProfile'


const navigation = [
  { name: 'Movies', href: '/' },
  { name: 'Favorites', href: '/favorites' },
]

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Header() {

    const { isAuthenticated } = useAuth();
    const location = useLocation();
    const isMovieDetailsPage = location.pathname.startsWith("/movie/");
    

   
  if (isAuthenticated ) {
     return (
    
    <Disclosure as="nav" className="relative bg-gray-800 ">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            {/* Mobile menu button*/}
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500">
              <span className="absolute -inset-0.5" />
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden" />
              <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block" />
            </DisclosureButton>
          </div>
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex shrink-0 items-center font-bold text-gray-200 ">
              
              <Link to={'/'} className='text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-sky-400 to-cyan-500' >Bren.</Link> 
            </div>
             <div className="hidden sm:ml-6 sm:block">
              <div className="flex space-x-4">

                {navigation.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium ${
                  isActive
                    ? "bg-gray-900 text-gray-300"
                    : "bg-none text-gray-300 hover:bg-white/5 hover:text-white"
                }`
              }
                  >
                    {item.name}
                  </NavLink>
                ))}
              </div>
            </div>

           
          </div>

          <UserProfile />
          
        </div>
      </div>

      <DisclosurePanel className="sm:hidden">
        <div className="space-y-1 px-2 pt-2 pb-3">
          {navigation.map((item) => (
              <NavLink
                    key={item.name}
                    to={item.href}
                   className={({ isActive }) =>
                `block rounded-md px-3 py-2 text-sm font-medium ${
                  isActive
                    ? "bg-gray-900 text-gray-300"
                    : "bg-none text-gray-300 hover:bg-white/5 hover:text-white"
                }`
              }
                  >
                    {item.name}
                  </NavLink>
          ))}
        </div>
      </DisclosurePanel>
    </Disclosure>
  )
  }

 
}
