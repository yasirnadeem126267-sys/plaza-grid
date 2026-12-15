import { Outlet } from "react-router-dom";
import Topbar from "./Components/Admin Side/Topbar/Topbar";
function AdminLayout() {
  return (
    <div className="d-flex">
     
      <div className="flex-grow-1">
        <Topbar />
        <div className="p-3">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
