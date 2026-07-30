import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const admin = localStorage.getItem("admin");

    if (admin !== "true") {
      navigate("/admin-login");
    }
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("admin");
    navigate("/admin-login");
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "60px",
      }}
    >
      <h1>Admin Dashboard</h1>

      <br />

      <button
        onClick={() => navigate("/admin-products")}
        style={{
          padding: "10px 20px",
          margin: "10px",
          cursor: "pointer",
        }}
      >
        Manage Products
      </button>

      <br />

      <button
        onClick={() => navigate("/admin-orders")}
        style={{
          padding: "10px 20px",
          margin: "10px",
          cursor: "pointer",
        }}
      >
        View Orders
      </button>

      <br />

      <button
        onClick={logout}
        style={{
          padding: "10px 20px",
          margin: "10px",
          background: "black",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default AdminDashboard;