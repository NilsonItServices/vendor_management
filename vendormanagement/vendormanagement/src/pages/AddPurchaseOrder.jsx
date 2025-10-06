import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./AddPurchaseOrder.css";

function AddPurchaseOrder() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [po, setPo] = useState({
    vendorId: "",
    contractId: "",
    item: "",
    quantity: "",
    price: "",
    status: "PENDING",
    expectedDelivery: "", 
  });

  const [vendors, setVendors] = useState([]);
  const [contracts, setContracts] = useState([]);
  const [filteredContracts, setFilteredContracts] = useState([]);

  // Load vendors & contracts
  useEffect(() => {
    fetch("http://localhost:5001/api/vendors")
      .then((r) => r.json())
      .then(setVendors)
      .catch((e) => console.error("Error loading vendors:", e));

    fetch("http://localhost:5001/api/contracts")
      .then((r) => r.json())
      .then(setContracts)
      .catch((e) => console.error("Error loading contracts:", e));
  }, []);

  // Load PO details if edit mode
  useEffect(() => {
    if (isEdit) {
      fetch(`http://localhost:5001/api/purchase-orders/${id}`)
        .then((r) => r.json())
        .then((data) => {
          console.log("Fetched PO:", data);
          setPo({
            vendorId: data.vendor?.vendorId || data.vendorId || "",
            contractId: data.contract?.contractId || data.contractId || "",
            item: data.item || "",
            quantity: data.quantity || "",
            price: data.price || "",
            status: data.status || "PENDING",
            // ✅ CRITICAL FIX: The backend now sends a simple date string ("YYYY-MM-DD")
            // so we can assign it directly without needing to split it.
            expectedDelivery: data.expectedDelivery || "", 
          });
        })
        .catch((e) => console.error("Error loading PO:", e));
    }
  }, [id, isEdit]);

  // Filter contracts by selected vendor
  useEffect(() => {
    if (!po.vendorId) {
      setFilteredContracts([]);
      setPo((p) => ({ ...p, contractId: "" }));
      return;
    }
    const vid = Number(po.vendorId);
    const fc = contracts.filter((c) => {
      const cVid = c.vendor ? (c.vendor.vendorId ?? c.vendorId) : c.vendorId;
      return Number(cVid) === vid;
    });
    setFilteredContracts(fc);

    if (po.contractId && !fc.some((c) => Number(c.contractId) === Number(po.contractId))) {
      setPo((p) => ({ ...p, contractId: "" }));
    }
  }, [po.vendorId, contracts, po.contractId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if ((name === "quantity" || name === "price") && value !== "" && Number(value) < 0) return;
    setPo((p) => ({ ...p, [name]: value }));
  };

  const total = (Number(po.quantity) || 0) * (Number(po.price) || 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!po.vendorId || !po.contractId || !po.item || !po.quantity || !po.price || !po.expectedDelivery) {
      alert("Please fill all required fields.");
      return;
    }

    const payload = {
      vendor: { vendorId: Number(po.vendorId) },
      contract: { contractId: Number(po.contractId) },
      item: po.item,
      quantity: Number(po.quantity),
      price: Number(po.price),
      status: po.status,
      expectedDelivery: po.expectedDelivery,
    };

    fetch(`http://localhost:5001/api/purchase-orders${isEdit ? `/${id}` : ""}`, {
      method: isEdit ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to save purchase order");
        return res.json();
      })
      .then(() => {
        alert(`Purchase Order ${isEdit ? "updated" : "created"} successfully!`);
        navigate("/purchase-orders");
      })
      .catch((err) => {
        console.error("Error saving PO:", err);
        alert("Error saving Purchase Order. Check console for details.");
      });
  };

  return (
    <div className="po-wrapper">
      <div className="po-box">
        <h2 className="po-title">
          {isEdit ? "✏️ Edit Purchase Order" : "➕ Add Purchase Order"}
        </h2>
        <form onSubmit={handleSubmit} className="po-form">
          {/* Vendor */}
          <div>
            <label>Vendor *</label>
            <select name="vendorId" value={po.vendorId} onChange={handleChange} required>
              <option value="">-- Select Vendor --</option>
              {vendors.map((v) => (
                <option key={v.vendorId} value={v.vendorId}>
                  {v.name}{v.preferred ? " (Preferred)" : ""}
                </option>
              ))}
            </select>
          </div>

          {/* Contract */}
          <div>
            <label>Contract *</label>
            <select name="contractId" value={po.contractId} onChange={handleChange} required>
              <option value="">
                {filteredContracts.length ? "-- Select Contract --" : "-- No contracts for selected vendor --"}
              </option>
              {filteredContracts.map((c) => (
                <option key={c.contractId} value={c.contractId}>
                  {`#${c.contractId} — ${c.vendor?.name ?? "Vendor"} (${c.startDate ?? ""} → ${c.endDate ?? ""})`}
                </option>
              ))}
            </select>
          </div>

          {/* Item */}
          <div>
            <label>Item *</label>
            <input
              name="item"
              value={po.item}
              onChange={handleChange}
              required
              placeholder="Item name / description"
            />
          </div>

          {/* Quantity & Price */}
          <div className="po-grid-2">
            <div>
              <label>Quantity *</label>
              <input type="number" name="quantity" min="1" value={po.quantity} onChange={handleChange} required />
            </div>
            <div>
              <label>Price (per unit) *</label>
              <input type="number" name="price" min="0" step="0.01" value={po.price} onChange={handleChange} required />
            </div>
          </div>

          {/* Total & Expected Delivery */}
          <div className="po-grid-2">
            <div>
              <label>Total</label>
              <input readOnly value={isNaN(total) ? "" : total.toLocaleString()} />
            </div>
            <div>
              <label>Expected Delivery *</label>
              <input
                type="date"
                name="expectedDelivery"
                value={po.expectedDelivery}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Status */}
          <div>
            <label>Status</label>
            <select name="status" value={po.status} onChange={handleChange}>
              <option value="PENDING">PENDING</option>
              <option value="APPROVED">APPROVED</option>
              <option value="RECEIVED">RECEIVED</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={!po.vendorId || !po.contractId || !po.item || !po.quantity || !po.price || !po.expectedDelivery}
            className="po-submit"
          >
            {isEdit ? "Update Purchase Order" : "Save Purchase Order"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddPurchaseOrder;