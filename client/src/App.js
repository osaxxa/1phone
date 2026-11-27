import React from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';

import Home from './MyComponents/Home.js';
import Login from './MyComponents/Login';
import Register from './MyComponents/Register';
import ChangePassword from "./MyComponents/ChangePassword.js";
import ForgotPassword from "./MyComponents/ForgotPassword.js";
import EditProfile from "./MyComponents/EditProfile.js";
import logo1phoneStore from "./MyComponents/images/1PS.jpeg";
import AboutUs from './MyComponents/AboutUs.js';
import Feedback from './MyComponents/Feedback.js';
import AddProduct from "./MyComponents/AddProduct.js";
import Products from "./MyComponents/Products.js";
import UpdateProduct from './MyComponents/UpdateProduct.js';
import Store from './MyComponents/Store.js';
import Payment from './MyComponents/Payment.js';
import Thanks from './MyComponents/Thanks.js';

const App = () => {
  return (
    <Router>
      <div>
        <div className="row" style={{ backgroundColor: "#2C2E30" }}>
          <div className='col-3 d-flex justify-content-start'>
            <img src={logo1phoneStore} alt="logo" className='d-flex justify-content-start' style={{ height: "75px" }} />
          </div>
          <div className='col-6'>
            <nav className="navbar justify-content-center " style={{ backgroundColor: "transparent" }}>
              <ul className="nav nav-tabs m-2 ">
                <li className="nav-item "><Link className="nav-link " to="/"><span className="text-success">𝑯𝒐𝒎𝒆</span></Link></li>
                <li className="nav-item"><Link className="nav-link" to="/About-Us"><span className="text-success">𝑨𝒃𝒐𝒖𝒕 𝒖𝒔</span></Link></li>
                <li className="nav-item"><Link className="nav-link" to="/Feedback"><span className="text-success">𝑭𝒆𝒆𝒅𝒃𝒂𝒄𝒌</span></Link></li>
              </ul>
            </nav>
          </div>
          <div className='col-3 d-flex justify-content-end'></div>
        </div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/About-Us" element={<AboutUs />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/register" element={<Register />} />
          <Route path="/products/add" element={<AddProduct />} />
          <Route path="/products" element={<Products />} />
          <Route path="/Payment" element={<Payment />} />
          <Route path="/store" element={<Store />} />
          <Route path="/ChangePassword" element={<ChangePassword />} />
          <Route path="/ForgotPassword" element={<ForgotPassword />} />
          <Route path="/Thanks" element={<Thanks />} />
          <Route path="/product/update" element={<UpdateProduct />} />
          <Route path="/login" element={<Login />} />
          <Route path="/edit-profile" element={<EditProfile />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;