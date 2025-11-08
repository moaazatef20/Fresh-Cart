import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios';
import Slider from 'react-slick';
import styles from './ProductDetails.module.css'
import { cartContext } from '../../Context/CartContext';

export default function ProductDetails({}) {
  const params = useParams();
  const [ProductDetails, setProductDetails] = useState(null);
  const { addProductToCart } = useContext(cartContext);
  
  var settings = {
    dots: true,
    infinite: true,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  useEffect(()=>{
    const getProductDetails = async ()=> {
    const {data} = await axios.get(`https://dummyjson.com/products/${params.id}`)
    setProductDetails(data)
  };
  getProductDetails(params.id);
  },[])
  if (ProductDetails === null) { 
    return <div className='d-flex justify-content-center align-items-center vh-100'>
        <i className='fas fa-spinner fa-spin fa-3x'></i>
      </div>
  }
  return <>
  <div className="row align-items-center">
    <div className="col-md-4">
      <Slider {...settings}>
        {ProductDetails?.images.map((img)=><img className='w-100' src={img} alt=""/>)}
      </Slider>
    </div>
    <div className="col-md-8">
      <h2 className='h6 fw-bolder'>{ProductDetails?.title}</h2>
      <h3 className='text-muted'>{ProductDetails?.description}</h3>
      <h4 className='pt-4 fw-bold'>{ProductDetails?.category}</h4>
      <div className="d-flex justify-content-between py-2">
          <span className='text-muted' >{ProductDetails?.price} EGP</span>
          <span className='rating-color'><i className='fa fa-star'></i> {ProductDetails?.rating}</span>
        </div>
      <button onClick={() => addProductToCart(ProductDetails.id)}  className='btn bg-main text-white w-100'> + Add</button>
    </div>
  </div>
  </>
}
