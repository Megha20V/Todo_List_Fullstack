import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:5000";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // 🔐 Check token on mount
  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      navigate("/login");
      return;
    }
    fetchUsers();
  }, [navigate]);

  // 📥 Fetch all users
  const fetchUsers = () => {
    const token = localStorage.getItem("access_token");

    fetch(`${API_URL}/admin_dash`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized or failed to fetch users");
        return res.json();
      })
      .then((data) => {
        setUsers(data.users);
      })
      .catch((err) => {
        setError(err.message);
        setTimeout(() => setError(""), 3000);
      });
  };

  // ❌ Delete a user
  const handleDeleteUser = (userId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if (!confirmDelete) return;

    const token = localStorage.getItem("access_token");

    fetch(`${API_URL}/delete_user/${userId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to delete user");
        return res.json();
      })
      .then(() => {
        setUsers((prev) => prev.filter((user) => user.id !== userId));
      })
      .catch((err) => {
        setError(err.message);
        setTimeout(() => setError(""), 3000);
      });
  };
  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    navigate("/login"); // or navigate("/") if your login is at root
  };
  
  return (
    <div className="dashboard">
      <div className="container">
        <h1>Admin Dashboard</h1>

        <button onClick={handleLogout}>
          Logout
        </button>

        {error && <p>{error}</p>}

        {users.length === 0 ? (
          <p>No users found.</p>
        ) : (
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                <span>{user.name}</span>
                <button onClick={() => handleDeleteUser(user.id)}>Delete</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
