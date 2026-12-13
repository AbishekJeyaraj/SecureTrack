
import { useEffect, useState } from "react";
import {
  ShieldCheck,
  AlertTriangle,
  Clock,
  CheckCircle,
  LogOut
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import IncidentList from "../components/IncidentList";
import IncidentForm from "../components/IncidentForm";
import api from "../services/api";

function Dashboard() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const fetchIncidents = async () => {
    try {
      setError("");
      const response = await api.get("/incidents");
      setIncidents(response.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load dashboard statistics."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const stats = [
    {
      title: "Total Incidents",
      value: incidents.length,
      icon: ShieldCheck
    },
    {
      title: "Open Incidents",
      value: incidents.filter((i) => i.status === "Open").length,
      icon: AlertTriangle
    },
    {
      title: "In Progress",
      value: incidents.filter((i) => i.status === "In Progress").length,
      icon: Clock
    },
    {
      title: "Resolved",
      value: incidents.filter((i) => i.status === "Resolved").length,
      icon: CheckCircle
    },
    {
      title: "Closed Incidents",
      value: incidents.filter((i) => i.status === "Closed").length,
      icon: CheckCircle
    }
  ];

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-200">

      <header className="border-b border-slate-800 bg-[#111c30] px-6 py-5">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">

          <div className="flex items-center gap-3">
            <ShieldCheck size={30} className="text-blue-400" />

            <div>
              <h1 className="text-2xl font-bold text-white">
                SecureTrack
              </h1>
              <p className="text-slate-400 text-sm">
                Incident Management Dashboard
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg"
          >
            <LogOut size={17} />
            Logout
          </button>

        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">

        <h2 className="text-2xl font-bold text-white">
          Security Overview
        </h2>

        <p className="text-slate-400 mt-2 mb-8">
          Monitor and manage your security incidents.
        </p>

        {error && (
          <p className="text-red-400 mb-4 text-sm">
            {error}
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-5">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="bg-[#111c30] border border-slate-700 rounded-xl p-6"
              >
                <div className="flex justify-between items-center">
                  <p className="text-slate-400 text-sm">
                    {stat.title}
                  </p>

                  <Icon size={22} className="text-blue-400" />
                </div>

                <p className="text-3xl font-bold text-white mt-5">
                  {loading ? "..." : stat.value}
                </p>
              </div>
            );
          })}

        </div>

        <IncidentForm onIncidentCreated={fetchIncidents} />

        <IncidentList onIncidentUpdated={fetchIncidents} />

      </main>
    </div>
  );
}

export default Dashboard;
