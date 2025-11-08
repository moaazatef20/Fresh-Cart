import React from 'react'
import styles from './Layout.module.css'
import Navbar from '../Navbar/Navbar.jsx'
import Footer from '../Footer/Footer.jsx'
import { Outlet, useNavigate } from 'react-router-dom'
export default function Layout({userData,setUserData}) {
    const navigate = useNavigate();

  function LogOut(params) {
    localStorage.removeItem('userToken');
    setUserData(null);
    navigate('/Login')
  }
  return <>
    <Navbar LogOut={LogOut} userData ={userData}/>
    <div className="container py-5">
      <Outlet />
    </div>
    <Footer />
  </>
}
