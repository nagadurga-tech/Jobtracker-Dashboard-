import React, { useEffect, useMemo, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  onSnapshot,
  deleteDoc,
  doc,
  updateDoc,
  orderBy,
  query,
} from "firebase/firestore";

const statusClasses = {
  Applied: "bg-blue-100 text-blue-700",
  Interview: "bg-yellow-100 text-yellow-700",
  Rejected: "bg-rose-100 text-rose-700",
  Offer: "bg-emerald-100 text-emerald-700",
};

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const q = query(collection(db, "jobs"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setJobs(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const filtered = useMemo(() => {
    return jobs.filter((j) => {
      const matchStatus = filter === "All" || j.status === filter;
      const matchSearch =
        j.company?.toLowerCase().includes(search.toLowerCase()) ||
        j.role?.toLowerCase().includes(search.toLowerCase());
      return matchStatus && matchSearch;
    });
  }, [jobs, filter, search]);

  const setStatus = async (id, s) => {
    await updateDoc(doc(db, "jobs", id), { status: s });
  };

  const remove = async (id) => {
    await deleteDoc(doc(db, "jobs", id));
  };

  return (
    <section className="p-4 sm:p-6 max-w-6xl mx-auto">
      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between mb-6">
        {/* Filter Buttons */}
        <div className="flex gap-2 flex-wrap justify-center sm:justify-start">
          {["All", "Applied", "Interview", "Rejected", "Offer"].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-full text-sm font-medium shadow-sm transition
                ${
                  filter === s
                    ? "bg-emerald-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <input
          className="px-4 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-emerald-400 outline-none text-gray-700 w-full sm:w-72"
          placeholder="🔍 Search company or role…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Job Cards */}
      <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((job) => (
          <article
            key={job.id}
            className="bg-white rounded-xl shadow-md border border-gray-200 p-5 hover:shadow-xl transition-transform hover:-translate-y-1"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-gray-800">
                  {job.role}
                </h3>
                <p className="text-gray-600">{job.company}</p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold self-start sm:self-auto ${statusClasses[job.status]}`}
              >
                {job.status}
              </span>
            </div>

            {/* Notes */}
            {job.notes && (
              <p className="mt-3 text-sm text-gray-600 italic">
                “{job.notes}”
              </p>
            )}

            {/* Actions */}
            <div className="mt-5 flex flex-wrap gap-2">
              <Action
                onClick={() => setStatus(job.id, "Interview")}
                label="Interview"
                color="bg-yellow-500"
              />
              <Action
                onClick={() => setStatus(job.id, "Offer")}
                label="Offer"
                color="bg-emerald-500"
              />
              <Action
                onClick={() => setStatus(job.id, "Rejected")}
                label="Reject"
                color="bg-rose-500"
              />
              <Action
                onClick={() => remove(job.id)}
                label="Delete"
                color="bg-gray-600"
              />
            </div>
          </article>
        ))}
      </div>

      {/* Empty State */}
      {filtered.length === 0 && (
        <p className="text-center mt-10 text-gray-500">
          No jobs found. Try changing filters or add new jobs 🚀
        </p>
      )}
    </section>
  );
}

function Action({ onClick, label, color }) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-xs font-semibold text-white ${color} hover:opacity-90 shadow-sm transition`}
    >
      {label}
    </button>
  );
}
