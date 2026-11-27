import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const ChangePassword = () => {
  const theUsername = localStorage.getItem("username");

  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [retypePassword, setRetypePassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== retypePassword) {
      alert("Passwords do not match. Please try again.");
      return;
    }

    try {
      await axios.put("http://localhost:3003/users/change-password", {
        username: theUsername,
        newPassword: password,
      });
      alert("Password changed successfully");
      navigate("/login");
    } catch (err) {
      console.error("Error changing password:", err);
      alert("Error changing password. Please try again later.");
    }
  };

  return (
    <div
      className="container-fluid"
      style={{ backgroundColor: "#2C2E30", minHeight: "100vh" }}
    >
      <div className="row"></div>
      <div className="col-12 text-light">
        <div className="d-flex justify-content-center">
          <div className="col-lg-4">
            <div className="mt-5 p-4">
              <div className="card p-4 shadow-lg bg-success">
                <h3 className="text-center text-light mb-4">Reset Password</h3>
                <form className="justify-content-center m-2 " onSubmit={handleSubmit}>
                  <div class="d-flex justify-content-center align-items-center ">
                    <div class="text-center">
                      <div class="mb-3 w-100">
                        <input
                          type="password"
                          class="form-control"
                          placeholder="Your New Password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                        />
                      </div>
                      <div class="mb-3 w-100">
                        <input
                          type="password"
                          class="form-control"
                          placeholder="Retype Password"
                          value={retypePassword}
                          onChange={(e) => setRetypePassword(e.target.value)}
                          required
                        />
                      </div>
                      <button
                        type="submit"
                        class="btn btn-primary mb-2"
                        disabled={!password || password !== retypePassword}
                      >
                        Confirm Password
                      </button>
                      <br />
                      <Link to="/ForgotPassword" class="btn btn-danger">
                        Back
                      </Link>
                    </div>
                  </div>

                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
