import React, { useEffect, useMemo, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot } from "firebase/firestore";
import { Link } from "react-router-dom";

const STATUS = ["Applied", "Interview", "Rejected", "Offer"];

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "jobs"), (snap) => {
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setJobs(data);
    });
    return () => unsub();
  }, []);

  const counts = useMemo(() => {
    const base = { Applied: 0, Interview: 0, Rejected: 0, Offer: 0 };
    jobs.forEach((j) => {
      base[j.status] = (base[j.status] || 0) + 1;
    });
    return base;
  }, [jobs]);

  const total = jobs.length || 1;
  const percent = (n) => Math.round((n / total) * 100);

  return (
    <section className="grid lg:grid-cols-3 gap-6">
      {/* Summary */}
      <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-lg border border-gray-200">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center sm:text-left">
          Overview
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <Card title="Applied" value={counts.Applied} badge="bg-blue-500" />
          <Card title="Interview" value={counts.Interview} badge="bg-yellow-400" />
          <Card title="Rejected" value={counts.Rejected} badge="bg-rose-500" />
          <Card title="Offer" value={counts.Offer} badge="bg-emerald-500" />
        </div>

        {/* Progress bars */}
        <div className="mt-8 space-y-4">
          {STATUS.map((s) => (
            <Bar key={s} label={s} value={percent(counts[s])} color={colorFor(s)} />
          ))}
        </div>

        {/* Link */}
        <div className="mt-8 text-center sm:text-left">
          <Link
            to="/jobs"
            className="inline-block bg-gray-100 hover:bg-gray-200 px-5 py-2 rounded-md text-gray-700 font-medium"
          >
            View All Jobs →
          </Link>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
        <h3 className="text-xl font-bold text-gray-800 text-center sm:text-left">
          Quick Actions
        </h3>
        <p className="text-gray-600 mt-2 text-center sm:text-left">
          Add new applications and track your journey in real-time.
        </p>
        <div className="flex justify-center sm:justify-start">
          <Link
            to="/add"
            className="mt-6 inline-block bg-emerald-500 hover:bg-emerald-600 px-5 py-2 rounded-md font-semibold text-white"
          >
            + Add New Job
          </Link>
        </div>

        <div className="mt-8 text-sm text-gray-600 text-center sm:text-left">
          Total Applications:{" "}
          <strong className="text-gray-900">{jobs.length}</strong>
        </div>
      </div>
    </section>
  );
}

function Card({ title, value, badge }) {
  return (
    <div className="rounded-lg p-4 bg-white border border-gray-200 shadow hover:shadow-md transition text-center sm:text-left">
      <div className="flex items-center justify-center sm:justify-between">
        <span className="text-sm text-gray-600">{title}</span>
        <span className={`hidden sm:inline-block w-2.5 h-2.5 rounded-full ${badge}`} />
      </div>
      <div className="mt-2 text-3xl font-extrabold text-gray-800">{value}</div>
    </div>
  );
}

function Bar({ label, value, color }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1 text-gray-700">
        <span>{label}</span>
        <span className="opacity-70">{value}%</span>
      </div>
      <div className="h-3 rounded-full bg-gray-200 overflow-hidden">
        <div
          className={`h-full ${color} transition-all`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

function colorFor(status) {
  switch (status) {
    case "Applied": return "bg-blue-500";
    case "Interview": return "bg-yellow-400";
    case "Rejected": return "bg-rose-500";
    case "Offer": return "bg-emerald-500";
    default: return "bg-gray-400";
  }
}
