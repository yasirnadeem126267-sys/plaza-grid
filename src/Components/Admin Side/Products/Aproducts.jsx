import React from 'react'
import style from './Aproducts.module.css'
import img from './mobile2.jpg'
import AddProduct from './AddProduct'
import { useState } from 'react'
function Aproducts() {
    const [showForm, setShowForm] = useState(false);
    let products=[
        {
            id:1,
            image:{img},
            name:'Mobile',
            category:'Electronics',
            price: 50000,
            stock: 10,
            action:'',
        },
         {
            id:2,
            image:{img},
            name:'Mobile',
            category:'Electronics',
            price: 50000,
            stock: 10,
            action:'',
        },
         {
            id:3,
            image3:{img},
            name:'Mobile',
            category:'Electronics',
            price: 50000,
            stock: 10,
            action:'',
        },
         {
            id:4,
            image4:{img},
            name:'Mobile',
            category:'Electronics',
            price: 50000,
            stock: 10,
            action:'',
        },
         {
            id:5,
            image5:{img},
            name:'Mobile',
            category:'Electronics',
            price: 50000,
            stock: 10,
            action:'',
        },
        {
            id:6,
            image6: {img},
            name:'Mobile',
            category:'Electronics',
            price: 50000,
            stock: 10,
            action:'',
        },
    ]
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
    onClick={() => setShowForm(!showForm)}
  >
    {showForm ? 'Close' : '+Add New Products'}
  </button>
                </div>
            </div>
            {/* Add products form */}
           {showForm && (
  <div className={`${style.AddProduct}`} id="addProduct">
    <AddProduct />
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
                         <option value="kids">Mens</option>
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
                    { products.map((item, value)=>(
                        <tr key={value}>
                        <td>{item.id}</td>
                        <td> <img src={img} alt="" /> </td>
                        <td>{item.name}</td>
                        <td>{item.category}</td>
                        <td>{item.price}</td>
                        <td>{item.stock}</td>
                        <td className='text-nowrap'><button className='btn btn-success'>Edit</button> <button className='btn btn-danger'>Delete</button></td>
                    </tr>))
                    }
                  
                    
                </tbody>
            </table>
        </div>
    
    </>
  )
}

export default Aproducts;