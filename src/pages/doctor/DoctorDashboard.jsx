
import React from "react";
import SummaryCards from "./SummaryCards";

export default function DoctorDashboard() {
  return (
    <>
      <h3 className="mb-4">👨‍⚕️ Doctor Dashboard</h3>

      {/* SUMMARY CARDS */}
      <SummaryCards />

      {/* OPTIONAL: add charts later */}
      <div className="row mt-4">
        <div className="col-md-6">
          <div className="card p-3 shadow-sm">
            <h6>Monthly Appointments</h6>
            <p className="text-muted">Chart coming soon</p>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card p-3 shadow-sm">
            <h6>Status Distribution</h6>
            <p className="text-muted">Chart coming soon</p>
          </div>
        </div>
      </div>
    </>
  );
}
