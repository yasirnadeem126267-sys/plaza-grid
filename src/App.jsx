import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import { ProductProvider } from "./ProductContext";
import Navbar from './Components/userSide/Navbar'
import Home from './Components/userSide/Home/Home'
import ContactUs from './Components/userSide/Cantact/ContactUs'
import Footer from './Components/userSide/Footer'
import SignIn from './Components/Authentication/userSignIn'
import TopSearch from './Components/userSide/TopSearch'
import AdminLogin from './Components/Admin Side/AdminLogin'
import Dashboard from './Components/Admin Side/Dashboard/Dashboard'
import Signup from './Components/Authentication/Signup'
import Myprofile from './Components/userSide/Myprofile/Myprofile'
import FAQ from './Components/userSide/FAQ/Faq'
import { DataProvider } from './Components/userSide/DataContext' 
import AboutUs from './Components/userSide/AboutUs/AboutUs'
import Policies from './Components/userSide/Policies/Policies'
import Products from './Components/userSide/Products/Products'
import Privacy from './Components/userSide/Privacy/Privacy'
import History from './Components/userSide/History/History'
import Customers from './Components/Admin Side/Customer/Customer'
import WishList from './Components/userSide/WishList/Wishlist'
import Topbar from './Components/Admin Side/Topbar/Topbar'
import Inventory from './Components/Admin Side/Inventory/Inventory'
import AdminProfile from './Components/Admin Side/adminProfile/AdminProfile'
import Messages from './Components/Admin Side/Messages/Messages'
import Orders from './Components/Admin Side/Orders/Orders'
import Handler from './Components/Admin Side/Products/DataHandle'
import Categories from './Components/Admin Side/Categories/Categories'
import UserLayout from './UserLayout'
import AdminLayout from './AdminLayout'
import Settings from './Components/Admin Side/Settings/Settings'
import { CategoryProvider } from './CategoryContext';

let App = () => {
  return (
    <>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Document</title>
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css"
        rel="stylesheet"
      />
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
      />

     
      <DataProvider>
        <ProductProvider>
          <CategoryProvider>
        <BrowserRouter>
         
          <Routes>
            {/* User Routes */}
           <Route  element={<UserLayout></UserLayout>}>
            <Route path='/' element={<Home></Home>}></Route>
            <Route path='/contact' element={<ContactUs></ContactUs>}></Route>
            <Route path='/signUp' element={<Signup></Signup>}></Route>
            <Route path='/signIn' element={<SignIn></SignIn>}></Route>
            <Route path='/userProfile' element={<Myprofile></Myprofile>}></Route>
            <Route path='/faq' element={<FAQ></FAQ>}></Route>
            <Route path='/about' element={<AboutUs></AboutUs>}></Route>
            <Route path='/policies' element={<Policies></Policies>}></Route>
            <Route path='/products' element={<Products></Products>}></Route>
            <Route path='/privacy' element={<Privacy></Privacy>}></Route>
            <Route path='/history' element={<History></History>}></Route>
            <Route path='/wishlist' element={<WishList></WishList>}></Route>
            <Route path='/footer' element={<Footer></Footer>}></Route>
             </Route>
            {/* Admin Routes */}
            
            <Route path='/admin'  element={<AdminLayout></AdminLayout>}>
            
           
             <Route index element={<Dashboard></Dashboard>}></Route>
            <Route path='adminLogin' element={<AdminLogin></AdminLogin>}></Route>
           <Route path='customers' element={<Customers></Customers>}></Route>
           {/* Admin products panel */}
           <Route path='dataHandle'  element={<Handler></Handler>}></Route>
           <Route path='topbar' element={<Topbar></Topbar>}></Route>
           <Route path='inventory' element={<Inventory></Inventory>}></Route>
           <Route path='adminProfile' element={<AdminProfile></AdminProfile>}></Route>
           <Route path='messages' element={<Messages></Messages>}></Route>
         
           <Route path='orders' element={<Orders></Orders>}></Route>
          <Route path='Acategories' element={<Categories></Categories>}></Route>
          <Route path='settings' element={<Settings></Settings>}></Route>
           </Route>
          
          </Routes>
         
        </BrowserRouter>
        </CategoryProvider>
         </ProductProvider>
      </DataProvider>
    </>
  )
}

export default App;
