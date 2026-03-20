import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, ChevronDown, Star } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHome } from '@fortawesome/free-solid-svg-icons'
import img1 from '../assets/product-1.jpg.webp'

const Women = () => {
  const [openSort, setOpenSort] = useState(false)

  return (
    <div className="py-1 px-1 min-h-screen bg-white">
      
      <div className="bg-[#838181] min-h-80 flex flex-col text-center py-30">
        <h1 className="text-white text-6xl font-bold py-2">
          Women's Collection
        </h1>
        <p className="text-white text-2xl">
          Discover the latest trends in women's fashion
        </p>
      </div>
      
      <div className="max-w-7xl mx-auto px-9 py-8">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-sm mb-12">
          <Link
            to="/"
            className="flex items-center gap-1 hover:text-red-500 font-medium"
          >
            <FontAwesomeIcon icon={faHome} size="xs" className="mr-1" /> Home
          </Link>
          <ChevronRight size={14} className="text-gray-400" />
          <span className="text-[#838282]">Women's</span>
        </div>

        {/* Main Content Grid */}
        <div className="flex flex-col md:flex-row gap-10">
          {/* LEFT SIDEBAR */}
          <aside className="w-full md:w-1/4 space-y-10">
            {/* Categories */}
            <div>
              <h3 className="text-lg font-bold uppercase tracking-widest mb-4 border-b-2 border-red-600 inline-block">
                Categories
              </h3>
              <div className="mt-4 space-y-3">
                <details open className="group">
                  <summary className="flex justify-between items-center cursor-pointer list-none font-semibold text-gray-800">
                    Clothing{' '}
                    <ChevronDown
                      size={16}
                      className="group-open:rotate-180 transition-transform"
                    />
                  </summary>
                  <ul className="pl-4 mt-2 space-y-2 text-gray-500 text-sm">
                    <li className="hover:text-red-500 cursor-pointer">
                      - Coats
                    </li>
                    <li className="hover:text-red-500 cursor-pointer">
                      - Jackets
                    </li>
                    <li className="hover:text-red-500 cursor-pointer">
                      - Dresses
                    </li>
                    <li className="hover:text-red-500 cursor-pointer">
                      - Shirts
                    </li>
                    <li className="hover:text-red-500 cursor-pointer">
                      - T-shirts
                    </li>
                    <li className="hover:text-red-500 cursor-pointer">
                      - Jeans
                    </li>
                  </ul>
                </details>
                {['Shoes', 'Bags', 'Accessories'].map((item) => (
                  <div
                    key={item}
                    className="flex justify-between items-center py-2 border-t border-gray-100 cursor-pointer font-semibold text-gray-800"
                  >
                    {item} <ChevronDown size={16} />
                  </div>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <h3 className="text-lg font-bold uppercase tracking-widest mb-4 border-b-2 border-red-600 inline-block">
                Shop by Price
              </h3>
              <div className="mt-6">
                <div className="h-1.5 bg-gray-200 rounded-full relative">
                  <div className="absolute left-0 right-0 h-full bg-red-600 rounded-full"></div>
                  <div className="absolute left-0 -top-1.5 w-4 h-4 bg-red-600 rounded-full border-2 border-white shadow-sm"></div>
                  <div className="absolute right-0 -top-1.5 w-4 h-4 bg-red-600 rounded-full border-2 border-white shadow-sm"></div>
                </div>
                <div className="flex justify-between items-center mt-6">
                  <span className="text-sm font-medium">Price: $33 - $99</span>
                  <button className="border-2 border-red-600 text-red-600 px-4 py-1 text-xs font-black hover:bg-red-600 hover:text-white transition-colors">
                    FILTER
                  </button>
                </div>
              </div>
            </div>

            {/* Size Filter */}
            <div>
              <h3 className="text-lg font-bold uppercase tracking-widest mb-4 border-b-2 border-red-600 inline-block">
                Shop by Size
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-2">
                {['XXS', 'XS', 'XS-S', 'S', 'M', 'M-L', 'L', 'XL'].map(
                  (size) => (
                    <label
                      key={size}
                      className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-black"
                    >
                      <input type="checkbox" className="accent-red-600" />{' '}
                      {size}
                    </label>
                  )
                )}
              </div>
            </div>
          </aside>

          {/* RIGHT PRODUCT AREA */}
          <main className="w-full md:w-3/4">
            {/* Results Toolbar */}
            <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
              <p className="text-gray-500 text-sm italic">
                Showing 1-12 of 126 results
              </p>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600 font-medium">
                  Sort by:
                </span>
                <div className="relative">
                  <button
                    onClick={() => setOpenSort(!openSort)}
                    className="border border-gray-300 px-4 py-2 text-sm flex items-center gap-8 min-w-35 justify-between hover:border-gray-400"
                  >
                    Default <ChevronDown size={14} />
                  </button>
                  {openSort && (
                    <div className="absolute right-0 mt-1 w-full bg-white border border-gray-200 shadow-xl z-50 text-sm">
                      <p className="p-3 hover:bg-gray-50 cursor-pointer">
                        Price: Low to high
                      </p>
                      <p className="p-3 hover:bg-gray-50 cursor-pointer">
                        Price: High to low
                      </p>
                      <p className="p-3 hover:bg-gray-50 cursor-pointer">
                        Newest First
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-6">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="group cursor-pointer">
                  <div className="relative overflow-hidden bg-gray-50">
                    {item === 1 && (
                      <span className="absolute top-3 left-3 bg-[#44bd32] text-white text-[11px] px-3 py-1 font-bold z-10">
                        NEW
                      </span>
                    )}
                    {item === 5 && (
                      <span className="absolute top-3 left-3 bg-red-600 text-white text-[11px] px-3 py-1 font-bold z-10">
                        SALE
                      </span>
                    )}
                    <img
                      src={img1}
                      alt="Product"
                      className="w-full h-112 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="text-center pt-5">
                    <p className="text-gray-800 text-sm mb-1 hover:text-red-600 transition-colors">
                      Furry hooded parka
                    </p>
                    <div className="flex justify-center gap-0.5 text-[#eccd04] mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" />
                      ))}
                    </div>
                    <div className="flex justify-center items-center gap-2">
                      <p className="font-bold text-lg text-black">$ 59.0</p>
                      {item === 5 && (
                        <p className="text-gray-400 line-through text-sm">
                          $ 69.0
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default Women
