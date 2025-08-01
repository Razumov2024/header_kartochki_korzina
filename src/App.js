import logo from './logo.svg';
import './App.css';
import {useEffect, useState} from 'react';
import { Lauout } from './modules/Lauout'
import { Card } from './modules/Product/Card'
import CardDetails from './modules/Product/CardDetails';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ProductCardPage from './modules/Product/ProductCardPage'
import { Cart } from './modules/Cart/Cart';


function App() {
    const [showModalCart, setShowModalCart] = useState(false);
// const renderMain = () => (
//   <nav>
//     <ul>
//       <li>
//         <Link to="/products">Products</Link>
//       </li>
//       <li>
//         <Link to="">Main</Link>
//       </li>
//     </ul>
//   </nav>
// )

  return (
    


<div className='App'>
  <BrowserRouter>
  <Lauout  setShowModalCart = {setShowModalCart} showModalCart = {showModalCart}/>
    <Routes>
    <Route path="products" element={<ProductCardPage/>}/>
    {/* <Route path="" element={renderMain()}/> */}
    </Routes>
    {showModalCart ? <Cart setShowModalCart = {setShowModalCart}/> : null}
  </BrowserRouter>
</div>
    
  );
}

export default App;
