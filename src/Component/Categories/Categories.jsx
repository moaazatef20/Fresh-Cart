import React, { useEffect, useState } from 'react';
import styles from './Categories.module.css';
import axios from 'axios';
import { Link } from 'react-router-dom';
import {Helmet} from "react-helmet";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  async function getCategories() {
    setIsLoading(true);
    try {
      const { data } = await axios.get('https://dummyjson.com/products/categories');
      const categoryObjects = data.map((categoryName) => ({
        name: categoryName.name,
        slug: categoryName.slug
      }));
      setCategories(categoryObjects);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
    setIsLoading(false);
  }

  useEffect(() => {
    getCategories();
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
    <title>Categories</title>
  </Helmet>
  <div className='container py-5'>
      <h2 className='text-center fw-bold mb-4'>All Categories</h2>
      <div className="row g-4">
        {categories.map((category) => (
          <div key={category.slug} className="col-md-3">
            <Link to={`/category/${category.slug}`} className='text-decoration-none'>
              <div className={`card ${styles.categoryCard}`}>
                {/* (هنستخدم صورة مؤقتة لأن الـ API مبيرجعش صور للفئات) */}
                <img 
                  src={`https://placehold.co/400x300/eee/333?text=${category.name.split('-').join(' ')}`} 
                  className="card-img-top" 
                  alt={category.name} 
                  style={{height: '200px', objectFit: 'cover'}}
                />
                <div className="card-body">
                  <h5 className="card-title text-main text-center fw-bold">{category.name.replace('-', ' ')}</h5>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  </>
}
