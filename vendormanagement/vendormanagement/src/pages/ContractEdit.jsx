import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ContractEdit.css"; // external CSS

function ContractEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [contract, setContract] = useState({
    startDate: "",
    endDate: "",
    terms: "",
    status: "ACTIVE",
  });

  // Fetch existing contract by ID
  useEffect(() => {
    fetch(`http://localhost:5001/api/contracts/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data) setContract(data);
      })
      .catch((err) => console.error("Error fetching contract:", err));
  }, [id]);

  const handleChange = (e) => {
    setContract({ ...contract, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch(`http://localhost:5001/api/contracts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contract),
    })
      .then((res) => {
        if (res.ok) {
          alert("Contract updated successfully!");
          navigate("/contracts");
        } else {
          alert("Failed to update contract.");
        }
      })
      .catch((err) => console.error("Error updating contract:", err));
  };

  return (
    <div className="contract-edit-container">
      <div className="contract-edit-card">
        <h2 className="contract-edit-title">✏️ Edit Contract</h2>

        <form onSubmit={handleSubmit} className="contract-edit-form">
          <input
            type="date"
            name="startDate"
            value={contract.startDate}
            onChange={handleChange}
            required
            className="contract-input"
          />
          <input
            type="date"
            name="endDate"
            value={contract.endDate}
            onChange={handleChange}
            required
            className="contract-input"
          />
          <textarea
            name="terms"
            placeholder="Terms"
            value={contract.terms}
            onChange={handleChange}
            required
            className="contract-input"
          />
          <select
            name="status"
            value={contract.status}
            onChange={handleChange}
            required
            className="contract-input"
          >
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>

          <button type="submit" className="contract-btn">
            💾 Update Contract
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContractEdit;
