import React, { useState } from 'react';
import axios from 'axios';
import { Link,useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const AddProduct = () => {
  const [formData, setFormData] = useState({
    pcode: '',
    category: '',
    pname: '',
    price: '',
    imgUrl: '',
  });
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3003/products/add', {
        ...formData,
        price: formData.price || 400, // Use default value if price is not provided
      });
      setSuccessMessage('Product added successfully!');
      setTimeout(() => navigate('/products'), 1500); // Redirect to Products page
    } catch (err) {
      console.error('Error adding product:', err);
      setError('Failed to add product. Please try again.');
    }
  };

  return (
    <div style={{ backgroundColor: "#2C2E30", minHeight: "100vh" }}>
      <h1 className="text-center mb-2 text-success">Add New Product</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {successMessage && <div className="alert alert-success">{successMessage}</div>}
      <form onSubmit={handleSubmit}>
        <div className='row'>
          <div className='col-3'></div>
          <div className='col-6 card bg-success'>
            <div className="mb-3">
              <label className="mt-2 form-label">Product Code</label>
              <input type="number" name="pcode" className="form-control" value={formData.pcode} onChange={handleChange} required/>
            </div>
            <div className="mb-3">
              <label className="form-label">Category</label>
              <input type="text" name="category" className="form-control" value={formData.category} onChange={handleChange} required/>
            </div>
            <div className="mb-3">
              <label className="form-label">Product Name</label>
              <input type="text" name="pname" className="form-control" value={formData.pname} onChange={handleChange} required/>
            </div>
            <div className="mb-3">
              <label className="form-label">Price</label>
              <input type="number" name="price" className="form-control" value={formData.price} onChange={handleChange}/>
            </div>
            <div className="mb-3">
              <label className="form-label">Image URL</label>
              <input type="text" name="imgUrl" className="form-control" value={formData.imgUrl} onChange={handleChange} required/>
            </div>
            <div className='d-flex justify-content-center'>
              <Link to="/products" className='m-2 btn btn-danger w-50' >Back</Link>
              <button type="submit" className="m-2 btn btn-primary w-50">Add Product</button>
            </div>
          </div>
          <div className='col-3'></div>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
