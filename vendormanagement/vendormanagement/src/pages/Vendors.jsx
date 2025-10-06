import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Vendor.css";

function Vendors() {
  const [vendors, setVendors] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState(""); // ✅ New state for search term
  const navigate = useNavigate();

  // Fetch vendor list
  const fetchVendors = async () => {
    try {
      let apiUrl = "http://localhost:5001/api/vendors";
      const params = [];
      if (statusFilter !== "All") {
        params.push(`status=${encodeURIComponent(statusFilter)}`);
      }
      if (searchTerm) {
        params.push(`search=${encodeURIComponent(searchTerm)}`);
      }
      if (params.length > 0) {
        apiUrl += `?${params.join('&')}`;
      }
      
      const res = await fetch(apiUrl);
      const data = await res.json();
      setVendors(data);
    } catch (err) {
      console.error("Error fetching vendors:", err);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, [statusFilter, searchTerm]); // ✅ Trigger fetch on filter or search change

  // Edit Vendor
  const handleEdit = (vendor) => {
    localStorage.setItem("editVendor", JSON.stringify(vendor));
    navigate("/vendors/add");
  };

  const handleDelete = (vendorId) => {
    if (window.confirm("Are you sure you want to delete this vendor?")) {
      fetch(`http://localhost:5001/api/vendors/${vendorId}`, { method: "DELETE" })
        .then(() => {
          setVendors(vendors.filter((v) => v.vendorId !== vendorId));
          alert("Vendor deleted successfully!");
        })
        .catch((err) => console.error(err));
    }
  };

  return (
    <div className="vendors-page">
      <div className="vendors-header">
        <h2>Vendors</h2>
        <div className="vendors-actions">
          {/* ✅ New search bar */}
          <input
            type="text"
            placeholder="Search by name or ID"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="vendors-search-box"
          />
          <Link to="/vendors/analysis" className="analysis-link-btn">
            Analysis
          </Link>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="vendors-filter"
          >
            <option value="All">All Statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
          <Link to="/vendors/add">
            <button className="add-btn">+ Add Vendor</button>
          </Link>
        </div>
      </div>

      <div className="table-container">
        <table className="vendors-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Contact Person</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Address</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {vendors.length > 0 ? (
              vendors.map((v, index) => (
                <tr key={v.vendorId} className={index % 2 === 0 ? "even-row" : "odd-row"}>
                  <td>{v.vendorId}</td>
                  <td>{v.name}</td>
                  <td>{v.category}</td>
                  <td>{v.contactPerson}</td>
                  <td>{v.phone}</td>
                  <td>{v.email}</td>
                  <td>{v.address}</td>
                  <td>{v.status}</td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEdit(v)}>
                      Edit
                    </button>
                    <button className="delete-btn" onClick={() => handleDelete(v.vendorId)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="no-vendors">
                  No vendors found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Vendors;