import { useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '@fortawesome/fontawesome-free/css/all.min.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './App.css'
import Layout from './Component/Layout/Layout.jsx';
import { createBrowserRouter,createHashRouter,RouterProvider, useSearchParams } from 'react-router-dom';
import Home from './Component/Home/Home.jsx';
import Cart from './Component/Cart/Cart.jsx';
import Products from './Component/Products/Products.jsx';
import Categories from './Component/Categories/Categories.jsx';
import Brands from './Component/Brands/Brands.jsx';
import Login from './Component/Login/Login.jsx';
import SignUp from './Component/SignUp/SignUp.jsx';
import SignOut from './Component/SignOut/SignOut.jsx';
import NotFound from './Component/NotFound/NotFound.jsx';
import ProtectedRoute from './Component/ProtectedRoute/ProtectedRoute.jsx'
import ProductDetails from './Component/ProductDetails/ProductDetails.jsx';
import { AuthContextProvider } from './Context/AuthContext.jsx'; 
import { CartContextProvider } from './Context/CartContext.jsx';
import { Toaster } from 'react-hot-toast';
import {Helmet} from "react-helmet";


function App() {
  const router = createHashRouter([
    {
      path: '/',element: <Layout />, children:[ 
        {index:true, element:<ProtectedRoute><Home /></ProtectedRoute>},
        {path:'cart', element:<ProtectedRoute><Cart /></ProtectedRoute> },
        {path:'products', element:<ProtectedRoute><Products /></ProtectedRoute>},
        {path:'ProductDetails/:id', element:<ProtectedRoute><ProductDetails /></ProtectedRoute>},
        {path:'categories', element:<ProtectedRoute><Categories /></ProtectedRoute>},
        {path:'brands', element:<ProtectedRoute><Brands /></ProtectedRoute>},
        {path:'login', element:<Login />}, 
        {path:'signup', element:<SignUp />},
        {path:'signout', element:<SignOut />},
        {path:'*', element:<NotFound />}
      ]
    },
  ]);

  return <AuthContextProvider>
    <CartContextProvider>
    <Toaster />
    <RouterProvider router={router} />
  </CartContextProvider>
  </AuthContextProvider>

}

export default App
