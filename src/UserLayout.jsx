import { Outlet } from "react-router-dom";

import Navbar from "./Components/userSide/Navbar";
import TopSearch from "./Components/userSide/TopSearch";
import Footer from "./Components/userSide/Footer";
function UserLayout(){
return(
    <>

    <TopSearch></TopSearch>
    <Navbar></Navbar>
    <main>
        <Outlet/>
    </main>
     <Footer></Footer>
    </>
   
)    
}
export default UserLayout;