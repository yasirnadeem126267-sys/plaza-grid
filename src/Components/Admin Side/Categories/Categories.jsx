import style from './Categories.module.css'
import CategoryForm from './CategoryForm';
import { useContext, useState } from 'react';
import { useEffect } from 'react';
import { useRef } from 'react';
import { CategoryContext } from '../../../CategoryContext';
let Categories=()=>{
    
  const {category}= useContext(CategoryContext)
  const {setCategory}=useContext(CategoryContext)
     const [showForm, setShowForm] = useState(false);
     const [editItem, setEditItem]=useState();
  const formRef = useRef(null);
  const handleDelete = (idToDelete) => {
    
  const updated = (category || []).filter((item) => item.id !== idToDelete);
  setCategory(updated);
 
};
const handleEdit = (item) => {
setEditItem(item);
 setShowForm(true);
}

const editSave = (idToEdit, updatedData) => {
  const edit = (category || []).map((item) => {
    if (item.id === idToEdit) {
      return { ...item, ...updatedData };
    }
    return item;
  });

  setCategory(edit);
  setEditItem(null);
  setShowForm(false);
};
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
  onClick={() => {setShowForm(true);
    setEditItem(null)
  }
  }
>
  +Categories
</button>
        </div>
    </div>
    
    {showForm && (
      <div className="my-3" ref={formRef}>
        <CategoryForm  editSave={editSave} editItem={editItem} setShowForm={setShowForm} />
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
                <th>Category Name</th>
                <th>Main Category</th>
                <th>Initial Products Count</th>
                <th>Status</th>
                <th>Slug(URL)</th>
                <th>Description</th>
            </tr>
             { category.map((item,index)=>{
              return(
             <tr>
              
                <td>{index + 1}</td>
                    <td>{item.categoryName}</td>
                    <td>{item.mainCategory}</td>
                    <td>{item.productCount}</td>
                    <td>{item.status}</td>
                    <td>{item.slug}</td>
                    <td>{item.description}</td>
                    
                     <td>  
                    <button className='btn btn-secondary'  onClick={() => handleEdit(item)} >Edit</button>
                    <button className='btn btn-success' onClick={() => handleDelete(item.id)}>Delete</button>
                     </td>
               
              </tr>
              
              )
            }
            )
             }
                
            
             
                
        </tbody>
    </table>
  
</div>
</div>
</>
    )
}
export default Categories;