import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const Login = () => {
  const location = useLocation(); // Access state passed from Register.js
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.username) {
      console.log('Prefilling username:', location.state.username);
      setFormData((prev) => ({ ...prev, username: location.state.username }));
    }
  }, [location]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3003/login', formData);

      if (formData.username === "admin" && formData.password === "admin") {
        console.log("Admin login detected, redirecting to admin page...");
        navigate("/products"); // Redirect to admin page
        return;
      }

      if (res.status === 200) {
        console.log('Login successful, redirecting to store...');
        localStorage.setItem('Theusername', formData.username);
        localStorage.setItem('token', res.data.token); // Save token
        navigate('/store'); // Redirect to store page
      } else {
        console.error('Login failed:', res.data.message);
        alert(res.data.message || 'Invalid credentials.');
      }
    } catch (err) {
      console.error('Error logging in:', err);
      alert(err.response?.data?.message || 'Error logging in. Please try again.');
    }
  };



  return (
    <div className="container-fluid" style={{ backgroundColor: "#2C2E30", minHeight: '100vh' }}>
      <div className="row justify-content-left text-light"></div>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card p-4 shadow-lg bg-success">
            <h3 className="text-center text-light mb-4">Login</h3>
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
              <div className="d-flex flex-column ">
                <button type="submit" className="btn m-2 text-white w-100" style={{ backgroundColor: "#2C2E30" }}>Login</button>
                <div className='row m-2'>
                    <div className="col-6">
                      <Link to="/" className="btn btn-danger w-100">Back</Link>
                    </div>
                    <div className='col-6'>
                      <Link to="/register" className="btn btn-primary w-100">Register</Link>
                    </div>
                </div>
                <Link to="/ForgotPassword" style={{ color: "white", textDecoration: "none" }}>
                  Forgot your password?
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login; 