import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Contract.css";

function Contracts() {
  const [contracts, setContracts] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const fetchContracts = async () => {
    try {
      let apiUrl = "http://localhost:5001/api/contracts";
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
      setContracts(data);
    } catch (err) {
      console.error("Error fetching contracts:", err);
    }
  };

  useEffect(() => {
    fetchContracts();
  }, [statusFilter, searchTerm]);

  const deleteContract = async (id) => {
    if (!window.confirm("Are you sure you want to delete this contract?")) return;

    try {
      console.log("Attempting DELETE for contractId:", id);
      const res = await fetch(`http://localhost:5001/api/contracts/${id}`, {
        method: "DELETE",
      });

      const text = await res.text();
      console.log("DELETE response status:", res.status, "body:", text);

      if (res.ok) {
        await fetchContracts();
        alert("Contract deleted successfully!");
      } else {
        alert("Failed to delete contract. Server says: " + text);
      }
    } catch (err) {
      console.error("Error deleting contract:", err);
      alert("Error deleting contract! See console.");
    }
  };

  const editContract = (id) => {
    navigate(`/contracts/edit/${id}`);
  };

  return (
    <div className="contracts-container">
      <div className="contracts-header">
        <h2>Contracts</h2>
        <div className="contracts-actions">
          <input
            type="text"
            placeholder="Search by ID or Vendor"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="contracts-search-box"
          />
          <Link to="/contracts/analysis" className="contracts-filter contracts-analysis-button">
            Analysis
          </Link>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="contracts-filter"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <Link to="/contracts/add">
            <button className="add-contract-btn">+ Add Contract</button>
          </Link>
        </div>
      </div>

      <div className="table-container">
        <table className="contracts-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Vendor Name</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Terms</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {contracts.length > 0 ? (
              contracts.map((c, index) => (
                <tr key={c.contractId} className={index % 2 === 0 ? "even-row" : "odd-row"}>
                  <td>{c.contractId}</td>
                  <td>{c.vendor ? c.vendor.name : "N/A"}</td>
                  <td>{c.startDate}</td>
                  <td>{c.endDate}</td>
                  <td>{c.terms}</td>
                  <td>{c.status}</td>
                  <td>
                    <button onClick={() => editContract(c.contractId)} className="edit-btn">
                      Edit
                    </button>
                    <button onClick={() => deleteContract(c.contractId)} className="delete-btn">
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>
                  No contracts found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Contracts;