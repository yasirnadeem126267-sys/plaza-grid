import React from 'react'
import style from './Footer.module.css'
import { Link } from 'react-router-dom';
function Footer() {
  return (
    <>
     <footer className={`${style['main-footer']}`}>
    <div className="container">
      <div className={`row g-4 ${style['footer-main']}`}>
        <div className="col-lg-4 col-md-6">
          <p href="#" className={`${style['footer-logo']}`}>
            <i className="bi bi-bag-check-fill" />
            plazaGrid<span>.</span>
          </p>
          <p className={`${style['footer-description']}`}>
            Your trusted online marketplace for quality products, reliable
            sellers, and a better shopping experience.
          </p>
          <div className={`${style['footer-socials']}`}>
            <a href="#" aria-label="Facebook">
              <i className="bi bi-facebook" />
            </a>
            <a href="#" aria-label="Instagram">
              <i className="bi bi-instagram" />
            </a>
            <a href="#" aria-label="Twitter">
              <i className="bi bi-twitter-x" />
            </a>
            <a href="#" aria-label="YouTube">
              <i className="bi bi-youtube" />
            </a>
          </div>
        </div>
        <div className="col-lg-2 col-md-6 col-6">
          <h5 className={`${style['footer-heading']}`}>Quick Links</h5>
          <ul className={`${style['footer-links']}`}>
            <li>
        <Link to='/home'  className={style['footer-linksNew']}>Home</Link>
            </li>
           <li >
        <Link to='products' className={style['footer-linksNew']}>All Products</Link>
           </li>
           <li>
          <Link to=''  className={style['footer-linksNew']}>Categories</Link>
           </li>
           <li>
         <Link to=''  className={style['footer-linksNew']}>Flash Deals</Link>
           </li>
          
           
          </ul>
        </div>
        <div className="col-lg-2 col-md-6 col-6">
          <h5 className={`${style['footer-heading']}`}>Customer Service</h5>
          <ul className={`${style['footer-links']}`}>
            <li>
                 <Link to='/userProfile'  className={style['footer-linksNew']}>My Account</Link>
            </li>
           <li>
           <Link to='/userProfile'  className={style['footer-linksNew']}>My Orders</Link>
           </li>
           <li>
         <Link to='/policies'  className={style['footer-linksNew']}>Track Order</Link>
           </li>
          <li>
             <Link to='/policies'  className={style['footer-linksNew']}></Link>
          </li>
          <li>
         <Link to='/policies'  className={style['footer-linksNew']}></Link>
          </li>
          <li>
       <Link to='/faq'  className={style['footer-linksNew']}>Help Center</Link>
          </li>
          
          </ul>
        </div>
        <div className="col-lg-2 col-md-6 col-6">
          <h5 className={`${style['footer-heading']}`}>For Sellers</h5>
          <ul className={`${style['footer-links']}`}>
            
          <li>
          <Link to=""  className={style['footer-linksNew']}>Open a Shop</Link>
          </li>
          
           <li>
            <Link to="/dashboard"   className={style['footer-linksNew']}>Admin Dashboard</Link>
            </li>
            <li>
           <Link to='faq'  className={style['footer-linksNew']}>Seller Guidelines</Link>
            </li>
          <li>
          <Link to="contact"  className={style['footer-linksNew']}>Contact</Link>
          </li>
           
          </ul>
        </div>
        <div className="col-lg-2 col-md-6 col-6">
          <h5 className={`${style['footer-heading']}`}>Contact Us</h5>
          <ul className={`${style['footer-links']} ${style['footer-contact']}`}>
            <li>
              <i className="bi bi-envelope" />
              <Link to="mailto:yasirnadeem126267@gmail.com"  className={style['footer-linksNew']}>Email Support</Link>
            </li>
            <li>
              <i className="bi bi-telephone" />
              <Link to='tel:+92330936567'  className={style['footer-linksNew']}>Call Support</Link>
            </li>
            <li>
              <i className="bi bi-clock" />
              <span>24/7 Support</span>
            </li>
          </ul>
        </div>
        <a   href='https://wa.me/923305936567' className={` ${style.whattsApp} btn btn-secondary  d-inline w-25 text-center`}>WhattsApp</a>
      </div>
      <div className={`${style['footer-bottom']}`}>
        <p>© 2026 plazaGrid. All rights reserved.</p>
        <div className={`${style['footer-bottom-links']}`}>
          <Link to='/policies'>Privacy Policy</Link>
          <Link to='privacy'>Terms &amp; Conditions</Link>
          <Link to='/policies'>Cookie Policy</Link>
        </div>
      </div>
    </div>
  </footer>

    </>
  )
}

export default Footer;