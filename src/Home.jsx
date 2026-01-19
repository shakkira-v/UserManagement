import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './All.css'

const Home = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null); // 👈 card in edit mode
  const [tempData, setTempData] = useState({}); // 👈 temp form data
  const [showProfile, setShowProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}getData`);
      setData(res.data);
    } catch (err) {
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const handleDelete = async (id) => {
    if (!token) return alert("Login required");
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}deleteData/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchData();
    } catch {
      alert("Delete failed");
    }
  };

  // 🔹 Start editing a card
  const handleEdit = (item) => {
    setEditingId(item._id);
    setTempData({ ...item }); // copy current card data
  };

const handleProfileChange = (e) => {    //handle profile
  const { name, value } = e.target;
  setProfileData((prev) => ({ ...prev, [name]: value }));
};

const handleProfileUpdate = async () => {    //update profile
  if (!token) {
    alert("Login required");
    return;
  }

  try {
    await axios.put(
      `${import.meta.env.VITE_API_URL}updateProfile`,
      profileData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    alert("Profile updated successfully");
    setShowProfile(false);
    setProfileData({ name: "", email: "" });
  } catch (error) {
    if (error.response?.status === 401) {
      alert("Session expired. Login again.");
      localStorage.removeItem("token");
      navigate("/login");
    } else {
      alert("Profile update failed");
    }
  }
};


  // 🔹 Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTempData({ ...tempData, [name]: value });
  };

  // 🔹 Save edited card
  const handleSave = async () => {
    try {
      await axios.put(
        `${import.meta.env.VITE_API_URL}updateData/${editingId}`,
        tempData,
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setEditingId(null);
      fetchData(); // refresh data
    } catch (err) {
      console.log(err);
      alert("Update failed");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setTempData({});
  };
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = () => {
        setTempData({ ...tempData, image: reader.result });
      };
    }
  };

  if (loading) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      {/* 🔹 TOP BAR */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {token && (
          <button onClick={() => navigate("/addData")}>+ Add Data</button>
        )}

        <div>
          {!token ? (
            <>
              <button onClick={() => navigate("/login")}>Login</button>
              <button onClick={() => navigate("/AddUser")}>Sign Up</button>
            </>
          ) : (
            <>
              <button onClick={() => setShowProfile(true)}>Update Profile</button>
               
              <button onClick={handleLogout}>Logout</button>
            </>
            // <button onClick={handleLogout}>Logout</button>
          )}
        </div>
      </div>

      <h1 style={{ textAlign: "center" }}>User Data Management Portal</h1>
      <h3 style={{ textAlign: "center" }}>
        A mini MERN project with authentication and CRUD operations.
      </h3>
      <div
        className="card-container"
        style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}
      >
        {data.map((item) => {
          const isEditing = editingId === item._id;
          const isDisabled = editingId && !isEditing;

          return (
            <div
              key={item._id}
              className={`card ${isDisabled ? "disabled" : ""}`}
              style={{
                width: "200px",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                opacity: isDisabled ? 0.5 : 1,
                pointerEvents: isDisabled ? "none" : "auto",
              }}
            >
              {isEditing ? (
                <>
                  <input
                    type="text"
                    name="name"
                    value={tempData.name}
                    onChange={handleChange}
                    placeholder="Name"
                  />
                  <input
                    type="text"
                    name="phone"
                    value={tempData.phone}
                    onChange={handleChange}
                    placeholder="Phone"
                  />
                  <input type="file" onChange={handleImageChange} />
                  <div
                    className="card-actions"
                    style={{
                      marginTop: "10px",
                      display: "flex",
                      gap: "5px",
                      textAlign: "right",
                    }}
                  >
                    <button onClick={handleSave}>Save</button>
                    <button onClick={handleCancel}>Cancel</button>
                  </div>
                </>
              ) : (
                <>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "100%",
                      height: "150px",
                      objectFit: "cover",
                    }}
                  />
                  <h3>{item.name}</h3>
                  <p>{item.phone}</p>

                  {token && (
                    <div style={{ display: "flex", gap: "5px" }}>
                      <button onClick={() => handleEdit(item)}>Edit</button>
                      <button onClick={() => handleDelete(item._id)}>
                        Delete
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
      {showProfile && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>Update Profile</h3>

            <input
              type="text"
              name="name"
              placeholder="Name"
              value={profileData.name}
              onChange={handleProfileChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={profileData.email}
              onChange={handleProfileChange}
            />


            <div className="modal-actions">
              <button onClick={() => setShowProfile(false)}>Cancel</button>
              <button onClick={handleProfileUpdate}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};;

export default Home;
