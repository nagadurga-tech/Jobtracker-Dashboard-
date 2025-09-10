import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function JobForm() {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [notes, setNotes] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    if (!company.trim() || !role.trim()) return;

    await addDoc(collection(db, "jobs"), {
      company,
      role,
      status,
      notes,
      createdAt: Timestamp.now(),
    });

    navigate("/jobs");
  };

  return (
    <div className="max-w-2xl mx-auto bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-6 sm:p-8 border border-gray-700 shadow-xl">
      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6 tracking-tight text-center sm:text-left">
        Add Job Application
      </h2>

      <form onSubmit={submit} className="grid gap-6">
        {/* Company */}
        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">
            Company
          </label>
          <input
            className="w-full p-3 rounded-lg bg-gray-100 focus:ring-2 focus:ring-emerald-500 focus:outline-none text-gray-900 placeholder-gray-500"
            placeholder="e.g. Google"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>

        {/* Role */}
        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">
            Role / Position
          </label>
          <input
            className="w-full p-3 rounded-lg bg-gray-100 focus:ring-2 focus:ring-emerald-500 focus:outline-none text-gray-900 placeholder-gray-500"
            placeholder="e.g. Frontend Developer"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
        </div>

        {/* Status */}
        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">
            Status
          </label>
          <select
            className="w-full p-3 rounded-lg bg-gray-100 focus:ring-2 focus:ring-emerald-500 focus:outline-none text-gray-900"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>Applied</option>
            <option>Interview</option>
            <option>Rejected</option>
            <option>Offer</option>
          </select>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">
            Notes
          </label>
          <input
            className="w-full p-3 rounded-lg bg-gray-100 focus:ring-2 focus:ring-emerald-500 focus:outline-none text-gray-900 placeholder-gray-500"
            placeholder="Add notes (optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        {/* Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full sm:w-auto sm:px-8 bg-emerald-500 hover:bg-emerald-600 text-white p-3 rounded-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg block mx-auto sm:mx-0"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
