import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {Link, useLocation, useNavigate } from 'react-router-dom';

const UpdateProduct = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    pcode: '',
    category: '',
    pname: '',
    price: '',
    imgUrl: '',
  });
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  useEffect(() => {
    if (location.state && location.state.product) {
      setFormData(location.state.product);
    }
  }, [location]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:3003/product/update/${formData.pcode}`, formData);
      setSuccessMessage('Product updated successfully!');
      setTimeout(() => navigate('/products'), 1500);
    } catch (err) {
      console.error('Error updating product:', err);
      setError('Failed to update product. Please try again.');
    }
  };

  return (
    <div className="text-success " style={{ backgroundColor: "#2C2E30", minHeight: "100vh" }}>
      <h1 className="text-center mb-4">Update Product</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {successMessage && <div className="alert alert-success">{successMessage}</div>}

    <div className='row'>
      <div className="col-3"></div>
      <div className="col-6 card bg-success ">
          <form onSubmit={handleSubmit}>
            <div className="m-2">
              <label className="form-label">Product Code</label>
              <input type="number" name="pcode" className="form-control" value={formData.pcode} readOnly />
            </div>
            <div className="m-2">
              <label className="form-label">Category</label>
              <input type="text" name="category" className="form-control" value={formData.category} onChange={handleChange} required />
            </div>
            <div className="m-2">
              <label className="form-label">Product Name</label>
              <input type="text" name="pname" className="form-control" value={formData.pname} onChange={handleChange} required />
            </div>
            <div className="m-2">
              <label className="form-label">Price</label>
              <input type="number" name="price" className="form-control" value={formData.price} onChange={handleChange} />
            </div>
            <div className="m-2">
              <label className="form-label">Image URL</label>
              <input type="text" name="imgUrl" className="form-control" value={formData.imgUrl} onChange={handleChange} required />
            </div>
            <div className="d-flex justify-content-center">
            <Link to="/products" className='m-2 btn btn-danger w-50' >Back</Link>
            <button type="submit" className="m-2 btn btn-primary  w-50">Update Product</button>
            </div>
          </form>
        </div>
        <div className="col-3"></div>
      </div>
    </div>
  );
};

export default UpdateProduct;
