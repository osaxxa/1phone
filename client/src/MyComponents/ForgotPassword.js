import React, { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link,useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [username, setUserName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const res = await axios.post('http://localhost:3003/users/Forgot-password', { username, email });
      setSuccess('Password reset instructions sent successfully.');
      localStorage.setItem('username', username);
      navigate("/ChangePassword")
    } catch (err) {
      setError(err.response?.data?.error || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid" style={{ backgroundColor: "#2C2E30", minHeight: '100vh' }}>
      <div className='row'></div>
      <div className="col-12 text-light">
        <div className='d-flex justify-content-center'>
          <div className='col-lg-4'>
            <div className="mt-5 p-4">
              <div className="card p-4 shadow-lg bg-success">
                <h3 className="text-center text-light mb-4">Forgot Password</h3>

                <form onSubmit={handleSubmit}>
                  {error && <div className="alert alert-danger text-center">{error}</div>}
                  {success && <div className="alert alert-success text-center">{success}</div>}
                  <input
                    className='form-control text-center'
                    type="text"
                    value={username}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Enter Your User Name"
                    required
                  />
                  <br />
                  <input
                    className='form-control text-center'
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter Your Email"
                    required
                  />
                  <br />
                  <button type="submit" className='btn btn-dark text-light w-100 m-1' disabled={loading}>
                    {loading ? 'Sending...' : 'Send to Reset'}
                  </button>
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

export default ForgotPassword;
