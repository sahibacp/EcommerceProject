import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function AdminRegister() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!username || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await axios.post("http://127.0.0.1:8000/api/register/", {
        username: username,
        password: password,
      });

      alert("Admin Registration Successful!");

      navigate("/admin-login");
    } catch (error) {
      alert("Registration Failed!");
      console.log(error);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">

        <h1>Admin Registration</h1>

        <form onSubmit={handleRegister}>

          <input
            type="text"
            placeholder="Admin Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button type="submit">
            Register
          </button>

        </form>

        <p>
          Already have an admin account?{" "}
          <Link to="/admin-login">Login</Link>
        </p>

      </div>
    </div>
  );
}

export default AdminRegister;