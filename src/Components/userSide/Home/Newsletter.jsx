import React, { useState } from "react";
import styles from "./Newsletter.module.css";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim() !== "") {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className={`py-4 ${styles.bannerBox}`}>
      <div className="container">
        <div className="row align-items-center g-3">
          {/* left text */}
          <div className="col-12 col-md-6 text-center text-md-start">
            <h4 className="fw-bold text-dark mb-1">Get 10% Off Your First Order</h4>
            <p className="text-muted mb-0">
              Subscribe for latest deals and new arrivals updates.
            </p>
          </div>

          {/* right form */}
          <div className="col-12 col-md-6">
            {submitted ? (
              <div className={`alert mb-0 text-center fw-bold ${styles.successBox}`}>
                Thanks for subscribing! Use code: WELCOME10
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="d-flex gap-2">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className={`btn px-4 fw-bold ${styles.subBtn}`}>
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
