import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Link } from "react-router-dom";
import "./VendorAnalysis.css";

function VendorAnalysis() {
  const [vendors, setVendors] = useState([]);
  const [onTimeDeliveryRate, setOnTimeDeliveryRate] = useState(null); // ✅ New state for the metric

  const fetchVendors = async () => {
    try {
      const res = await fetch("http://localhost:5001/api/vendors");
      const data = await res.json();
      setVendors(data);
    } catch (err) {
      console.error("Error fetching vendors:", err);
    }
  };

  // ✅ New function to fetch the on-time delivery rate from the new API endpoint
  const fetchOnTimeDeliveryRate = async () => {
    try {
      const res = await fetch("http://localhost:5001/api/purchase-orders/metrics/on-time-delivery");
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      setOnTimeDeliveryRate(data.onTimeDeliveryRate);
    } catch (err) {
      console.error("Error fetching on-time delivery rate:", err);
      setOnTimeDeliveryRate(0); // Set to 0 on error to avoid breaking the chart
    }
  };

  useEffect(() => {
    fetchVendors();
    fetchOnTimeDeliveryRate(); // ✅ Fetch the new metric when the component loads
  }, []);

  // Calculate active and inactive vendor counts
  const activeCount = vendors.filter(v => v.status === "ACTIVE").length;
  const inactiveCount = vendors.filter(v => v.status === "INACTIVE").length;

  const vendorStatusData = [
    { name: 'Vendors', Active: activeCount, Inactive: inactiveCount },
  ];

  // ✅ Data for the new On-time Delivery chart
  const onTimeData = [
    { name: 'On-time Delivery', 'On-Time': onTimeDeliveryRate, 'Late': 100 - onTimeDeliveryRate },
  ];

  return (
    <div className="vendor-analysis-page">
      <div className="analysis-header">
        <h2>Vendor Analysis</h2>
        <Link to="/vendors" className="back-link">Back to Vendors</Link>
      </div>

      <div className="charts-container"> {/* ✅ New container for multiple charts */}
        <div className="chart-card">
          <h3>Active vs. Inactive Vendors</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={vendorStatusData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Active" fill="#22c55e" />
              <Bar dataKey="Inactive" fill="#dc2626" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* ✅ New Chart for On-time Delivery Rate */}
        <div className="chart-card">
          <h3>On-time Delivery Rate</h3>
          {onTimeDeliveryRate !== null ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={onTimeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip formatter={(value) => `${value.toFixed(2)}%`} />
                <Legend />
                <Bar dataKey="On-Time" fill="#3b82f6" />
                <Bar dataKey="Late" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p>Loading data...</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default VendorAnalysis;