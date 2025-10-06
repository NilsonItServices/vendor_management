import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Link } from "react-router-dom";
import "./ContractAnalysis.css";

function ContractAnalysis() {
  const [contracts, setContracts] = useState([]);

  const fetchContracts = async () => {
    try {
      const res = await fetch("http://localhost:5001/api/contracts");
      const data = await res.json();
      setContracts(data);
    } catch (err) {
      console.error("Error fetching contracts:", err);
    }
  };

  useEffect(() => {
    fetchContracts();
  }, []);

  // Calculate active and inactive contract counts
  const activeCount = contracts.filter(c => c.status && c.status.toLowerCase() === "active").length;
  const inactiveCount = contracts.filter(c => c.status && c.status.toLowerCase() === "inactive").length;

  const data = [
    { name: 'Contracts', Active: activeCount, Inactive: inactiveCount },
  ];

  return (
    <div className="contract-analysis-page">
      <div className="analysis-header">
        <h2>Contract Analysis</h2>
        <Link to="/contracts" className="back-link">Back to Contracts</Link>
      </div>

      <div className="chart-card">
        <h3>Active vs. Inactive Contracts</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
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
    </div>
  );
}

export default ContractAnalysis;