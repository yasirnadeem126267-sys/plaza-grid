import style from './Categories.module.css'
import CategoryForm from './CategoryForm';
import { useState } from 'react';
import { useEffect } from 'react';
import { useRef } from 'react';
let Categories=()=>{
     const [showForm, setShowForm] = useState(false);
  const formRef = useRef(null);
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (formRef.current && !formRef.current.contains(e.target)) {
        setShowForm(false);
      }
    };

    if (showForm) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [showForm]);
    return(
<>
<div className="container mt-2">
    {/* heading row */}
    <div className="row">
        <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6 col-sm-12 col-12">
            <h3>Categories</h3>
            <p>Manage all product categories in your store.</p>
        </div>
        <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6 col-sm-12 col-12">
           <button 
  className={`${style['add-btn']} float-end mt-3`}
  onClick={() => setShowForm(true)}
>
  +Categories
</button>
        </div>
    </div>
    
    {showForm && (
      <div className="my-3" ref={formRef}>
        <CategoryForm />
      </div>
    )}

    {/* 3 boxes row */}
    <div className="row g-4 mt-2">
        {/* Box no 1 */}
        <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-12 col-12">
            <div className={`${style.boxes} shadow d-flex p-3 border rounded`}>
            <li className={`${style['total-categories-icon']} bi bi-tags`} ></li>
            <div className='ms-4'>
                <p className='mb-0'>Total Categories</p>
                <h3>5</h3>
            </div>
         </div>
        </div>
        {/* Box no 2 */}
        <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-12 col-12 ">
            <div className={`${style.boxes} shadow d-flex p-3 border rounded`}>
            <li className={`${style['total-categories-icon']} bi bi-tags`} ></li>
            <div className='ms-4'>
                <p className='mb-0'> Categories in use</p>
                <h3>3</h3>
            </div>
         </div>
        </div>
        {/* Box no 3 */}
        <div className="col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-12 col-12 ">
            <div className={`${style.boxes} shadow d-flex p-3 border rounded`}>
            <li className={`${style['total-categories-icon']} bi bi-tags`} ></li>
            <div className='ms-4'>
                <p className='mb-0'>Avaliable Categories</p>
                <h3>4</h3>
            </div>
         </div>
        </div>
    </div>
    {/* table main div */}
    <div className='mt-4'>
    {/* top data on table */}
    <div className='float-start'>
     <h3> All Categories</h3>
            <p>View and manage your product categories.</p>
            </div>
            <input type="text" placeholder='SearchHolder' className='float-end'/>
    <table className='table'>
        <tbody >
            <tr>
              
                <th>#</th>
                <th>Categories</th>
                <th>Name</th>
                <th>Discrition</th>
                <th>Products</th>
                <th>Status</th>
                <th>action</th>
            </tr>
            
            
{/* row no 1 */}
              <tr>
                <td>#</td>
                <td>Electronics</td>
                <td>Electronic devices and accessories.</td>
                 <td>5</td>
                 <td>Housing</td>
                 <td>Active</td>
                 <td>  
                    <button className='btn btn-secondary'>Edit</button>
                    <button className='btn btn-success'>Delete</button>
                     </td>
              </tr>
                
            {/* row no 2 */}
           <tr>
                <td>#</td>
                <td>Accelaration</td>
                <td>Useful everyday accessories.</td>
                 <td>5</td>
                 <td>Active</td>
                 <td>Active</td>
                 <td>  
                     <button className='btn btn-secondary'>Edit</button>
                    <button className='btn btn-success'>Delete</button>
                     </td>
              </tr>
                {/* tr no 3 */}
                <tr>
                <td>#</td>
                <td>Sports</td>
                <td>Clothing, shoes and fashion items.</td>
                 <td>6</td>
                 <td>products</td>
                 <td>In Active</td>
                 <td>  
                    <button className='btn btn-secondary'>Edit</button>
                    <button className='btn btn-success'>Delete</button>
                     </td>
              </tr>
                {/* row no 4 */}
                <tr>
                <td>#</td>
                <td>Home</td>
                <td>Electronic devices and accessories.</td>
                 <td>3</td>
                 <td>Active</td>
                 <td>Active</td>
                 <td>  
                    <button className='btn btn-secondary'>Edit</button>
                    <button className='btn btn-success'>Delete</button>
                     </td>
              </tr>
                
        </tbody>
    </table>
</div>
</div>
</>
    )
}
export default Categories;