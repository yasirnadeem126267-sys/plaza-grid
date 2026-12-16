import { Outlet } from "react-router-dom";
import Topbar from "./Components/Admin Side/Topbar/Topbar";
import SidebarNav from "./Components/Admin Side/SidebarNav";
function AdminLayout() {
  return (
    <>
    
     <div className="d-flex" style={{ minHeight: '100vh' }}>
      
    <div className="bg-dark text-white" style={{ width: '250px', flexShrink: 0 }}>
      
           <SidebarNav></SidebarNav>
        
    
    </div>
     
      <div className="flex-grow-1 d-flex flex-column bg-light">
        
         
        <Topbar />
    
      
        <div className="p-4" flex-grow-1>
          <Outlet />
        </div>
      </div>
      </div>
    </>
   
  );
}

export default AdminLayout;
