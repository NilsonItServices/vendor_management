import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddContract.css";

function AddContract() {
  const navigate = useNavigate();

  // dropdown data
  const [vendors, setVendors] = useState([]);

  // form state
  const [form, setForm] = useState({
    vendorId: "",
    startDate: "",
    endDate: "",
    terms: "",
    status: "ACTIVE",
  });

  // load vendors for dropdown
  useEffect(() => {
    fetch("http://localhost:5001/api/vendors")
      .then((r) => r.json())
      .then(setVendors)
      .catch((e) => console.error("Error loading vendors:", e));
  }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();

    const payload = {
      vendor: { vendorId: Number(form.vendorId) },
      startDate: form.startDate,
      endDate: form.endDate,
      terms: form.terms,
      status: form.status,
    };

    fetch("http://localhost:5001/api/contracts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to save contract");
        return res.json();
      })
      .then(() => {
        alert("Contract added ✅");
        navigate("/contracts");
      })
      .catch((err) => {
        console.error(err);
        alert("Error adding contract ❌");
      });
  };

  return (
    <div className="add-contract-wrapper">
      <div className="add-contract-box">
        <h2 className="add-contract-title">
          <span style={{ marginRight: "6px" }}>➕</span> Add Contract
        </h2>

        <form onSubmit={onSubmit} className="add-contract-form">
          {/* Vendor dropdown */}
          <div>
            <label>Vendor</label>
            <select
              name="vendorId"
              value={form.vendorId}
              onChange={onChange}
              required
            >
              <option value="">-- Select Vendor --</option>
              {vendors.map((v) => (
                <option key={v.vendorId} value={v.vendorId}>
                  {v.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Start Date</label>
            <input
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={onChange}
              required
            />
          </div>

          <div>
            <label>End Date</label>
            <input
              type="date"
              name="endDate"
              value={form.endDate}
              onChange={onChange}
              required
            />
          </div>

          <div>
            <label>Terms</label>
            <input
              type="text"
              name="terms"
              placeholder="e.g., Net 30"
              value={form.terms}
              onChange={onChange}
              required
            />
          </div>

          <div>
            <label>Status</label>
            <select
              name="status"
              value={form.status}
              onChange={onChange}
            >
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>

          <button type="submit" className="add-contract-submit">
            Save Contract
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddContract;
