import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import DD from "./images/1phone-D.png";

const Home = () => {
  return (
    <div>
      <div className="flex" style={{ backgroundColor: "#2C2E30", minHeight: "100vh" }}>


        <div className='d-flex justify-content-center' style={{ height: '10vh' }}>
          <p className='text-justify-center text-white h3'>
          𝑺𝒑𝒆𝒄𝒊𝒂𝒍𝒊𝒔𝒕𝒔 𝒊𝒏 <span className="text-success">𝑨𝒑𝒑𝒍𝒆 𝑷𝒓𝒐𝒅𝒖𝒄𝒕</span><br />
          𝒀𝒐𝒖 𝒃𝒖𝒚 𝒂𝒏𝒅 𝒘𝒆 <span className="text-success">𝒅𝒆𝒍𝒊𝒗𝒆𝒓</span>
          </p>
        </div>

        <div className='d-flex justify-content-center ' >
          <img  src={DD} alt="logo" style={{ height: "350px"}}/>
        </div>

        <div className='d-flex justify-content-center'>
            <Link to="/login" className='btn btn-outline-success m-2 w-25 p-3' >𝑳𝒐𝒈𝒊𝒏</Link>
            <Link to="/register" className='btn btn-outline-success m-2  w-25 p-3'>𝑹𝒆𝒈𝒊𝒔𝒕𝒆𝒓</Link>
          
        </div>

      </div>
    </div>
  );
}

export default Home;
