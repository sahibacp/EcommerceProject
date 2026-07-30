import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminProducts() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    image: "",
  });

  useEffect(() => {
    const admin = localStorage.getItem("admin");

    if (admin !== "true") {
      navigate("/admin-login");
      return;
    }

    loadProducts();
  }, [navigate]);

  const loadProducts = () => {
    fetch("http://127.0.0.1:8000/api/products/")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  };

  const clearForm = () => {
    setForm({
      name: "",
      description: "",
      price: "",
      stock: "",
      image: "",
    });

    setEditingId(null);
  };

  const addProduct = async () => {
    await fetch("http://127.0.0.1:8000/api/products/add/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    clearForm();
    loadProducts();
  };

  const updateProduct = async () => {
    await fetch(
      `http://127.0.0.1:8000/api/products/update/${editingId}/`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      }
    );

    clearForm();
    loadProducts();
  };

  const deleteProduct = async (id) => {
    await fetch(
      `http://127.0.0.1:8000/api/products/delete/${id}/`,
      {
        method: "DELETE",
      }
    );

    loadProducts();
  };

  const editProduct = (product) => {
    setEditingId(product.id);

    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      image: product.image,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("admin");
    navigate("/admin-login");
  };

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "30px auto",
        padding: "20px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h1>Manage Products</h1>

        <button
          onClick={handleLogout}
          style={{
            background: "black",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      <input
        type="text"
        placeholder="Product Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />
      <br />
      <br />

      <input
        type="text"
        placeholder="Description"
        value={form.description}
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />
      <br />
      <br />

      <input
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={(e) =>
          setForm({ ...form, price: e.target.value })
        }
      />
      <br />
      <br />

      <input
        type="number"
        placeholder="Stock"
        value={form.stock}
        onChange={(e) =>
          setForm({ ...form, stock: e.target.value })
        }
      />
      <br />
      <br />

      <input
        type="text"
        placeholder="Image URL"
        value={form.image}
        onChange={(e) =>
          setForm({ ...form, image: e.target.value })
        }
      />
      <br />
      <br />

      {editingId ? (
        <>
          <button onClick={updateProduct}>
            Update Product
          </button>

          <button
            onClick={clearForm}
            style={{ marginLeft: "10px" }}
          >
            Cancel
          </button>
        </>
      ) : (
        <button onClick={addProduct}>
          Add Product
        </button>
      )}

      <hr />

      {products.map((product) => (
        <div
          key={product.id}
          style={{
            marginBottom: "30px",
          }}
        >
          <h3>{product.name}</h3>

          <p>{product.description}</p>

          <p>₹{product.price}</p>

          <p>Stock: {product.stock}</p>

          {product.image && (
            <img
              src={product.image}
              alt={product.name}
              width="120"
            />
          )}

          <br />
          <br />

          <button onClick={() => editProduct(product)}>
            Edit
          </button>

          <button
            onClick={() => deleteProduct(product.id)}
            style={{ marginLeft: "10px" }}
          >
            Delete
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default AdminProducts;