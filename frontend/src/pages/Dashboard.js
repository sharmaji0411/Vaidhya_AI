import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Dashboard() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/appointments', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setAppointments(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">VaidhyaAI - Welcome Dr. {user.name}</h1>
        <button onClick={handleLogout} className="bg-red-600 px-3 py-1 rounded hover:bg-red-700 transition">Logout</button>
      </header>

      <main className="container mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-6">Your Appointments</h2>
        {loading ? (
          <p>Loading appointments...</p>
        ) : appointments.length === 0 ? (
          <p>No appointments found.</p>
        ) : (
          <div className="space-y-4">
            {appointments.map(app => (
              <div key={app._id} className="bg-white p-4 rounded shadow flex flex-col md:flex-row justify-between items-start md:items-center">
                <div>
                  <p className="font-semibold text-lg">{app.patientName}</p>
                  <p className="text-gray-600">{app.symptoms}</p>
                  <p className="text-sm text-gray-500">Phone: {app.patientPhone}</p>
                  <p className="text-sm text-gray-500">Date: {new Date(app.appointmentDate).toLocaleString()}</p>
                  <p className="text-sm text-gray-500">Status: <span className="font-semibold">{app.status}</span></p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
