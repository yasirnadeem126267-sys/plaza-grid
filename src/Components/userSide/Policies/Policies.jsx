import style from './Policies.module.css'
import { Link } from 'react-router-dom';
let Policies=()=>{
    return(
        <>
        <div className="container">
            {/* Top banner */}
            <div className={` ${style['top-banner']}  text-center px-3 justify-content-center pt-5`}>
                <span  style={{color:"orangered"}} className='h6'>CUSTOMER INFORMATION</span> 
                <p className='display-6 fw-bold'>Shipping <span style={{color:"orangered"}}>& Delivery Policy</span></p>
                <p className='lead'>Everything you need to know about how your plazaGrid orders are delivered.</p>
            </div>
       
        {/* Boxes */}
        <div className='row'>
            {/* col no 1 */}
         <div className="col-xxl-7 col-xl-7 col-lg-7 col-md-12 col-sm-12">
            {/* Box 1 */}
            <div className={`${style.box} p-4 shadow-sm mt-3`}>
                <div className={style.iconCircle}>
                   <i className="bi bi-box-seam"></i>
                </div>
               
               <strong className='h4 fw-bold mb-2 d-block'>1. Delivery Process</strong>
               <p className='text-muted mb-0'>Orders are packed carefully and handed over to our courier partners within 24 hours.</p>
            </div>
          
          {/* Box 2 */}
           
          <div className={`${style.box} p-4 shadow-sm mt-3`}>
             <div className={style.iconCircle}>
               <i className="bi bi-clock" ></i>
             </div>
               <strong className='h4 fw-bold mb-2 d-block'>2. Delivery Time</strong>
               <p className='text-muted mb-0'>Standard delivery takes 2 to 4 working days in major cities and 4 to 6 days in other areas.</p>
            </div>
  

   {/* Box 3 */}
           
          <div className={`${style.box} p-4 shadow-sm mt-3 d-block`}>
             <div className={style.iconCircle}>
                <i className="bi bi-truck"></i>
             </div>
               <strong className='h4 fw-bold mb-2'>3. Delivery Charges</strong>
               <p className='text-muted mb-0'>Flat Rs. 200 delivery fee applies on all orders. Enjoy free shipping on orders above Rs. 2,500.</p>
            </div>
  {/* Box 4 */}
           
          <div className={`${style.box} p-4 shadow-sm mt-3 d-block`}>
             <div className={style.iconCircle}>
                <i className="bi bi-geo-alt"></i>
             </div>
               <strong className='h4 fw-bold mb-2'>4. Delivery Address</strong>
               <p className='text-muted mb-0'>Please provide a complete address with a nearby landmark and active phone number.</p>
            </div>

 {/* Box 5 */}
           
          <div className={`${style.box} p-4 shadow-sm mt-3 d-block`}>
             <div className={style.iconCircle}>
                <i className="bi bi-search"></i>
             </div>
               <strong className='h4 fw-bold mb-2'>5. Order Tracking</strong>
               <p className='text-muted mb-0'>Once dispatched, you will receive a tracking ID via SMS and email to track your parcel.</p>
            </div>

 {/* Box 6 */}
           
          <div className={`${style.box} p-4 shadow-sm mt-3 d-block`}>
            <div className={style.iconCircle}>
               <i className="bi bi-exclamation-circle"></i>
            </div>
               <strong className='h4 fw-bold mb-2'>6. Delivery Issues</strong>
               <p className='text-muted mb-0'>If your order is delayed or damaged, contact our support team within 48 hours for help.</p>

            </div>

 {/* Box 7 */}
           
          <div className={`${style.box} p-4 shadow-sm mt-3 d-block`}>
            <div className={style.iconCircle}>
               <i className="bi bi-bag-check"></i>
            </div>
               <strong className='h4 fw-bold mb-2'>7. Receiving Your Order</strong>
               <p className='text-muted mb-0'>Check the parcel seal before paying the rider for Cash on Delivery orders.</p>
            </div>


         </div>
         {/* col no 2 */}
         <div className="col-xxl-5 col-xl-5 col-lg-5 col-md-12 col-sm-12">

        {/* Box1 of Col 2 */}
          <div className={`${style['fix-box1']} mt-3 shadow-sm p-4 text-center`}>
             <div className={`${style.iconCircle} mx-auto`}><i className="bi bi-headset"></i></div>
            <h4 className='fw-bold'>Need Help?</h4>
             <p className='text-muted small'>Have questions about your delivery? Our team is ready to assist you.</p>
            <button className={` ${style['fix-button'] }  mt-2 btn px-4` } >Contact Support</button>
          </div>

          {/* Box2 of Col 2 */}
          <div className={`${style['fix-box1']} mt-3 shadow-sm p-4`}>
             <h5 className='fw-bold border-bottom pb-2'>Useful Links</h5>
            {/* Links div */}
            <div className='mt-3 d-flex flex-column gap-2'>
               <Link to="/faq" className={`${style.hovers} lead`}>Frequently ask questions</Link>
            <Link to="/history"className={`${style.hovers} lead`}>My Orders</Link>
            <Link to="/policies" className={`${style.hovers} lead`}>Return & Refund polices</Link>
            </div>
          
            
          </div>


         </div>
        </div>

         </div>
        </>
    )
}
export default Policies;