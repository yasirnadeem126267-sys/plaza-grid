import React from "react";
import styles from "./TrustBadges.module.css";

function TrustBadges() {
  return (
    <section className="py-4 bg-light border-top border-bottom">
      <div className="container">
        
        <div className="row g-4 text-center text-md-start">
          
          {/* Box 1: Cash on delivery */}
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="d-flex align-items-center justify-content-center justify-content-md-start">
              <div className={styles.iconBox}>
                <i className="bi bi-cash-coin"></i>
              </div>
              <div className="ms-3">
                <h6 className="fw-bold mb-1 text-dark">Cash on Delivery</h6>
                <p className="text-muted small mb-0">Pay when you receive</p>
              </div>
            </div>
          </div>

          {/* Box 2: Easy return */}
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="d-flex align-items-center justify-content-center justify-content-md-start">
              <div className={styles.iconBox}>
                <i className="bi bi-arrow-repeat"></i>
              </div>
              <div className="ms-3">
                <h6 className="fw-bold mb-1 text-dark">7-Day Easy Return</h6>
                <p className="text-muted small mb-0">Hassle-free exchange</p>
              </div>
            </div>
          </div>

          {/* Box 3: Original products */}
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="d-flex align-items-center justify-content-center justify-content-md-start">
              <div className={styles.iconBox}>
                <i className="bi bi-patch-check"></i>
              </div>
              <div className="ms-3">
                <h6 className="fw-bold mb-1 text-dark">100% Original</h6>
                <p className="text-muted small mb-0">Quality checked items</p>
              </div>
            </div>
          </div>

          {/* Box 4: Fast delivery */}
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="d-flex align-items-center justify-content-center justify-content-md-start">
              <div className={styles.iconBox}>
                <i className="bi bi-truck"></i>
              </div>
              <div className="ms-3">
                <h6 className="fw-bold mb-1 text-dark">Fast Delivery</h6>
                <p className="text-muted small mb-0">All over Pakistan</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default TrustBadges;
