import React, { useContext, useState, useEffect } from 'react';
import styles from './CategoryForm.module.css';
import { CategoryContext } from '../../../CategoryContext';
function CategoryForm(props) {
  const {setCategory}= useContext(CategoryContext);
  const {category}= useContext(CategoryContext)
  const [formData, setFormData] = useState({
    categoryName: '',         
    mainCategory: '',   
    productCount:'', 
    slug:'',
    status:'',
    quickAction:'',
    description:'',
   
  });
useEffect(() => {
  if (props.editItem) {
    setFormData(props.editItem);
  } else {
    setFormData({
      categoryName: '',
      mainCategory: '',
      productCount: '',
      slug: '',
      status: 'Active',
      quickAction: '',
      description: '',
    });
  }
}, [props.editItem]);

  const generateSlug = (text) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-');
  };
   const handleChange = (e) => {
    const { name, value } = e.target;
     if (name === 'categoryName') {
      setFormData((prev) => ({
        ...prev,
        categoryName: value,
        slug: generateSlug(value),
      }));
    } else if (name === 'slug') {
      setFormData((prev) => ({
        ...prev,
        slug: generateSlug(value),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
    
 
  };
  const handleSubmit = (e) => {
    e.preventDefault();
     if (props.editItem) {
    props.editSave(props.editItem.id, formData);
  } else{
     setCategory((prev) => [
      ...(prev || []),
      { ...formData, id: Date.now() },
    ]);
    if (props.setShowForm) props.setShowForm(false);
  }
   setFormData({
     categoryName: '',         
    mainCategory: '',   
    productCount:'', 
    slug:'',
    status:'Active',
    quickAction:'',
    description:'',
   })
   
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
              <form onSubmit={handleSubmit} >
                {/* Row 1: Category Name & Parent Category */}
                <div className="row mb-3">
                  <div className="col-md-6 mb-3 mb-md-0">
                    <label className="form-label fw-semibold">Category Name</label>
                    <input
                      type="text"
                      className={`form-control ${styles.customInput}`}
                      placeholder="e.g. Men's Fashion"
                      value={formData.categoryName}
                      onChange={handleChange}
                      required
                      name='categoryName'
                    />
                  </div>

                  <div className="col-md-6">
                    
                    <label className="form-label fw-semibold">Main Category</label>
                    <select
                      className={`form-select ${styles.customInput}`}
                      value={formData.mainCategory}
                       onChange={handleChange}
                       name='mainCategory'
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
                      value={formData.productCount}
                      onChange={handleChange}
                      name='productCount'
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Status</label>
                    <select
                      className={`form-select ${styles.customInput}`}
                      value={formData.status}
                      onChange={handleChange}
                      name='status'
                    >
                      <option value="Active">Active (Visible on Store)</option>
                      <option value="Inactive">Inactive (Hidden)</option>
                      <option value="Draft">Draft</option>
                    </select>
                  </div>
                </div>

                {/* Row 3: Action Option */}
                <div className="mb-3">
                   <label className="form-label fw-semibold">Slug (URL)</label>
                  <input
                    type="text"
                    className={`form-control ${styles.customInput}`}
                    placeholder="e.g. mens-fashion"
                    value={formData.slug}
                    onChange={handleChange}
                    required
                    name="slug"
                  />
                </div>

                {/* Row 4: Description */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">Description</label>
                  <textarea
                    className={`form-control ${styles.customInput}`}
                    rows="3"
                    placeholder="Write short details about this category..."
                    value={formData.description}
                    onChange={handleChange}
                    name='description'
                  ></textarea>
                </div>

                {/* Form Buttons */}
                <div className="d-flex justify-content-end gap-2 border-top pt-3">
                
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