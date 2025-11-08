import React, { useEffect, useState } from 'react';
import styles from './Brands.module.css';
import axios from 'axios';
import { Link } from 'react-router-dom';
import {Helmet} from "react-helmet";


export default function Brands() {
  const [brands, setBrands] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  async function getBrands() {
    setIsLoading(true);
    try {
      const { data } = await axios.get('https://dummyjson.com/products?limit=200');
      const allBrands = data.products.map(product => product.brand);
      const validBrands = allBrands.filter(brand => brand); 
      const uniqueBrands = [...new Set(validBrands)];
      setBrands(uniqueBrands);
    } catch (error) {
      console.error("Failed to fetch brands:", error);
    }
    setIsLoading(false);
  }

  useEffect(() => {
    getBrands();
  }, []);

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <i className="fas fa-spinner fa-spin fa-3x"></i>
      </div>
    );
  }

  return <>
      <Helmet>
        <title>Brands</title>
      </Helmet>
      <div className='container py-5'>
      <h2 className='text-center fw-bold mb-4'>All Brands</h2>
      <div className="row g-4">
        {brands.map((brandName) => (
          <div key={brandName} className="col-md-3">
            <Link to={`/brand/${brandName.toLowerCase().replace(' ', '-')}`} className='text-decoration-none'>
              <div className={`card ${styles.brandCard}`}>
                <img 
                  src={`https://placehold.co/400x300/333/eee?text=${brandName}`} 
                  className="card-img-top" 
                  alt={brandName} 
                  style={{height: '200px', objectFit: 'cover'}}
                />
                <div className="card-body">
                  <h5 className="card-title text-main text-center fw-bold">{brandName}</h5>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  </>
}

