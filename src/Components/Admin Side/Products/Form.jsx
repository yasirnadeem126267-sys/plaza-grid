import { useState } from 'react';

let Form = (props) => {
  const [data, senData] = useState({
    img: "",
    name: "",
    category: "",
    price: 0,
    stock: 14,
  });

  const Extra = ((e) => {
    const { name, value } = e.target;
    senData({ ...data, [name]: value });
  });

  const handleForm = (e) => {
    e.preventDefault();
    props.handle(data);
    senData({ img: "", name: "", category: "", price: "", stock: "" });
  };

  return (
    <>
      <div className={`container`}>
        <div className="row">
          <div className="col">
            <form className='w-25 float-end shadow-lg p-3' onSubmit={handleForm}>
              <h5>Enter Product Detail</h5>
              <label htmlFor="img" className='form-label'>Image</label>
              <input type="file" id='img' className='form-label' name="img" onChange={Extra} />
              <label htmlFor="name">Name</label>
              <input type="text" placeholder='Enter Product Name' id='name' name='name' value={data.name} className='form-control' onChange={Extra} />
              <label htmlFor="category" className='form-label'>Category</label>
              <input type="text" placeholder='Enter Category' className='form-control' name="category" value={data.category} onChange={Extra} />
              <label htmlFor="price" className='form-label'>Price</label>
              <input type="text" placeholder='Enter Price' id='price' name='price' value={data.price} className='form-control' onChange={Extra} />
              <label htmlFor="stock" className='form-label'>Stock</label>
              <input type="text" placeholder='Enter Stock' id='stock' name='stock' value={data.stock} className='form-control' onChange={Extra} />
              <button type='submit' className='btn'>Add Product</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Form;
