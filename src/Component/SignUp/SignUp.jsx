import React, { use, useState } from 'react'
import styles from './SignUp.module.css'
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';


export default function SignUp() {
  const navigate = useNavigate();
  const [isloading, setisloading] = useState(false);
  const [ApiError, setApiError] = useState(null);


  const validation = Yup.object({
    name: Yup.string().required('Name is required').min(3, 'Name min length is 3').max(15, 'Name max length is 15'),
    email: Yup.string().required('Email is required').email('Email is invalid'),
    phone: Yup.string().required('Phone is required').matches(/^[0-9]{11}$/, 'Phone must be 11 digits'),
    password: Yup.string().required('Password is required').min(6, 'Password min length is 6').matches(/^[A-Z][a-z0-9]{5,}$/, 'Password must start with uppercase letter and contain only letters and numbers'),
    repassword: Yup.string().required('Re-Password is required').oneOf([Yup.ref('password'), null], 'Passwords must match')
  });

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      phone: '',
      password: '',
      repassword: ''
    },
    validationSchema: validation,
    onSubmit: async (values) => {
      setisloading(true);
      setApiError(null);
      try {
        const {data} = await axios.post('https://my-auth-api-rho.vercel.app/api/auth/register',values)
      if(data.status === 'success')
      {
        setisloading(false);
        navigate('/login');
      }}
      catch (error){
        setisloading(false);
        if (error.response && error.response.data) {
          const responseData = error.response.data;
          if (responseData.errors) {
            // (الحالة 1: لو فيه قايمة أخطاء Validation)
            // هنعرض أول خطأ يرجعلنا من القايمة
            setApiError(responseData.errors[0].msg);
            // (مثال: "Password must be at least 6 characters long.")
          } else if (responseData.message) {
            // (الحالة 2: لو مفيش قايمة، بس فيه رسالة Logic)
            // (زي "This email is already in use.")
            setApiError(responseData.message);
          
          } else {
            // لو فيه خطأ غريب ومش معروف
            setApiError("An unknown error occurred. Please try again.");
          }

        } else {
          // مفيش نت أو السيرفر كله واقع
          setApiError('Network Error: Could not connect to server.');
        }
        
        
      }
      
      
    }
  });

  return <>
    <div className='w-75 mx-auto py-2'>
      <h3 className='mb-3'>Register Now</h3>

      <form className='form' onSubmit={formik.handleSubmit}>

        <label className='mb-2 '>Name:</label>
        <input onBlur={formik.handleBlur} className={`form-control mb-3`} type="text" name='name' id='name' onChange={formik.handleChange} value={formik.values.name} />
        {formik.errors.name && formik.touched.name ? <div className='alert alert-danger p-1'>{formik.errors.name}</div> : null}

        <label className='mb-2'>Email:</label>
        <input onBlur={formik.handleBlur} className={`form-control mb-3`} type="email" name='email' id='email' onChange={formik.handleChange} value={formik.values.email} />
        {formik.errors.email && formik.touched.email ? <div className='alert alert-danger p-1'>{formik.errors.email}</div> : null}

        <label className='mb-2'>Phone:</label>
        <input onBlur={formik.handleBlur} className={`form-control mb-3`} type="tel" name='phone' id='phone' onChange={formik.handleChange} value={formik.values.phone} />
        {formik.errors.phone && formik.touched.phone ? <div className='alert alert-danger p-1'>{formik.errors.phone}</div> : null}


        <label className='mb-2'>Password:</label>
        <input onBlur={formik.handleBlur} className={`form-control mb-3`} type="password" name='password' id='password' onChange={formik.handleChange} value={formik.values.password} />
        {formik.errors.password && formik.touched.password ? <div className='alert alert-danger p-1'>{formik.errors.password}</div> : null}

        <label className='mb-2'>Re-Password:</label>
        <input onBlur={formik.handleBlur} className={`form-control mb-3`} type="password" name='repassword' id='repassword' onChange={formik.handleChange} value={formik.values.repassword} />
        {formik.errors.repassword && formik.touched.repassword ? <div className='alert alert-danger p-1'>{formik.errors.repassword}</div> : null}

        {ApiError && (<div className="alert alert-danger">{ApiError}</div>)}

        {isloading?<button  type='button' className={`btn bg-main font-bold text-white`}><i className='fas fa-spinner fa-spin'></i></button>:<button disabled={!(formik.isValid && formik.dirty)} type='submit' className={`btn bg-main font-bold text-white`}>Register</button>}
        
      </form>
    </div>
  </>
}
