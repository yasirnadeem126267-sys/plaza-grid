import React, { useContext } from "react";
import styles from "./Inventory.module.css";
import { CategoryContext } from "../../../CategoryContext";
import { useState } from "react";
const Inventory = () => {
  const {category}= useContext(CategoryContext)
   const {setCategory}= useContext(CategoryContext)
   const [editId, setEditId] = useState(null);
const [editStock, setEditStock] = useState(0);
const handleDelete = (id) => {
  setCategory(category.filter((item) => item.id !== id));
};

const handleEdit = (item) => {
  setEditId(item.id);
  setEditStock(item.stock || 0);
};
  const handleSave = (id) => {
  const updatedStock = Number(editStock);
  setCategory(
    category.map((item) =>
      item.id === id
        ? {
            ...item,
            stock: updatedStock,
            status: updatedStock === 0 ? "Out of Stock" : updatedStock <= 5 ? "Low Stock" : "In Stock",
          }
        : item
    )
  );
  setEditId(null);
};

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">Inventory</h4>
        <span className="text-muted">Total Products: {category.length}</span>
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
              {category.map((item) => (
                <tr key={item.id}>
                  <td>{item.sku}</td>
                  <td>{item.categoryName}</td>
                  <td>{item.category}</td>
                  <td>
  {editId === item.id ? (
    <input
      type="number"
      className="form-control form-control-sm"
      style={{ width: "80px" }}
      value={editStock}
      onChange={(e) => setEditStock(e.target.value)}
    />
  ) : (
    item.stock
  )}
</td>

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
                      {editId === item.id ? (
      <button className="btn btn-sm btn-success" onClick={() => handleSave(item.id)}>
        Save
      </button>
    ) : (
                      <button className="btn btn-sm btn-outline-primary" onClick={() => handleEdit(item)}>Edit</button>
    )}
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(item.id)}>Delete</button>
    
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
