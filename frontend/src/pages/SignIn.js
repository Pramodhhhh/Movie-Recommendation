import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./SignIn.css";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignIn = (e) => {
    e.preventDefault();
    if (email && password) {
      console.log("Signed in:", { email, password });
      navigate("/home");
    }
  };

  return (
    <div className="signin-page">
      {/* Background image layer */}
      <div className="signin-bg-image" />

      {/* Right side form container */}
      <div className="signin-container">
        <form className="signin-form" onSubmit={handleSignIn}>
          <h2>Sign In</h2>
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
          <Link to="/forgot-password" className="forgot-link">
            Forgot Password?
          </Link>
          <button type="submit">Sign In</button>
          <p className="signup-redirect">
            Don't have an account?{" "}
            <Link to="/signup" className="signup-link">Sign Up</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignIn;
