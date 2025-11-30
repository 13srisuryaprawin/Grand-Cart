
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import {Routes,Route} from "react-router-dom"
import Navbar from './Components/Navbar'
import Home from "./Components/Home"
import Beauty from "./Components/Beauty"
import Fashion from "./Components/Fashion"
import Electronics from "./Components/Electronics"
import KitchenTools from './Components/KitchenTools'
import Cart from './Components/Cart'
import { useState } from 'react';


function App() {


  const [cartproducts,setCartproducts]=useState([])

  return (
    <>
    {/* <CartItems.Provider> */}
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home cartproducts={cartproducts} setCartproducts={setCartproducts}/>} />
      <Route path="/beauty" element={<Beauty cartproducts={cartproducts} setCartproducts={setCartproducts}/>} />
      <Route path="/fashion" element={<Fashion cartproducts={cartproducts} setCartproducts={setCartproducts}/>} />
      <Route path="/electronics" element={<Electronics cartproducts={cartproducts} setCartproducts={setCartproducts}/>} />
      <Route path="/kitchentools" element={<KitchenTools cartproducts={cartproducts} setCartproducts={setCartproducts}/>} />
      <Route path="/cart" element={<Cart cartproducts={cartproducts} setCartproducts={setCartproducts}/>} />
    </Routes>
    {/* </CartItems.Provider> */}

    </>
  )
}
console.log("APP RENDERED");

export default App
