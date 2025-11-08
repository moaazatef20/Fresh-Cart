import React, { useEffect, useState } from 'react'
import Slider from 'react-slick';
import axios from 'axios';


export default function CategorySlider() {
  const [CategoryList, setCategoryList] = useState([]);
  useEffect(() => {
    const getCategorys = async ()=> {
      const {data} = await axios.get(`https://dummyjson.com/products/categories`)
      setCategoryList(data)
    };
    getCategorys();
  }, [])
  if (CategoryList === null) { 
    return <div className='d-flex justify-content-center align-items-center vh-100'>
        <i className='fas fa-spinner fa-spin fa-3x'></i>
      </div>
  }
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 7,
    slidesToScroll: 1,
  };
  return <>
      <h2 className='mb-3 text-center'>Shop Popular Categories</h2>
      <Slider {...settings}>
        {CategoryList.map((Category, index) => (
          <div key={index} className='px-2'> 
            <div className='border rounded p-3 text-center'>
              <h3 className='h6'>{Category.name}</h3>
            </div>
          </div>
        ))}
      </Slider>
  </>
    
  
}
