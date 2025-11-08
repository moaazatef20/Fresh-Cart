import React from 'react';
import styles from './Footer.module.css';


import amazonPayLogo from '../../assets/logo/Amazon_Pay-Logo.wine.png'; 
import amexLogo from '../../assets/logo/png-transparent-amex-payment-method-icon.png';
import mastercardLogo from '../../assets/logo/mastercard-old-3.svg';
import paypalLogo from '../../assets/logo/paypal-logo-png.png';
import appStoreLogo from '../../assets/logo/apple-store-logo.png';
import googlePlayLogo from '../../assets/logo/524-5245417_download-on-play-store-hd-png-download.png';

export default function Footer() {
  return (
    <footer className='bg-body-tertiary py-5 mt-auto'>
      <div className='container'>
        <h3 className='h4'>Get the FreshCart app</h3>
        <p className='text-muted'>We will send you a link, open it on your phone to download the app.</p>
        
        <div className="input-group mb-3 w-75">
          <input 
            type="email" 
            className="form-control" 
            placeholder="Email.." 
            aria-label="Email Address" 
            aria-describedby="button-addon2" 
          />
          <button 
            className="btn bg-main text-white mx-5" 
            type="button" 
            id="button-addon2"
          >
            Share App Link
          </button>
        </div>

        <hr className='my-4' />

        <div className="row align-items-center">
          <div className="col-md-6">
            <span>Payment Partners</span>
            <img src={amazonPayLogo} alt="Amazon Pay" className='ms-2' style={{height: '25px'}} />
            <img src={amexLogo} alt="American Express" className='ms-2' style={{height: '25px'}} />
            <img src={mastercardLogo} alt="Mastercard" className='ms-2' style={{height: '25px'}} />
            <img src={paypalLogo} alt="PayPal" className='ms-2' style={{height: '25px'}} />
          </div>

          <div className="col-md-6 d-flex align-items-center justify-content-end">
            <span>Get deliveries with FreshCart</span>
            <a href="#" className="ms-2">
              <img src={appStoreLogo} alt="App Store" style={{height: '40px'}} />
            </a>
            <a href="#" className="ms-2">
              <img src={googlePlayLogo} alt="Google Play" style={{height: '40px'}} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}