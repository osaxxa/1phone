import React, { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import {Link} from 'react-router-dom';
 
const Location = () => {
    const [username, setUsername] = useState('');
    const [FullName, setFullName] = useState('');
  const [StreetAddress, setStreetAddress] = useState('');
  const [City, setCity] = useState('');
  const [State, setState] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3003/users/add-location', { username,FullName,StreetAddress, City, State });
      alert('Your location details has been saved');
    } catch (err) {
      alert('Error saving location details');
    }
  };
 
  return (
    <div  className="container-fluid  " style={{ backgroundColor: "#2C2E30", minHeight: '100vh' }}>
      <div className='row'></div>
      <div className="col-12 text-light">
        <div className='d-flex justify-content-center'>
        <div className='col-lg-4'>
        <div  className=" mt-5 p-4 ">
          <div className="card p-4 shadow-lg bg-success">
            <h3 className="text-center text-light mb-4">Add Location</h3>
 
            <form onSubmit={handleSubmit}>
            <input className='form-control text-center'
             type="text"
             value={FullName}
             onChange={(e) => setFullName(e.target.value)}
             placeholder="Enter Your Full Name"
             required />
             <br />
             <input className='form-control text-center'
              type="text"
              value={StreetAddress}
              onChange={(e) => setStreetAddress(e.target.value)}
              placeholder="Enter Your Street address"
              required />
            <br/>
            <input className='form-control text-center'
              type="text"
              value={City}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter Your City"
              required />
            <br/>
            <input className='form-control text-center'
              type="text"
              value={State}
              onChange={(e) => setState(e.target.value)}
              placeholder="Enter Your State"
              required />
            <br/>
<button type="submit" className='btn btn-dark form-control text-light w-100 m-1'>Save</button>
<Link to="/Login" className='btn btn-danger w-100 m-1'>Back</Link>
 
          </form>
        </div>  
        </div>
        </div>
      </div>  
      </div>
    </div>
  );
};
 
export default Location;