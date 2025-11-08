import React from 'react'
import styles from './HomeSlider.module.css'
import Slider from 'react-slick';
import img_1 from '../../assets/images/slider-image-1.jpeg'
import img_2 from '../../assets/images/slider-image-2.jpeg'
import img_3 from '../../assets/images/slider-image-3.jpeg'
import img_4 from '../../assets/images/slider-2.jpeg'
import img_5 from '../../assets/images/grocery-banner-2.jpeg'
import img_6 from '../../assets/images/grocery-banner.png'


export default function HomeSlider() {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
  };
  return <>
  <div className="container pb-5">
    <Slider {...settings}>
      <div className=''>
        <img className='card-img' src={img_1} alt="" />
      </div>
      <div className=''>
        <img className='card-img' src={img_2} alt="" />
      </div>
      <div className=''>
        <img className='card-img' src={img_3} alt="" />
      </div>
      <div className=''>
        <img className='card-img' src={img_4} alt="" />
      </div>
      <div className=''>
        <img className='card-img' src={img_5} alt="" />
      </div>
      <div className=''>
        <img className='card-img' src={img_6} alt="" />
      </div>
    </Slider>
  </div>
  </>
    
  
}
