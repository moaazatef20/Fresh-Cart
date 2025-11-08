import React, { useContext, useEffect, useState } from 'react'
import styles from './Products.module.css'
import axios from "axios";
import { toast } from 'react-hot-toast';
import { Link } from "react-router-dom";
import { cartContext } from '../../Context/CartContext';
import {Helmet} from "react-helmet";

export default function Products() {
  const [Products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { addProductToCart } = useContext(cartContext);

  async function getProducts() {
    setIsLoading(true);
    try {
      const { data } = await axios('https://dummyjson.com/products');
      setProducts(data.products);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    }
    setIsLoading(false);
  }

  useEffect(() => {
    getProducts();
  }, [])

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <i className="fas fa-spinner fa-spin fa-3x"></i>
      </div>
    );
  }

  return <>
  <Helmet>
    <title>Products</title>
  </Helmet>
  <div className='container py-4'>
      <div className="row">
        {Products.map((Product) => (
          <div key={Product.id} className="col-md-3 col-lg-2">
            <div className="product p-2">
              <Link className='product-link' to={`/ProductDetails/${Product.id}`}>
                <img className='w-100' src={Product.thumbnail} alt={Product.title} />
                <span className='main-color'>{Product.category}</span>
                <h3 className='h6 fw-bolder'>{Product.title.split(' ').slice(0, 2).join(' ')}</h3>
                <div className="d-flex justify-content-between py-2">
                  <span className='text-muted' >{Product.price.toFixed(2)} EGP</span>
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
          </div>
        ))}
      </div>
    </div>
  </>
}