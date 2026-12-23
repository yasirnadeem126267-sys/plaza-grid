import React, { useState } from "react";
import styles from "./JustForYou.module.css";
const initialItems = [
  {
    id: 1,
    name: "Minimalist Backpack",
    price: "Rs. 2,900",
    rating: "4.6",
    image: "./Home/JustForYou/Backpack.jpg",
  },
  {
    id: 2,
    name: "USB Desk Lamp",
    price: "Rs. 1,650",
    rating: "4.4",
    image: "./Home/JustForYou/deskLamp.jpg",
  },
  {
    id: 3,
    name: "Stainless Bottle",
    price: "Rs. 1,100",
    rating: "4.8",
    image: "./Home/justForYou/stainlessBottle.jpg",
  },
  {
    id: 4,
    name: "Wireless Mouse",
    price: "Rs. 1,850",
    rating: "4.5",
    image: "./Home/JustForYou/stainlessBottle.jpg",
  },
];

const extraItems = [
  {
    id: 5,
    name: "Cotton Hoodie",
    price: "Rs. 3,200",
    rating: "4.7",
    image: "./Home/JustForYou/Cotton.jpg",
  },
  {
    id: 6,
    name: "Power Bank 10k",
    price: "Rs. 3,900",
    rating: "4.3",
    image: "./Home/JustForYou/powerBank.jpg",
  },
];

const JustForYou = () => {
  const [products, setProducts] = useState(initialItems);
  const [loadedMore, setLoadedMore] = useState(false);

  // load extra
  const handleLoadMore = () => {
    setProducts([...products, ...extraItems]);
    setLoadedMore(true);
  };

  return (
    <section className="py-5 bg-white">
      <div className="container">
        {/* section title */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className={`fw-bold mb-0 ${styles.heading}`}>Just For You</h3>
          <span className="text-muted small">Picked for you</span>
        </div>

        {/* product grid */}
        <div className="row g-3">
          {products.map((item) => (
            <div className="col-6 col-md-4 col-lg-3" key={item.id}>
              <div className={`card h-100 border-0 shadow-sm ${styles.cardBox}`}>
                <img
                  src={item.image}
                  alt={item.name}
                  className={`card-img-top ${styles.itemImg}`}
                />
                <div className="card-body d-flex flex-column">
                  <h6 className="card-title text-dark mb-1">{item.name}</h6>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className={`fw-bold ${styles.price}`}>{item.price}</span>
                    <small className="text-muted">★ {item.rating}</small>
                  </div>
                  <button className={`btn mt-auto w-100 ${styles.buyBtn}`}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* load button */}
        {!loadedMore && (
          <div className="text-center mt-4">
            <button
              type="button"
              onClick={handleLoadMore}
              className={`btn px-4 ${styles.moreBtn}`}
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default JustForYou;
