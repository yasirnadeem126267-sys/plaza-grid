import style from './Topbar.module.css'
function Topbar(){
  return(
    <>
    
    <div className="row m-3">
        <div className="col-6 d-flex float-start">
        {/* Column 1 */}
        
        {/* Toggle button */}
        <button  className={`${style.toggleButton} d-md-none`} data-bs-toggle="collapse"  data-bs-target="#searchInput">
            <i className={`${style.toggleButtoni} bi bi-list`}>  </i>
        </button>
        <input type="text" placeholder='Search Products & Orders' className='form-control w-50 ms-5 d-lg-block collapse' id='searchInput' />
        </div>
        {/* Column 2 */}
         <div className="col-6 ">
       {/* Wrapper div */}
        <div className="float-end d-flex">
        <button className= {`${style.viewPageButton} mt-2`}>View</button>
       
        <span className='mx-2'> <i className='bi bi-bell-fill' id={style.bell}></i> </span>
        <img src="logo.png" alt="" id={style.logos} />
        <span>
            <h5 >Yasir Nadeem</h5>
            <p className={style.ownerName}>Store Owner</p>
        </span>
    </div>
      </div>
    </div>
    </>
  )
}
export default Topbar;