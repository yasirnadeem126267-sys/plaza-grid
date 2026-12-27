import React, { useState } from 'react';
import styles from './CategoryForm.module.css';
function CategoryForm() {
  const [categoryName, setCategoryName] = useState('');
  const [parentCategory, setParentCategory] = useState('');
  const [description, setDescription] = useState('');
  const [productsCount, setProductsCount] = useState('');
  const [status, setStatus] = useState('Active');
  const [actionType, setActionType] = useState('Publish Now');
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      categoryName,
      parentCategory,
      description,
      productsCount,
      status,
      actionType,
    });
   
  };
  const handleReset = () => {
    setCategoryName('');
    setParentCategory('');
    setDescription('');
    setProductsCount('');
    setStatus('Active');
    setActionType('Publish Now');
  };

  return (
   <div className="row justify-content-center">
      <div className="row justify-content-center">
        <div className="col-lg-8 col-md-10">
          
          {/* Main White Card */}
          <div className={`card shadow-sm border-0 ${styles.formCard}`}>
            
            {/* Top Orange Header */}
            <div className={`card-header py-3 ${styles.cardHeader}`}>
              <h4 className="mb-0 fw-bold">Plaza Grid - Add New Category</h4>
              <small className="text-white-50">Manage your store categories easily</small>
            </div>

            <div className="card-body p-4 bg-white">
              <form onSubmit={handleSubmit}>
                
                {/* Row 1: Category Name & Parent Category */}
                <div className="row mb-3">
                  <div className="col-md-6 mb-3 mb-md-0">
                    <label className="form-label fw-semibold">Category Name</label>
                    <input
                      type="text"
                      className={`form-control ${styles.customInput}`}
                      placeholder="e.g. Men's Fashion"
                      value={categoryName}
                      onChange={(e) => setCategoryName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Main Category</label>
                    <select
                      className={`form-select ${styles.customInput}`}
                      value={parentCategory}
                      onChange={(e) => setParentCategory(e.target.value)}
                    >
                      <option value="">Select Category Type</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Clothing">Clothing & Apparel</option>
                      <option value="Home">Home & Kitchen</option>
                      <option value="Accessories">Accessories</option>
                    </select>
                  </div>
                </div>
                {/* Row 2: Products Count & Status */}
                <div className="row mb-3">
                  <div className="col-md-6 mb-3 mb-md-0">
                    <label className="form-label fw-semibold">Initial Products Count</label>
                    <input
                      type="number"
                      className={`form-control ${styles.customInput}`}
                      placeholder="e.g. 25"
                      min="0"
                      value={productsCount}
                      onChange={(e) => setProductsCount(e.target.value)}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Status</label>
                    <select
                      className={`form-select ${styles.customInput}`}
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      <option value="Active">Active (Visible on Store)</option>
                      <option value="Inactive">Inactive (Hidden)</option>
                      <option value="Draft">Draft</option>
                    </select>
                  </div>
                </div>

                {/* Row 3: Action Option */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Quick Action</label>
                  <select
                    className={`form-select ${styles.customInput}`}
                    value={actionType}
                    onChange={(e) => setActionType(e.target.value)}
                  >
                    <option value="Publish Now">Publish Now</option>
                    <option value="Feature on Homepage">Feature on Homepage</option>
                    <option value="Schedule Later">Save for Later Review</option>
                  </select>
                </div>

                {/* Row 4: Description */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">Description</label>
                  <textarea
                    className={`form-control ${styles.customInput}`}
                    rows="3"
                    placeholder="Write short details about this category..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  ></textarea>
                </div>

                {/* Form Buttons */}
                <div className="d-flex justify-content-end gap-2 border-top pt-3">
                  <button
                    type="button"
                    className="btn btn-outline-secondary px-4"
                    onClick={handleReset}
                  >
                    Reset
                  </button>
                  <button
                    type="submit"
                    className={`btn px-4 fw-semibold ${styles.orangeBtn}`}
                  >
                    Save Category
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
export default CategoryForm;