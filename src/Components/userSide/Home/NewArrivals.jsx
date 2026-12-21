import React from "react";
import styles from "./NewArrivals.module.css";
const newProducts = [
  {
    id: 1,
    name: "Men Casual Watch",
    price: "Rs. 2,500",
    image: "./Home/NewArrivals/menCasualWatch.jpg",
  },
  {
    id: 2,
    name: "Wireless Headphones",
    price: "Rs. 3,800",
    image: "./Home/NewArrivals/wirelessHeadphones.jpg",
  },
  {
    id: 3,
    name: "Leather Wallet",
    price: "Rs. 1,200",
    image: "./Home/NewArrivals/latherWallet.jpg",
  },
  {
    id: 4,
    name: "Sports Sneakers",
    price: "Rs. 4,500",
    image: "./Home/NewArrivals/sportSnacker.jpg",
  },
];

const NewArrivals = () => {
  return (
    <section className="py-5 bg-white">
      <div className="container">
        {/* section header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className={`fw-bold mb-0 ${styles.heading}`}>New Arrivals</h3>
          <a href="/products" className={`btn btn-sm ${styles.viewBtn}`}>
            View All
          </a>
        </div>

        {/* products grid */}
        <div className="row g-3">
          {newProducts.map((item) => (
            <div className="col-6 col-md-4 col-lg-3" key={item.id}>
              <div className={`card h-100 border-0 shadow-sm ${styles.productCard}`}>
                <div className="position-relative">
                  <img
                    src={item.image}
                    className={`card-img-top ${styles.cardImg}`}
                    alt={item.name}
                  />
                  <span className={`badge position-absolute top-0 start-0 m-2 ${styles.newBadge}`}>
                    New
                  </span>
                </div>

                {/* card details */}
                <div className="card-body d-flex flex-column">
                  <h6 className="card-title text-dark mb-1">{item.name}</h6>
                  <p className={`fw-bold mb-3 ${styles.priceText}`}>{item.price}</p>
                  <button className={`btn mt-auto w-100 ${styles.cartBtn}`}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
