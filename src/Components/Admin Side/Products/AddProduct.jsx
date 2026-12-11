import style from './Aproducts.module.css'
let AddProduct=()=>{
    return(
        <>
        <div className={`container`}>
            <div className="row">
                <div className="col">
                   
                    <form action="" className='w-25 float-end shadow-lg p-3'>
                         <h5>Enter Product Detail</h5>
                        <label htmlFor="img" className='form-label'>Image</label>
                        <input type="file" id='img' className='form-label'/>
                        <label htmlFor="name">Name</label>
                        <input type="text" placeholder='Enter Product Name' id='name' name='ProductName' className='form-control'/>
                        <label htmlFor="category" className='form-label'>Category</label>
                        <input type="text" placeholder='Enter Category' className='form-control'/>
                        <label htmlFor="price" className='form-label'>Price</label>
                        <input type="text" placeholder='Enter Price' id='price' name='price' className='form-control'/>
                        <label htmlFor="stock" className='form-label'>Stock</label>
                        <input type="text" placeholder='Enter Stock' id='stock' name='stock' className='form-control'/>
                        <button type='submit' className='btn'>Add Product</button>
                    </form>
                </div>
            </div>
        </div>
        </>
    )
}
export default AddProduct;