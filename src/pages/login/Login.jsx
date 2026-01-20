import { useState } from "react";
// import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../../redux/features/authSlice";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);

  // const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    dispatch(login({ email, password }));
  };

  const handleLogout = () => {
    dispatch(logout());
    setEmail("");
    setPassword("");
    setSubmitted(false);
  };

  if (isAuthenticated) {
    return (
      <div className="success-container">
        <div className="success-card">
          <div className="success-icon">✓</div>
          <h1>Login Success</h1>
          <p>Welcome back! You have been successfully logged in.</p>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome</h2>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="text"
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />
          </div>
          <button type="submit" className="submit-btn">
            Login
          </button>
          {submitted && !isAuthenticated && (
            <p className="error-message">❌ Invalid email or password</p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Login;
