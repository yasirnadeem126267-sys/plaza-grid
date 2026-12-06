import React from "react";
import styles from "./Inventory.module.css";

const Inventory = () => {
  const inventoryData = [
    { id: 1, sku: "TS-101", name: "Cotton T-Shirt", category: "Mens", stock: 45, status: "In Stock" },
    { id: 2, sku: "JN-204", name: "Denim Jeans", category: "Mens", stock: 4, status: "Low Stock" },
    { id: 3, sku: "KR-305", name: "Summer Kurti", category: "Womens", stock: 0, status: "Out of Stock" },
    { id: 4, sku: "EL-410", name: "Wireless Earbuds", category: "Electronics", stock: 18, status: "In Stock" },
  ];

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">Inventory</h4>
        <span className="text-muted">Total Products: {inventoryData.length}</span>
      </div>

      <div className="card">
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>SKU</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Status</th>
                <th className={styles.actionCol}>Action</th>
              </tr>
            </thead>
            <tbody>
              {inventoryData.map((item) => (
                <tr key={item.id}>
                  <td>{item.sku}</td>
                  <td>{item.name}</td>
                  <td>{item.category}</td>
                  <td>{item.stock}</td>
                  <td>
                    <span
                      className={`badge ${
                        item.stock === 0
                          ? "bg-danger"
                          : item.stock <= 5
                          ? "bg-warning text-dark"
                          : "bg-success"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <div className="d-flex gap-2">
                      <button className="btn btn-sm btn-outline-primary">Edit</button>
                      <button className="btn btn-sm btn-outline-danger">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Inventory;
