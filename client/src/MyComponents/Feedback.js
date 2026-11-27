import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation, Link} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';



const Feedback = () => {
  const location = useLocation(); 
  const [formData, setFormData] = useState({
    feedback: '',
  });
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.feedback) {
      console.log('Prefilling feedback:', location.state.feedback);
      setFormData((prev) => ({ ...prev, feedback: location.state.feedback }));
    }
  }, [location.state]);



  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3003/feedback', formData);
      if (res.status === 200) {
        console.log('send successful, Thank you for your feedback.');
        // Save token to localStorage
        localStorage.setItem('token', res.data.token);
        navigate('/'); // Navigate to home page
      } else {
        console.error('send feedback failed:', res.data.message);
        alert(res.data.message || 'Invalid credentials.');
      }
    } catch (err) {
      console.error('Error send in:', err);
      alert('Error sending.');
    }
  };

  return (
    <div className="container-fluid  " style={{ backgroundColor: "#2C2E30", minHeight: '100vh' }}>
      <div className="row justify-content-center ">
        <div className="col-md-6">
          <div className="card p-4 shadow-lg bg-success">
            <h3 className="text-center mb-4">Feedback</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="h5">Please give us your opinion about our store and suggest us to make improvements 😃</label><br></br>
                <input className='w-100' type="textarea" name="feed" onChange={handleChange} placeholder="Enter your feedback"/>
              </div>
              <div className='justify-content-center' style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
                <button type="submit" className="btn m-2 text-white w-100" style={{ backgroundColor: "#2C2E30"}}>Send</button>
                <Link to="/" className='btn btn-danger m-2 w-100' >Back</Link><br />
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feedback;