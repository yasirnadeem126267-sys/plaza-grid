import style from './TrendingProducts.module.css'
let TrendingProducts=()=>{
    return(
        <>
        {/* Top text div */}
        <div className={`${style.wrapper} container`}>

        
        
          <span>Top Picks For You</span> 
          <h2>Best Sellers & Trending</h2>
          <p className='lead'>Most popular products loved by our customers</p>
          {/* Items Row */}
          <div className="row">
            {/* Col no 1 */}
            <div className="col-xxl-3 col-xl-3 col-lg-3 col-md-6 col-sm-12">
              <div className={`${style['card-length']} card`}>
  <img src="/Home/TrendingProducts/watch.jpg" className="card-img-top" alt="..."/>
  <div className="card-body">
    <p>Electronics</p>
    <h6 className="card-title">Ultra Series 9 Smart Watch</h6>
    <p className="card-text">
         <i className={` ${style.rating} bi bi-star-fill`}></i>
          <i className={` ${style.rating} bi bi-star-fill`}></i>
           <i className={` ${style.rating} bi bi-star-fill`}></i>
            <i className={` ${style.rating} bi bi-star-fill`}></i>
             <i className={` ${style.rating} bi bi-star-half`}></i> <span>(79)</span>
                 
    </p>
    <b className='d-block'>RS: 4500</b>
    <a href="#" className={`${style.cardBtn} btn w-75 ms-4`}>Add to Card</a>
  </div>
</div>
            </div>
            {/* Col no 2 */}
            <div className="col-xxl-3 col-xl-3 col-lg-3 col-md-6 col-sm-12">
                <div className={`${style['card-length']} card`}>
  <img src="/Home/TrendingProducts/headphones.jpg" className="card-img-top" alt="..." height={255}/>
  <div className="card-body">
    <p>Audio</p>
    <h6 className="card-title">pro ANC wireless headphones</h6>
    <p className="card-text">
         <i className={` ${style.rating} bi bi-star-fill`}></i>
          <i className={` ${style.rating} bi bi-star-fill`}></i>
           <i className={` ${style.rating} bi bi-star-fill`}></i>
            <i className={` ${style.rating} bi bi-star-fill`}></i>
             <i className={` ${style.rating} bi bi-star-fill`}></i> <span>(89)</span>
                 
    </p>
    <b className='d-block'>RS: 3000</b>
    <a href="#" className={`${style.cardBtn} btn w-75 ms-4`}>Add to Card</a>
  </div>
</div>
            </div>
            {/* Col no 3 */}
            <div className="col-xxl-3 col-xl-3 col-lg-3 col-md-6 col-sm-12">
                <div className={`${style['card-length']} card`}>
  <img src="/Home/TrendingProducts/shoes.jpg" className="card-img-top" alt="..."/>
  <div className="card-body">
    <p>Footwear</p>
    <h6 className="card-title">Men's Air Cushion Sneakers</h6>
    <p className="card-text">
         <i className={` ${style.rating} bi bi-star-fill`}></i>
          <i className={` ${style.rating} bi bi-star-fill`}></i>
           <i className={` ${style.rating} bi bi-star-fill`}></i>
            <i className={` ${style.rating} bi bi-star-fill`}></i>
             <i className={` ${style.rating} bi bi-star-`}></i> <span>(48)</span>
                 
    </p>
    <b className='d-block'>RS: 6000</b>
    <a href="#" className={`${style.cardBtn} btn w-75 ms-4`}>Add to Card</a>
  </div>
</div>
            </div>
            {/* Col no 4 */}
            <div className="col-xxl-3 col-xl-3 col-lg-3 col-md-6 col-sm-12">
                <div className={`${style['card-length']} card`}>
  <img src="/Home/TrendingProducts/mouse.jpg" className="card-img-top" alt="..."/>
  <div className="card-body">
    <p>Technology</p>
    <h6 className="card-title">Ultra wireless Del mouse</h6>
    <p className="card-text">
         <i className={` ${style.rating} bi bi-star-fill`}></i>
          <i className={` ${style.rating} bi bi-star-fill`}></i>
           <i className={` ${style.rating} bi bi-star-fill`}></i>
            <i className={` ${style.rating} bi bi-star-fill`}></i>
             <i className={` ${style.rating} bi bi-star-half`}></i> <span>(80)</span>
                 
    </p>
    <b className='d-block'>RS: 2000</b>
    <a href="#" className={`${style.cardBtn} btn w-75 ms-4`}>Add to Card</a>
  </div>
</div>
            </div>
          </div>
        </div>
        </>
    )
}
export default TrendingProducts;