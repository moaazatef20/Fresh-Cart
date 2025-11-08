import React from 'react'
import styles from './Home.module.css'
import FeaturedProducts from '../FeaturedProducts/FeaturedProducts'
import CategorySlider from '../CategorySlider/CategorySlider'
import HomeSlider from '../HomeSlider/HomeSlider'
import {Helmet} from "react-helmet";

export default function Home() {
  return <>
  <Helmet>
    <title>Home</title>
  </Helmet>
  <HomeSlider/>
  <CategorySlider/>
  <FeaturedProducts/>
  </>
    
  
}
