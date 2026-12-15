import { Outlet } from "react-router-dom";

import Navbar from "./Components/userSide/Navbar";
import TopSearch from "./Components/userSide/TopSearch";
function UserLayout(){
return(
    <>

    <TopSearch></TopSearch>
    <Navbar></Navbar>
    <main>
        <Outlet/>
    </main>
    </>
)    
}
export default UserLayout;