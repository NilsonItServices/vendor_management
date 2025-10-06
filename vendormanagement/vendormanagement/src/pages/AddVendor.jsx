import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AddVendor.css"; // import CSS

function AddVendor() {
  const navigate = useNavigate();

  const [vendor, setVendor] = useState({
    vendorId: null,
    name: "",
    category: "",
    contactPerson: "",
    phone: "",
    email: "",
    address: "",
    status: "ACTIVE",
  });

  const [isEdit, setIsEdit] = useState(false);

  // Check if editing
  useEffect(() => {
    const savedVendor = localStorage.getItem("editVendor");
    if (savedVendor) {
      setVendor(JSON.parse(savedVendor));
      setIsEdit(true);
      localStorage.removeItem("editVendor"); // clear after loading
    }
  }, []);

  const handleChange = (e) => {
    setVendor({ ...vendor, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const url = isEdit
      ? `http://localhost:5001/api/vendors/${vendor.vendorId}`
      : "http://localhost:5001/api/vendors";

    const method = isEdit ? "PUT" : "POST";

    fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(vendor),
    })
      .then((res) => {
        if (res.ok) {
          alert(isEdit ? "Vendor updated successfully!" : "Vendor added successfully!");
          navigate("/vendors");
        } else {
          alert("Failed to save vendor.");
        }
      })
      .catch((err) => console.error("Error:", err));
  };

  return (
    <div className="vendor-page">
      <div className="vendor-card">
        <h2 className="vendor-title">
          {isEdit ? "✏️ Edit Vendor" : "➕ Add New Vendor"}
        </h2>

        <form onSubmit={handleSubmit} className="vendor-form">
          <input type="text" name="name" placeholder="Vendor Name" value={vendor.name} onChange={handleChange} required className="vendor-input" />
          <input type="text" name="category" placeholder="Category" value={vendor.category} onChange={handleChange} required className="vendor-input" />
          <input type="text" name="contactPerson" placeholder="Contact Person" value={vendor.contactPerson} onChange={handleChange} required className="vendor-input" />
          <input type="text" name="phone" placeholder="Phone" value={vendor.phone} onChange={handleChange} required className="vendor-input" />
          <input type="email" name="email" placeholder="Email" value={vendor.email} onChange={handleChange} required className="vendor-input" />
          <input type="text" name="address" placeholder="Address" value={vendor.address} onChange={handleChange} required className="vendor-input" />
          <select name="status" value={vendor.status} onChange={handleChange} required className="vendor-input">
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>

          <button type="submit" className="vendor-button">
            {isEdit ? "💾 Update Vendor" : "💾 Save Vendor"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddVendor;
