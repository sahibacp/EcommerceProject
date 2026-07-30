import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/login/",
        {
          username,
          password,
        }
      );

      alert(response.data.message);

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", username);

      navigate("/home");
    } catch (error) {
      alert("Invalid Username or Password");
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="logo">SHOP HUB</div>
      </nav>

      <div className="login-container">
        <div className="login-box">
          <h1>Login</h1>

          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit">
              Login
            </button>
          </form>

          <p style={{ marginTop: "15px" }}>
            Don't have an account?{" "}
            <Link to="/register">Register</Link>
          </p>

          <p style={{ marginTop: "10px" }}>
            Are you an Admin?{" "}
            <Link
              to="/admin-login"
              style={{
                fontWeight: "bold",
                color: "black",
                textDecoration: "none",
              }}
            >
              Admin Login
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;