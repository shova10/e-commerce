import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Product from './Components/Product'
import { Routes, Route } from 'react-router-dom'
import Women from './Components/Women'
import Footer from './Components/Footer'
import Contact from './Components/Contact'
import Shop from './Components/Shop'
import Mens from './Components/Mens'

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Product />
            </>
          }
        />
        <Route path="/shop/:category" element={<Product />} />
        {/* Women Page */}
        <Route path="/women" element={<Women />} />
        <Route path="/mens" element={<Mens />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/shop" element={<Shop />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
