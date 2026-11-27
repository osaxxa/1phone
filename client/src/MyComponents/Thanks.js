import React from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import i from "./images/instagram.png";
import t from "./images/t.png";
import fb from "./images/fb.png";

function Thanks() {

    const Theusername = localStorage.getItem("Theusername");
    const ThePhoneNumber = localStorage.getItem("ThePhoneNumber");


  return (
    <div className="flex" style={{ backgroundColor: "#2C2E30", minHeight: "100vh" }}>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card p-4 shadow-sm bg-success" >
              <div className="mb-3">
                <label htmlFor="email" className="form-label h2">Thanks {Theusername},</label>
                <p className="text-white h4"> for choosing our store to shop from. We will use your number {ThePhoneNumber} to contact you and deliver your order within 24 hours.</p>

              </div>
              
                  <div className='d-flex justify-content-strat'>
                  <img src={i} alt="logo" className='mt-1' style={{ height: "16px",weidtg:"16px" }} /><p className=''>1phone@instagram</p>
                  </div>
                  <div className='d-flex justify-content-strat'>
                  <img src={fb} alt="logo" className='mt-1' style={{ height: "16px",weidtg:"16px" }} /><p className=''>1phone@Facebook</p>
                  </div>
                  <div className='d-flex justify-content-strat'>
                  <img src={t} alt="logo" className='mt-1' style={{ height: "16px",weidtg:"16px" }} /><p className=''>1phone@twitter</p>
                  </div>
              

              
              <div className='d-flex justify-content-center'>
              <Link to="/" className='btn btn-dark m-2 w-100' >Back</Link>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Thanks;