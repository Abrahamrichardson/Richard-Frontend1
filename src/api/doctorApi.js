import axios from "axios";

/* ================= AXIOS INSTANCE ================= */
const API = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL || "http://localhost:5000/api",
});

/* ================= TOKEN INTERCEPTOR ================= */
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* ================= DOCTOR APIS ================= */

// ✅ Doctor — Dashboard Summary
export const getDoctorSummary = () =>
  API.get("/doctor/summary");

// ✅ Doctor — Get My Appointments
export const getDoctorAppointments = () =>
  API.get("/appointments/doctor/my");

// ✅ Doctor — Update Appointment Status
export const updateAppointmentStatus = (id, status) =>
  API.put(`/appointments/${id}/status`, { status });

export default API;
