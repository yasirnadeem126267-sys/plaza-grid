import React, { useState, useContext } from 'react';
import style from './TopSearch.module.css';
import { Link } from 'react-router-dom';
import { DataContext } from './DataContext'; 
import video1 from '../../assets/video1.mp4';
function TopSearch() {
  const [table, setTable] = useState(false);
  const { sharedData } = useContext(DataContext);
  const { cartItems = [], quantities = [], increaseQty, decreaseQty } = sharedData || {};
 const handleContainerBlur = (e) => {
   
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setTable(false);
     
    }
  };
  return (
    <>
      {/*Topbar start*/}
      <div className={`${style['top-bar']} `}>
        <div   className="container">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <span>
                <i className="bi bi-truck" />
                Free Delivery on Orders Over Rs. 3000
              </span>
            </div>
            <div className={`${style['top-links']}`}>
              <a href="#">Track Order</a>
              <a href="#">Help &amp; Support</a>
            </div>
          </div>
        </div>
      </div>
      {/*Topbar end*/}

      {/*Navbar start*/}
      <nav>
        <div className={`navbar navbar-expand-lg ${style['main-navbar']}`}>
          <div className="container">
            {/* LOGO */}
            <img src="logo.png" alt="" id={style.logos} />
            <a className={`${style['navbar-brand']} ${style.logo} navbar-brand`} href="#">
              Plaza<span>grid</span>
            </a>

            {/* MOBILE TOGGLE */}
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#mainNavbar"
            >
            </button>

            <div className="collapse navbar-collapse" id="mainNavbar">
              {/* CATEGORIES BUTTON */}
              <button className={`${style['category-btn']} ms-lg-4`} data-bs-toggle="collapse" data-bs-target="#categories" type='button'>
                <i className="bi bi-grid" />
                Categories
              </button>
              {/* Categories items div */}
              <div id='categories' className={`${style.catList} collapse`} >
                <ul>
                  <li data-bs-toggle="collapse" data-bs-target="#subElectronics"><a href="">Electronics & Gadgets</a>
                  </li>
                    <li data-bs-toggle="collapse" data-bs-target="#subMen"> Men's Fashion</li>
                  <li data-bs-toggle="collapse" data-bs-target="#subWomen"><a href="">Women's Fashion</a></li>
                  <li data-bs-toggle="collapse" data-bs-target="#subKitchen"><a href="">Home & Kitchen</a></li>
                  <li data-bs-toggle="collapse" data-bs-target="#subBuHealth"><a href="">Health & Beauty</a> </li>
                  <li data-bs-toggle="collapse" data-bs-target="#subKids"><a href="">Kids & Toys</a></li>
                  <li ><a href="">Sports & Fitness</a></li>
                  <li><a href="">Deals</a></li>
                  <li><a href="">Stationary</a></li>
                  <li><a href="">Luggage</a></li>
                </ul>
              </div>
              {/* Sub Categories */}
              <div>
                {/* 1. Electronics & Gadgets */}
                <ul id='subElectronics' className={` ${style.subCategories} collapse`}>
                  <li> <a href="">Smartphones & Tablets</a></li>
                  <li><a href="">Laptops & Computers</a></li>
                  <li><a href="">Smartwatches & Wearables</a></li>
                  <li><a href="">Headphones, Earbuds & Speakers</a></li>
                  <li><a href="">Chargers, Cables & Power Banks</a></li>
                  <li><a href="">Cameras & Accessories</a></li>
                </ul>
                {/* Men's Fashion */}
                 <ul id='subMen' className={` ${style.subCategories} collapse`}>
                  <li> <a href="">T-Shirts & Polo Shirts</a></li>
                  <li><a href="">Casual & Formal Shirts</a></li>
                  <li><a href="">Jeans, Trousers & Chinos</a></li>
                  <li><a href="">Eastern Wear (Shalwar Kameez & Kurtas)</a></li>
                  <li><a href="">Men's Shoes (Sneakers, Formal, Sandals)</a></li>
                  <li><a href="">• Watches, Wallets & Belts</a></li>
                </ul>
                {/* 3. Women's Fashion */}
                 <ul id='subWomen' className={` ${style.subCategories} collapse`}>
                  <li> <a href="">Unstitched & Stitched Suits</a></li>
                  <li><a href="">Kurtis & Tops</a></li>
                  <li><a href="">Women's Footwear</a></li>
                  <li><a href="">• Handbags, Clutches & Jewelry</a></li>
                </ul>
                {/* 4. Home & Kitchen */}
                 <ul id='subKitchen' className={` ${style.subCategories} collapse`}>
                  <li> <a href="">Kitchen Appliances (Blenders, Air Fryers, Kettles)</a></li>
                  <li><a href="">Cookware & Dining Sets</a></li>
                  <li><a href="">Storage & Organizers</a></li>
                  <li><a href="">Bedding, Cushions & Curtains</a></li>
                  <li><a href="">Home Decor & Lighting</a></li>
                  <li><a href=""> Cleaning & Laundry Supplies</a></li>
                </ul>
                {/* 5. Health & Beauty */}
                <ul id='subBuHealth' className={` ${style.subCategories} collapse`}>
                  <li> <a href="">Skincare</a></li>
                  <li><a href="">Haircare & Styling Tools</a></li>
                  <li><a href="">Makeup & Cosmetics</a></li>
                  <li><a href="">Perfumes & Fragrances</a></li>
                  <li><a href="">Personal Care & Grooming (Trimmers, Shavers)</a></li>
                  <li><a href="">Health Monitors & Supplements</a></li>
                </ul>
                {/* 6. Kids & Toys */}
                 <ul id='subKids' className={` ${style.subCategories} collapse`}>
                  <li> <a href="">Boys' Clothing & Shoes</a></li>
                  <li><a href="">Girls' Clothing & Shoes</a></li>
                  <li><a href="">Baby Care & Diapers</a></li>
                  <li><a href="">Action Figures & Dolls</a></li>
                  <li><a href="">Educational & STEM Toys</a></li>
                  <li><a href="">Remote Control & Outdoor Toys</a></li>
                </ul>
              </div>
              {/* SEARCH */}
              <form className={`${style['search-box']} mx-lg-4 my-3 my-lg-0`}>
                <input
                  type="search"
                  placeholder="Search for products..."
                  id="searchInput"
                />
                <button type="button" id="searchBtn">
                  <i className="bi bi-search" />
                </button>
              </form>

              {/* RIGHT SIDE */}
              <div className={`${style['nav-actions']} ms-lg-auto d-flex `} tabIndex={0} onBlur={handleContainerBlur}>
                <div>
                  <Link to="/signIn" className="btn btn-success">
                    Sign In
                  </Link>
                </div>

                {/* CART BUTTON */}
                <button
                  type="button"
                  className={`${style['nav-action']} cart-link d-flex btn`}
                  id="cart"
                  onClick={() => setTable(!table)}
                >
                  <div>
                    <small>Your</small>
                    <strong>Cart</strong>
                  </div>
                  <i className="bi bi-cart3" />
                  <span className={`${style['cart-count']}`} id="cartCount">
                    {cartItems.length}
                  </span>
                </button>
               <video
                          src={video1}
                           autoPlay
                          muted
                          loop
                          width="15%"
                          height="90px"
                          controls=""
                         
                        />
               {/* CART DROPDOWN */}
{table && (
  <div className={style['cart-dropdown']}>
    {/* Header */}
    <div className={style['cart-header']}>
      <span>Shopping Cart</span>
      <span className="badge bg-warning text-dark">{cartItems.length} Items</span>
    </div>

    {/* Scrollable*/}
    <div className={style['cart-body']}>
      <table className={`table table-hover ${style['cart-table']}`}>
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th className="text-center">Qty</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.length === 0 ? (
            <tr>
              <td colSpan="3" className="text-center py-4 text-muted">
                <i className="bi bi-cart-x fs-3 d-block mb-1"></i>
                Your cart is empty
              </td>
            </tr>
          ) : (
            cartItems.map((item, index) => (
              <tr key={item.id}>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <img
                      src={item.img}
                      alt={item.name}
                      className={style['cart-img']}
                    />
                    <span className="fw-medium text-truncate" style={{ maxWidth: '110px' }}>
                      {item.name}
                    </span>
                  </div>
                </td>
                <td className="fw-semibold text-dark">Rs. {item.price}</td>
                <td className="text-center">
                  <div className={style['qty-box']}>
                    <button
                      type="button"
                      className={style['qty-btn']}
                      onClick={() => decreaseQty(index, item.id)}
                    >
                      -
                    </button>
                    <span className={style['qty-value']}>{quantities[index]}</span>
                    <button
                      type="button"
                      className={style['qty-btn']}
                      onClick={() => increaseQty(index)}
                    >
                      +
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>

   
    {cartItems.length > 0 && (
      <div className={style['cart-footer']}>
        <Link to="/cart" className={`btn ${style['checkout-btn']}`} onClick={() => setTable(false)}>
          Proceed to Checkout
        </Link>
      </div>
    )}
  </div>
)}

              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default TopSearch;
