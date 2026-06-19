import React from 'react'
import {Routes , Route} from "react-router-dom"
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Cards from './components/Crads'
import Categories from './components/categories'
import FeaturedProducts from './components/featuredproducts'
import OfferBanner from './components/offerBanner'
import Testimonials from './components/Testimonials'
import Newsletter from './components/newsletter'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      {/* <Cards/> */}
      <Categories/>
      <FeaturedProducts/>
      <OfferBanner/>
      <Testimonials/>
      <Newsletter/>
      <Footer/>
    </div>
  )
}

export default App