import React, { useState } from "react";
import styles from "./Customer.module.css";

function Customers() {
  const [customers] = useState([
    {
      id: "USR-101",
      name: "Ahmed Raza",
      email: "ahmed.raza@gmail.com",
      phone: "0300-1234567",
      password: "••••••••",
      confirmPassword: "••••••••",
    },
    {
      id: "USR-102",
      name: "Sara Khan",
      email: "sara.khan@gmail.com",
      phone: "0321-7654321",
      password: "••••••••",
      confirmPassword: "••••••••",
    },
    {
      id: "USR-103",
      name: "Usman Tariq",
      email: "usman.tariq@yahoo.com",
      phone: "0333-9876543",
      password: "••••••••",
      confirmPassword: "••••••••",
    },
    {
      id: "USR-104",
      name: "Ayesha Malik",
      email: "ayesha.malik@gmail.com",
      phone: "0345-4567890",
      password: "••••••••",
      confirmPassword: "••••••••",
    },
  ]);

  return (
    <div className="container-fluid py-4 bg-white">
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold text-dark mb-1">Registered Customers</h4>
          <p className="text-muted small mb-0">
            Users who signed up on Plazagrid
          </p>
        </div>
        <span className={`badge px-3 py-2 rounded-pill ${styles.Badge}`}>
          Total Users: {customers.length}
        </span>
      </div>

      {/* Customers Table Card */}
      <div className="card border shadow-sm rounded-3">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className={styles.tableHeader}>
                <tr>
                  <th className="ps-3">ID</th>
                  <th>Customer Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Password</th>
                  <th>Confirm Password</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((user) => (
                  <tr key={user.id}>
                    <td className="ps-3 fw-semibold text-dark">{user.id}</td>
                    <td>{user.name}</td>
                    <td className="text-muted">{user.email}</td>
                    <td>{user.phone}</td>
                    <td>{user.password}</td>
                    <td>{user.confirmPassword}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Customers;
