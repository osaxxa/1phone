import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link,useNavigate } from 'react-router-dom';

const Payment = () => {

  const navigate = useNavigate();

  const ThePname = localStorage.getItem("ThePname");
  const ThePrice = localStorage.getItem("ThePrice");
  const TheImgUrl = localStorage.getItem("TheImgUrl");
  const Theusername = localStorage.getItem("Theusername");

  const [username, setUsername] = useState('');
  const [FullName, setFullName] = useState('');
  const [CardNumber, setCardNumber] = useState('');
  const [ExpirationDate, setExpirationDate] = useState('');
  const [CVV, setCVV] = useState('');
  const [PhoneNumber, setPhoneNumber] = useState('');

  // Set the username from localStorage on component mount
  useEffect(() => {
    if (Theusername) {
      setUsername(Theusername);
    }
  }, [Theusername]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3003/users/payment', {
        username, FullName, CardNumber, ExpirationDate, CVV, PhoneNumber
      });
      alert('Payment details have been saved');
      navigate('/Thanks');
      localStorage.setItem('ThePhoneNumber', PhoneNumber);
    } catch (err) {
      console.error("Error saving payment details:", err);
      alert('Error saving payment details');
    }
  };

  return (
    <div className="container-fluid align-content-center" style={{ backgroundColor: "#2C2E30", minHeight: '100vh' }}>
      <div className='justify-content-center align-content-center'>
        <div className='row'>
          <div className='col-3'></div>
          <div className="col-6 card p-4 bg-success">
            <h3 className="text-center text-light mb-4">Payment Information</h3>

            <div className="card h-100 bg-success text-white">
              <img
                src={TheImgUrl}
                className="card-img-top"
                alt={ThePname}
                style={{ height: '200px', width: '100%' }}
              />
              <div className="card-body">
                <h5 className="card-title">{ThePname}</h5>
                <p className="card-text"><strong>Price:</strong> ${ThePrice}</p>
              </div>
              <div className="card-footer d-flex justify-content-center">
                <Link to="/store" className="btn btn-secondary w-25" style={{ backgroundColor: "#2C2E30" }}>Cancel</Link>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className='m-1'>
                <input
                  className='form-control text-center'
                  type="text"
                  value={FullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter Your Full Name"
                  required
                />
                <br />
              </div>
              <div className='row'>
                <div className='col-8'>
                  <input
                    className='form-control text-center'
                    type="text"
                    value={CardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="Enter Your Card Number"
                    required
                  />
                  <br />
                </div>
                <div className=' col-4'>
                  <input
                    className='form-control text-center'
                    type="text"
                    value={CVV}
                    onChange={(e) => setCVV(e.target.value)}
                    placeholder="Enter CVV"
                    required
                  />
                  <br />
                </div>
              </div>

              <div className='m-1'>
                <input
                  className='form-control text-center w-100'
                  type="text"
                  value={ExpirationDate}
                  onChange={(e) => setExpirationDate(e.target.value)}
                  placeholder="Enter Expiration Date (MM/YY)"
                  required
                />
                <br />
              </div>

              <div className='m-1'>
                <input
                  className='form-control text-center'
                  type="text"
                  value={PhoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="Enter Phone Number"
                  required
                />
                <br />
              </div>

              <button type="submit" className='btn btn-dark text-light w-100 m-1'>Submit Payment</button>
              <Link to="/Login" className='btn btn-danger w-100 m-1'>Back</Link>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;