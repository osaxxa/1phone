import React from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import i from "./images/instagram.png";
import t from "./images/t.png";
import fb from "./images/fb.png";

function AboutUs() {

  return (
    <div className="flex" style={{ backgroundColor: "#2C2E30", minHeight: "100vh" }}>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card p-4 shadow-sm bg-success" >
              <div className="mb-3">
                <label htmlFor="email" className="form-label h3">About Us</label>
                <p className="text-white h5">𝑾𝒆 𝒂𝒓𝒆 1𝒑𝒉𝒐𝒏𝒆 𝒔𝒕𝒐𝒓𝒆, 𝒂𝒏 𝒐𝒏𝒍𝒊𝒏𝒆 𝒔𝒕𝒐𝒓𝒆 𝒔𝒑𝒆𝒄𝒊𝒂𝒍𝒊𝒛𝒆𝒅 𝒊𝒏 𝑨𝒑𝒑𝒍𝒆 𝒅𝒆𝒗𝒊𝒄𝒆𝒔. 𝑾𝒆 𝒔𝒆𝒆𝒌 𝒕𝒐 𝒑𝒓𝒐𝒗𝒊𝒅𝒆 𝒕𝒉𝒆 𝒃𝒆𝒔𝒕 𝒐𝒏𝒍𝒊𝒏𝒆 𝒔𝒉𝒐𝒑𝒑𝒊𝒏𝒈 𝒔𝒆𝒓𝒗𝒊𝒄𝒆 𝒘𝒊𝒕𝒉 𝒅𝒆𝒍𝒊𝒗𝒆𝒓𝒚. 𝑾𝒆 𝒂𝒓𝒆 𝒂𝒍𝒔𝒐 𝒊𝒏𝒕𝒆𝒓𝒆𝒔𝒕𝒆𝒅 𝒊𝒏 𝒉𝒂𝒗𝒊𝒏𝒈 𝒐𝒖𝒓 𝒔𝒕𝒐𝒓𝒆 𝒊𝒏 𝒍𝒊𝒏𝒆 𝒘𝒊𝒕𝒉 𝑶𝒎𝒂𝒏'𝒔 𝒗𝒊𝒔𝒊𝒐𝒏 2040 𝒂𝒏𝒅 𝒄𝒐𝒏𝒕𝒓𝒊𝒃𝒖𝒕𝒊𝒏𝒈 𝒕𝒐 𝒕𝒉𝒊𝒔 𝒗𝒊𝒔𝒊𝒐𝒏.</p>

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

export default AboutUs;