import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./PurchaseOrder.css";

function PurchaseOrders() {
  const [purchaseOrders, setPurchaseOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const fetchPurchaseOrders = async () => {
    try {
      let apiUrl = "http://localhost:5001/api/purchase-orders";
      const params = [];
      if (statusFilter !== "All") {
        params.push(`status=${encodeURIComponent(statusFilter)}`);
      }
      if (searchTerm) {
        params.push(`search=${encodeURIComponent(searchTerm)}`);
      }
      if (params.length > 0) {
        apiUrl += `?${params.join("&")}`;
      }
      const r = await fetch(apiUrl);
      if (!r.ok) {
        throw new Error(`HTTP error! status: ${r.status}`);
      }
      const data = await r.json();
      setPurchaseOrders(data);
    } catch (e) {
      console.error("Error loading POs:", e);
    }
  };

  useEffect(() => {
    fetchPurchaseOrders();
  }, [statusFilter, searchTerm]);

  const formatDate = (d) => {
    if (!d) return "";
    try {
      if (typeof d === "string" && d.match(/^\d{4}-\d{2}-\d{2}$/)) {
        return d;
      }
      const date = new Date(d);
      return date.toLocaleDateString();
    } catch {
      return d;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this Purchase Order?")) return;

    try {
      const res = await fetch(`http://localhost:5001/api/purchase-orders/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchPurchaseOrders(); // ✅ Refresh the list after a successful delete
        alert("Purchase Order deleted!");
      } else {
        alert("Failed to delete Purchase Order.");
      }
    } catch (err) {
      console.error("Error deleting PO:", err);
      alert("Error deleting PO.");
    }
  };

  const handleEdit = (id) => {
    navigate(`/purchase-orders/edit/${id}`);
  };

  return (
    <div className="po-container">
      <div className="po-header">
        <h2 className="po-title">Purchase Orders</h2>
        <div className="po-actions-container">
          <input
            type="text"
            placeholder="Search by ID or Item"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="po-search-box"
          />
          <Link to="/purchase-orders/analysis" className="po-analysis-link">
            Analysis
          </Link>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="po-status-filter"
          >
            <option value="All">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="APPROVED">Approved</option>
            <option value="RECEIVED">Received</option>
          </select>
          <button
            onClick={() => navigate("/purchase-orders/add")}
            className="po-add-btn"
          >
            <span className="po-add-icon">+</span> Add Purchase Order
          </button>
        </div>
      </div>

      <div className="table-container">
        <table className="po-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Vendor</th>
              <th>Contract</th>
              <th>Item</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
              <th>Status</th>
              <th>Expected Delivery</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {purchaseOrders.length > 0 ? (
              purchaseOrders.map((po, index) => (
                <tr
                  key={po.poId || po.id}
                  className={index % 2 === 0 ? "even-row" : "odd-row"}
                >
                  <td>{po.poId ?? po.id ?? "-"}</td>
                  <td>{po.vendor?.name ?? "N/A"}</td>
                  <td>
                    {po.contract
                      ? `#${po.contract.contractId ?? po.contractId}`
                      : "N/A"}
                  </td>
                  <td>{po.item}</td>
                  <td>{po.quantity}</td>
                  <td>
                    {typeof po.price === "number"
                      ? po.price.toLocaleString()
                      : po.price}
                  </td>
                  <td>
                    {(() => {
                      const q = Number(po.quantity) || 0;
                      const p = Number(po.price) || 0;
                      return (q * p).toLocaleString();
                    })()}
                  </td>
                  <td>{po.status}</td>
                  <td>{formatDate(po.expectedDelivery)}</td>
                  <td>{formatDate(po.createdAt)}</td>
                  <td>
                    <button
                      className="po-btn edit"
                      onClick={() => handleEdit(po.poId || po.id)}
                    >
                      Edit
                    </button>
                    <button
                      className="po-btn delete"
                      onClick={() => handleDelete(po.poId || po.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="11" className="po-empty">
                  No purchase orders found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PurchaseOrders;