import React, { useContext, useEffect, useState } from 'react'
import styles from './FeaturedProducts.module.css'
import axios from "axios";
import { Link } from "react-router-dom";
import { cartContext } from '../../Context/CartContext';

export default function FeaturedProducts() {
  const [Products, setProducts] = useState([]);
  const { addProductToCart } = useContext(cartContext);


  async function getProducts() {
    const { data } = await axios('https://dummyjson.com/products')
    setProducts(data.products);
  }

  useEffect(() => {
    getProducts();
  }, [])

  return <>
    <div className="row">
      {Products.map((Product) => <div key={Product.id} className="col-md-2">
        <div className="product p-2"> 
          
          <Link className='product-link' to={`/ProductDetails/${Product.id}`}>
            <img className='w-100' src={Product.thumbnail} alt={Product.title} />
            <span className='main-color'>{Product.category}</span>
            <h3 className='h6 fw-bolder'>{Product.title.split(' ').slice(0, 2).join(' ')}</h3>
            <div className="d-flex justify-content-between py-2">
              <span className='text-muted' >{Product.price} EGP</span>
              <span className='rating-color'><i className='fa fa-star'></i> {Product.rating}</span>
            </div>
          </Link>
          
          <button 
            onClick={() => addProductToCart(Product.id)} 
            className='btn bg-main text-white w-100'
          >
            + Add
          </button>
          
        </div>
      </div>)}
    </div>
  </>
}