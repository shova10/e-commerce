import img from '../assets/shova_logo.png'
import { Search, ShoppingBag, Heart } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    // Added sticky, top-0, z-50, and changed shadow to shadow-sm for a cleaner look
    <nav className="bg-white px-9 py-5 sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex flex-row items-center justify-between">
        {/* Logo */}
        <Link to="/">
          <img src={img} alt="shova" className="h-8 w-auto object-contain" />
        </Link>

        {/* Navigation Links */}
        <div>
          <ul className="flex flex-row font-sans text-[15px] font-bold uppercase tracking-wide text-[#111111] gap-8">
            {['Home', 'Women', "Men's", 'Shop', 'Contact'].map((item) => (
              <li key={item}>
                <NavLink
                  to={
                    item === 'Home'
                      ? '/'
                      : `/${item.toLowerCase().replace("'", '')}`
                  }
                  className={({ isActive }) =>
                    isActive
                      ? 'pb-1 border-b-2 border-[#eb3737]'
                      : 'hover:pb-1 hover:border-b-2 hover:border-[#eb3737] transition-all'
                  }
                >
                  {item}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Icons Area */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="text-xs text-[#636262] font-semibold border-r pr-4 border-gray-300"
          >
            Login / Register
          </Link>

          <div className="flex flex-row items-center gap-5 text-[#111111]">
            <button className="hover:text-[#eb3737] transition-colors">
              <Search size={20} />
            </button>

            {/* Wishlist with Badge */}
            <div className="relative cursor-pointer hover:text-[#eb3737]">
              <Heart size={20} />
              <span className="absolute -top-2 -right-2 bg-[#111111] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                2
              </span>
            </div>

            {/* Shopping Bag with Badge */}
            <div className="relative cursor-pointer hover:text-[#eb3737]">
              <ShoppingBag size={20} />
              <span className="absolute -top-2 -right-2 bg-[#111111] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                2
              </span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
