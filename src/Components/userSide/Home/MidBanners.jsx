import React from "react";
import styles from "./MidBanners.module.css";

const MidBanners = () => {
  return (
    <section className="py-4 bg-white">
      <div className="container">
        <div className="row g-3">
          {/* left banner */}
          <div className="col-12 col-md-6">
            <div className={`p-4 rounded d-flex align-items-center justify-content-between h-100 ${styles.orangeBanner}`}>
              <div>
                <span className="badge bg-white text-dark mb-2">Limited Offer</span>
                <h4 className="fw-bold text-white mb-1">Mega Electronics Sale</h4>
                <p className="text-white mb-3">Flat 30% off on smart watches and audio</p>
                <a href="/electronics" className={`btn btn-sm fw-bold ${styles.whiteBtn}`}>
                  Shop Now
                </a>
              </div>
              <img
                src="./Home/TrendingProducts/headphones.jpg"
                alt="Electronics"
                className={`img-fluid rounded ms-3 d-none d-sm-block ${styles.bannerImg}`}
              />
            </div>
          </div>

          {/* right banner */}
          <div className="col-12 col-md-6">
            <div className={`p-4 rounded d-flex align-items-center justify-content-between h-100 ${styles.lightBanner}`}>
              <div>
                <span className={`badge mb-2 ${styles.orangeBadge}`}>New Season</span>
                <h4 className="fw-bold text-dark mb-1">Men Winter Collection</h4>
                <p className="text-muted mb-3">Upgrade your style with latest jackets</p>
                <a href="/mens" className={`btn btn-sm fw-bold ${styles.orangeBtn}`}>
                  Explore Now
                </a>
              </div>
              <img
                src="./Home/manJacket.jpg"
                alt="Mens Collection"
                className={`img-fluid rounded ms-3 d-none d-sm-block ${styles.bannerImg}`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MidBanners;
