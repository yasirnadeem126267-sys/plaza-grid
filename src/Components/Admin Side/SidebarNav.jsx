import { Link } from 'react-router-dom';
import style from './SidebarNav.module.css'
function SidebarNav(){
    return(
        <>
         {/* Sidebar */}
            <aside className={style.sidebar} id={style.sidebar} >
              <div className={style['sidebar-brand']}>
                <a href="../index.html">
                  plaza<span>Grid</span>
                </a>
                <p>ADMIN PANEL</p>
              </div>
              <div className={ style['sidebar-menu']}>
               
                <Link to="dashboard" className={`${style['menu-link']} ${style.active}`}>
                
                  <span>Dashboard</span>
                </Link>
                <Link to="dataHandle" className={style['menu-link']}>
                 
                  <span>Products</span>
                </Link>
                <Link to="Acategories" className={style['menu-link']}>
                 
                  <span>Categories</span>
                </Link>
                <Link to="orders" className={style['menu-link']}>
                
                  <span>Orders</span>
                </Link>
                
                  <Link to='customers' className={style['menu-link']}>
                  <span>Customers</span>
                </Link>
              
                <Link to="inventory" className={style['menu-link']}>
                 
                  <span>Inventory</span>
                </Link>
                <Link to="messages" className={style['menu-link']}>
                
                  <span>Messages</span>
                </Link>
              
                <Link  to="adminProfile" className={style['menu-link']}>
                <span>Admin Profile</span> </Link>
                
                  
                
                <a href="admin-settings.html" className={style['menu-link']}>
                 
                  <span>Settings</span>
                </a>
              </div>
              <div className={style['sidebar-bottom']}>
                <a href="admin-login.html" className={style['logout-link']}>
                
                  <span>Logout</span>
                </a>
              </div>
            </aside>
        </>
    )
}
export default SidebarNav;