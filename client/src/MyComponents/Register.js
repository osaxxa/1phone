import React, { useState } from 'react';
import axios from 'axios';
import {Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const Register = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3003/register', formData);
      if (res.status === 200) {
        console.log('Registration successful, redirecting to login...');
        // Redirect to login with email passed as state
        navigate('/login', { state: { email: formData.email } });
      } else {
        console.error('Registration failed:', res.data.message);
        alert(res.data.message || 'An error occurred. Please try again.');
      }
    } catch (err) {
      console.error('Error registering user:', err);
      alert('Error registering user.');
    }
  };

  return (
    <div className="flex" style={{ backgroundColor: "#2C2E30", minHeight: "100vh" }}>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card p-4 shadow-sm bg-success" >
            <h3 className="text-center text-success">Register</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="username" className="form-label">Username</label>
                <input
                  type="text"
                  name="username"
                  className="form-control"
                  placeholder="Enter your username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="password" className="form-label">Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className='d-flex justify-content-center'>
              <Link to="/" className='btn btn-danger m-2 w-100' >Back</Link>
              <button type="submit" className="btn btn-success m-2 w-100" style={{ backgroundColor: "#2C2E30"}}>Register</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
