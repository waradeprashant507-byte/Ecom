import React from 'react'
import Carousel from '../components/Carousel'
import Category from '../components/Category'
import ProductSection from '../components/ProductSection'
import OfferBanner from '../components/OfferBanner'
import Newsletter from "../components/Newsletter";
import Testimonials from '../components/Testimonials'


const Home =()=> {
  return (
    <div>
      <Carousel/>
      <Category/>
      <ProductSection/>
      <OfferBanner/>
      <Testimonials/>
      <Newsletter />
      
      
      </div>
  )
}

export default Home