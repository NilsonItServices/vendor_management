import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";   // ✅ new import

import ContractEdit from "./pages/ContractEdit";
import Dashboard from "./pages/Dashboard";
import Vendors from "./pages/Vendors";
import AddVendor from "./pages/AddVendor";
import Contracts from "./pages/Contracts";
import AddContract from "./pages/AddContract";
import PurchaseOrders from "./pages/PurchaseOrders";
import AddPurchaseOrder from "./pages/AddPurchaseOrder";
import AboutUs from "./pages/AboutUs";
import VendorAnalysis from "./pages/VendorAnalysis";
import ContractAnalysis from "./pages/ContractAnalysis";
import PurchaseOrderAnalysis from "./pages/PurchaseOrderAnalysis";

import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <Header />   {/* ✅ added header */}
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/vendors" element={<Vendors />} />
            <Route path="/vendors/add" element={<AddVendor />} />
            <Route path="/vendors/analysis" element={<VendorAnalysis />} />
            <Route path="/contracts" element={<Contracts />} />
            <Route path="/contracts/add" element={<AddContract />} />
            <Route path="/contracts/edit/:id" element={<ContractEdit />} />
            <Route path="/contracts/analysis" element={<ContractAnalysis />} />
            <Route path="/purchase-orders" element={<PurchaseOrders />} />
            <Route path="/purchase-orders/add" element={<AddPurchaseOrder />} />
            <Route path="/purchase-orders/edit/:id" element={<AddPurchaseOrder />} />
            <Route path="/purchase-orders/analysis" element={<PurchaseOrderAnalysis />} />
            <Route path="/about-us" element={<AboutUs />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
