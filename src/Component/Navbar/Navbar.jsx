import React, { useContext } from 'react';
import styles from './Navbar.module.css';
import logo from '../../assets/freshcart-logo.svg';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../Context/AuthContext';
import { cartContext } from '../../Context/CartContext';

export default function Navbar() {
  const { userData, logout } = useContext(AuthContext);
  const { totalCartItems } = useContext(cartContext);
  const navigate = useNavigate();

  function handelLogout() {
    logout();
    navigate('/login');
  }

  return (
    <>
      <nav className="navbar navbar-expand-sm navbar-light bg-light fixed-top">
        <div className="container">
          <Link className="navbar-brand" to="/">
            <img src={logo} alt="FreshCart Logo" className={styles.logo} />
          </Link>

          <button
            className="navbar-toggler d-lg-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapsibleNavId"
            aria-controls="collapsibleNavId"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* ( الحل هنا ) 
              الـ div ده بقى بيحتوي *كل* اللينكات اللي هتختفي 
          */}
          <div className="collapse navbar-collapse" id="collapsibleNavId">
            
            {/* ( اتنقلت هنا ) 
                دي اللينكات الأساسية اللي كانت بره 
            */}
            {userData !== null ? (
              <ul className="navbar-nav me-auto mt-2 mt-lg-0">
                <li className="nav-item">
                  <Link className="nav-link" to="/">Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/products">Products</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/categories">Categories</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/brands">Brands</Link>
                </li>
              </ul>
            ) : null}

            {/* ودي اللينكات التانية اللي كانت موجودة أصلاً في مكانها الصح */}
            <ul className='navbar-nav ms-auto mt-2 mt-lg-0 align-items-center'>
              {userData !== null ? (
                <li className="nav-item">
                  <Link className="nav-link position-relative" to="/cart">
                    <i className='fas fa-shopping-cart fa-lg'></i>
                    {totalCartItems > 0 && (
                      <span
                        className="badge bg-main text-white position-absolute top-0 start-100 translate-middle"
                        style={{ fontSize: '0.6rem', padding: '0.3em 0.5em' }}
                      >
                        {totalCartItems}
                      </span>
                    )}
                  </Link>
                </li>
              ) : null}

              <li className="nav-item">
                <a className="nav-link" href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-facebook"></i>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-instagram"></i>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="https://tiktok.com" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-tiktok"></i>
                </a>
              </li>

              {userData == null ? (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/signup">Sign up</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/login">Login</Link>
                  </li>
                </>
              ) : (
                <li className="nav-item">
                  <span onClick={handelLogout} className="nav-link" style={{ cursor: 'pointer' }}>Sign Out</span>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}