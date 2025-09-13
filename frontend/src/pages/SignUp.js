import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./SignUp.css";

const SignUp = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Passwords do not match!",
      });
      return;
    }

    if (firstName && lastName && username && email && password && confirmPassword) {
      console.log("Signing up:", {
        firstName,
        lastName,
        username,
        email,
        password,
      });

      await Swal.fire({
        icon: "success",
        title: "🎉 Account Created!",
        text: "Welcome aboard!",
        background: "#1f1f1f",
        color: "#fff",
        confirmButtonColor: "#ff4d4f"
      });

      navigate("/signin");
    }
  };

  return (
    <div className="signup-page">
      {/* Background image */}
      <div className="signup-background" />

      {/* Back button */}
      <button
        className="back-button"
        onClick={() => navigate("/signin")}
        type="button"
      >
        ⬅ Back to Sign In
      </button>

      {/* Signup Form */}
      <div className="signup-container">
        <form onSubmit={handleSignUp} className="signup-form">
          <h2>Create Your Account</h2>
          <div className="form-grid">
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="signup-btn">Create Account</button>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
