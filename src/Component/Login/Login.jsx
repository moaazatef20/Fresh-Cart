import React, { useState, useContext } from 'react'; // 1. ضيفنا useContext
import styles from './Login.module.css';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../Context/AuthContext'; // 2. استدعينا الـ Context

// 3. شيلنا saveUserData من الـ props
export default function Login() {
  const navigate = useNavigate();
  const [isloading, setisloading] = useState(false);
  const [ApiError, setApiError] = useState(null);
  
  // 4. سحبنا الدالة من الـ Context
  const { saveUserData } = useContext(AuthContext);

  const validation = Yup.object({
    username: Yup.string().required('username is required'),
    password: Yup.string().required('Password is required'),
  });

  const formik = useFormik({
    initialValues: {
      username: '',
      password: '',
    },
    validationSchema: validation,
    onSubmit: async (values) => {
      setisloading(true);
      setApiError(null);
      try {
        const { data } = await axios.post('https://dummyjson.com/auth/login', values);
        
        // 5. (التصحيح الأهم) بنشيك على "data.accessToken" زي ما إنت قولت
        if (data.accessToken) { 
          setisloading(false);
          // 6. (التصحيح الأهم) بنخزن "data.accessToken"
          localStorage.setItem('userToken', data.accessToken); 
          // 7. (إضافة مهمة) بنخزن الـ Refresh Token كمان
          localStorage.setItem('refreshToken', data.refreshToken);
          
          // 8. نادينا الدالة اللي جاية من الـ Context
          saveUserData(); 
          
          navigate('/');
        } else {
            setisloading(false);
            setApiError('Login successful, but no token received.');
        }
      } catch (error) {
        setisloading(false);
        if (error.response && error.response.data && error.response.data.message) {
          setApiError(error.response.data.message);
        } else {
          setApiError('Network Error: Could not connect to server.');
        }
      }
    },
  });

  return (
    <>
      <div className="w-75 mx-auto py-2">
        <h3 className="mb-3">Login Now</h3>

        <form className="form" onSubmit={formik.handleSubmit}>
          <label className="mb-2">username:</label>
          <input
            onBlur={formik.handleBlur}
            className={`form-control mb-3`}
            type="text"
            name="username"
            id="username"
            onChange={formik.handleChange}
            value={formik.values.username}
          />
          {formik.errors.username && formik.touched.username ? (
            <div className="alert alert-danger p-1">{formik.errors.username}</div>
          ) : null}

          <label className="mb-2">Password:</label>
          <input
            onBlur={formik.handleBlur}
            className={`form-control mb-3`}
            type="password"
            name="password"
            id="password"
            onChange={formik.handleChange}
            value={formik.values.password}
          />
          {formik.errors.password && formik.touched.password ? (
            <div className="alert alert-danger p-1">{formik.errors.password}</div>
          ) : null}

          {ApiError && <div className="alert alert-danger">{ApiError}</div>}

          {isloading ? (
            <button type="button" className={`btn bg-main font-bold text-white`}>
              <i className="fas fa-spinner fa-spin"></i>
            </button>
          ) : (
            <button
              disabled={!(formik.isValid && formik.dirty)}
              type="submit"
              className={`btn bg-main font-bold text-white`}
            >
              Login
            </button>
          )}
        </form>
      </div>
    </>
  );
}