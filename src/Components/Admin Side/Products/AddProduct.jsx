import { useState } from 'react'
import style from './Aproducts.module.css'
let AddProduct=()=>{
    let [value, setValue]=useState({
          img:"",
        name:"",
        category:"",
        price:0,
        stock:0,
    });
     
    let Handler=(e)=>{
        const {name, value}=e.target;
   setValue((prevData)=>({
    ...prevData,
    [name]:value
   }));
    
    }
    console.log(value);
    return(
        <>
        <div className={`container`}>
            <div className="row">
                <div className="col">
                   
                    <form action="" className='w-25 float-end shadow-lg p-3'>
                         <h5>Enter Product Detail</h5>
                        <label htmlFor="img" className='form-label'>Image</label>
                        <input type="file" id='img' className='form-label' name="Img"/>
                        <label htmlFor="name">Name</label>
                        <input type="text" placeholder='Enter Product Name' id='name' name='ProductName' className='form-control' onChange={Handler}/>
                        <label htmlFor="category" className='form-label'>Category</label>
                        <input type="text" placeholder='Enter Category' className='form-control' name="category"  onChange={Handler}/>
                        <label htmlFor="price" className='form-label'>Price</label>
                        <input type="text" placeholder='Enter Price' id='price' name='price' className='form-control'  onChange={Handler}/>
                        <label htmlFor="stock" className='form-label'>Stock</label>
                        <input type="text" placeholder='Enter Stock' id='stock' name='stock' className='form-control'  onChange={Handler}/>
                        <button type='submit' className='btn'>Add Product</button>
                    </form>
                </div>
            </div>
        </div>
        </>
    )
}
export default AddProduct;