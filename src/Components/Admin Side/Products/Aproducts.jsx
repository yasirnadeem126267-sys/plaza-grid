import React from 'react'


import { useContext } from 'react'
import { ProductContext } from '../../../ProductContext'
import style from './Aproducts.module.css'
import img from './mobile2.jpg'
import Form from './Form'
import { useState } from 'react'
function Aproducts(props) {
    const { products } = useContext(ProductContext);
  const {setProducts}= useContext(ProductContext)
    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    //  Handle Delete
   const handleDelete = (idToDelete) => {
  const updated = (props.data || []).filter((item) => item.id !== idToDelete);
  setProducts(updated);
 
};

  return (
    <>
    
        <div className="col-xxl-9 col-xlg-9 col-lg-9 col-md-9 w-100">
            {/* Top div (row 1) */}
            <div className='row m-2'>
                <div className=" col-6">
                    <h3>Manage Products</h3>
                    <p>Add, edit, or remove products from Plazagrid store</p>
                </div>
                {/* Add products div */}
                <div className=" col-6 ">
                    <button 
    type="button" 
    className={`${style['addProducts-btn']} float-end`} 
  
  onClick={() => {
  setEditingProduct(null);
  setShowForm((prev) => !prev);
}}

  
  >
    
    {showForm ? 'Close' : '+Add New Products'}
    
  </button>
                </div>
            </div>
            {/* Add products form */}
          {showForm && (
<div
  className={`${style.AddProduct}`}
  id="addProduct"
  onMouseDown={(e) => {
    if (e.target === e.currentTarget) {
      setShowForm(false);
      setEditingProduct(null);
    }
  }}
>
  <Form
    initialData={editingProduct}
    handle={(productData) => {
      if (editingProduct) {
        const updated = (props.data || []).map((item) =>
          item.id === editingProduct.id
            ? { ...item, ...productData, id: editingProduct.id }
            : item
        );
        setProducts(updated);
       
      } else {
        props.handle(productData);
      }
      setEditingProduct(null);
      setShowForm(false);
    }}
  />
</div>

)}
           
            {/* Search bar and filter (row 2)*/}
            <div className='row border border-1 border-secondary'>
                {/* Input col no 1 */}
                <div className="col-xxl-6 col-xl-6 col-lg-6">
                    {/* wrapper div */}
                    <div className="m-2">
                    <input type="text" placeholder='Search Product By name or Id' className='form-control' />
                    </div>
                </div>
                 {/* Input col no 2 */}
                <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-8 col-sm-6">
                    {/* wrapper div */}
                    <div className='d-flex m-2'>
                    <label htmlFor="category"></label>
                    <select name='category' className='form-select'>
                        <option value="mans" >All Categories</option>
                         <option value="mens">Mens</option>
                        <option value="kids">Kids</option>
                         <option value="woMens">Womens</option>
                          <option value="electronics">Electronics</option>
                           <option value="garments">Garments</option>
                    </select>
                    </div>
                </div>
                 {/* Input col no 3 */}
                <div className="col-xxl-2 col-xl-2 col-lg-2 col-md-4 col-sm-6">
                    {/* Wrapper div */}
                    <div className="m-2">
                      <button className='btn btn-warning w-100'>Filter</button>
                    </div>
                   
                </div>
            </div>

            {/* Table */}
            <table className=' table table-bordered table-hover m-3'>
                <tbody>
                    <tr>
                        <th>ID</th>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th className='text-nowrap' style={{width:"1%"}}>Actions</th>
                    </tr>
                    {
                    products.data?.map((item, value)=>{
                        return(
                        <tr key={value}>
                        <td>{item.id}</td>
                       <td>
  <img
    src={item.img || img}
    alt={item.name}
    style={{ width: "50px", height: "50px", objectFit: "cover" }}
  />
</td>
                        <td>{item.name}</td>
                        <td>{item.category}</td>
                        <td>{item.price}</td>
                        <td>{item.stock}</td>
                        <td className='text-nowrap'><button className='btn btn-success'  onClick={() => {
    setEditingProduct(item);
    setShowForm(true);
  }}>Edit</button> <button className='btn btn-danger'  type="button"
  onClick={() => handleDelete(item.id)}>Delete</button></td>
                    </tr>)
                    })
                    }
                  
                    
                </tbody>
            </table>
        </div>
    
    </>
  )
}

export default Aproducts;
