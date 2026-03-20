import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import img1 from '../assets/product-1.jpg.webp'
import img2 from '../assets/product-2.jpg.webp'
import img3 from '../assets/product-3.jpg.webp'
import img4 from '../assets/product-4.jpg.webp'
import img5 from '../assets/product-5.jpg.webp'
import img6 from '../assets/product-6.jpg.webp'
import img7 from '../assets/product-7.jpg.webp'
import img8 from '../assets/product-8.jpg.webp'

const Product = () => {
  // This "category" variable will match whatever is in the URL
  const { category } = useParams()

  const allProducts = [
    // WOMEN (4 Products)
    {
      id: 1,
      name: 'Buttons tweed blazer',
      img: img1,
      price: 59.0,
      cat: 'women',
    },
    {
      id: 2,
      name: 'Flowy striped skirt',
      img: img2,
      price: 49.0,
      cat: 'women',
    },
    { id: 3, name: 'Croc-effect bag', img: img3, price: 59.0, cat: 'women' },
    {
      id: 4,
      name: 'Dark wash Xavi jeans',
      img: img4,
      price: 59.0,
      cat: 'women',
    },

    // MEN (4 Products)
    { id: 5, name: 'Cotton T-Shirt', img: img5, price: 29.0, cat: 'men' },
    {
      id: 6,
      name: 'Slim striped pocket shirt',
      img: img6,
      price: 59.0,
      cat: 'men',
    },
    {
      id: 7,
      name: 'Fit micro corduroy shirt',
      img: img7,
      price: 49.0,
      cat: 'men',
    },
    { id: 8, name: 'Tropical Kimono', img: img8, price: 59.0, cat: 'men' },

    // KIDS (Use any 4 images you have for now)
    { id: 9, name: "Kid's Denim Jacket", img: img1, price: 35.0, cat: 'kids' },
    { id: 10, name: 'Graphic Tee', img: img2, price: 15.0, cat: 'kids' },
    { id: 11, name: 'Summer Shorts', img: img3, price: 20.0, cat: 'kids' },
    { id: 12, name: 'Patterned Dress', img: img4, price: 25.0, cat: 'kids' },

    // ACCESSORIES
    {
      id: 13,
      name: 'Leather Belt',
      img: img5,
      price: 19.0,
      cat: 'accessories',
    },
    {
      id: 14,
      name: 'Classic Watch',
      img: img6,
      price: 89.0,
      cat: 'accessories',
    },
    { id: 15, name: 'Sunglasses', img: img7, price: 45.0, cat: 'accessories' },
    { id: 16, name: 'Wool Scarf', img: img8, price: 25.0, cat: 'accessories' },

    // COSMETICS
    {
      id: 17,
      name: 'Matte Lipstick',
      img: img1,
      price: 12.0,
      cat: 'cosmetics',
    },
    { id: 18, name: 'Face Primer', img: img2, price: 22.0, cat: 'cosmetics' },
    { id: 19, name: 'Setting Spray', img: img3, price: 18.0, cat: 'cosmetics' },
    { id: 20, name: 'Eye Palette', img: img4, price: 30.0, cat: 'cosmetics' },
  ]

  // Logic: If category is undefined (Home page), show All.
  // Otherwise, filter by category and take the first 4.
  const displayProducts =
    !category || category === 'all'
      ? allProducts.slice(0, 8)
      : allProducts.filter((p) => p.cat === category).slice(0, 4)

  const navItems = [
    { name: 'All', path: '/shop/all' },
    { name: "Women's", path: '/shop/women' },
    { name: "Men's", path: '/shop/men' },
    { name: "Kid's", path: '/shop/kids' },
    { name: 'Accessories', path: '/shop/accessories' },
    { name: 'Cosmetics', path: '/shop/cosmetics' },
  ]

  return (
    <div className="bg-white px-25 py-10">
      <nav>
        <div className="flex flex-row items-center justify-between py-6">
          <div className="font-sans font-semibold text-2xl text-[#111111]">
            <span className="underline underline-offset-4 decoration-[#eb3737] decoration-2">
              NEW
            </span>{' '}
            PRODUCT
          </div>

          <ul className="flex flex-row gap-8 font-sans text-[#272727] font-bold text-sm uppercase">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`hover:text-[#eb3737] transition-colors ${
                    category === item.name.toLowerCase().replace("'", '')
                      ? 'underline underline-offset-4 decoration-[#eb3737]'
                      : ''
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="grid grid-cols-4 gap-5">
        {displayProducts.map((product) => (
          <div key={product.id} className="text-center">
            <div className="relative overflow-hidden mb-3">
              <img
                src={product.img}
                alt={product.name}
                className="h-90 w-full object-cover"
              />
            </div>
            <p className="text-[#686666] text-sm">{product.name}</p>
            <div className="flex justify-center text-[#eccd04] text-[10px] my-1">
              {[...Array(5)].map((_, i) => (
                <FontAwesomeIcon key={i} icon={faStar} />
              ))}
            </div>
            <p className="font-bold text-black">$ {product.price.toFixed(1)}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Product
