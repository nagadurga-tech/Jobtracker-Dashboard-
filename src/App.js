import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen text-white">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add" element={<JobForm />} />
            <Route path="/jobs" element={<JobList />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
