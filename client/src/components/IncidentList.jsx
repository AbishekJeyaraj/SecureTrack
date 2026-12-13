
import { useEffect, useState } from "react";
import { RefreshCw, Pencil, Trash2, X } from "lucide-react";
import api from "../services/api";

function IncidentList({ onIncidentUpdated }) {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [editData, setEditData] = useState({
    title: "",
    description: "",
    category: "",
    severity: "Low",
    status: "Open"
  });

  const [isAdmin, setIsAdmin] = useState(false);

  const fetchIncidents = async () => {
    try {
      setError("");
      const response = await api.get("/incidents");
      setIncidents(response.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to fetch incidents."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    try {
      const user = JSON.parse(sessionStorage.getItem("user") || "{}");
      setIsAdmin(user.role === "Admin");
    } catch {
      setIsAdmin(false);
    }

    fetchIncidents();
  }, []);

  const startEditing = (incident) => {
    setEditingId(incident._id);

    setEditData({
      title: incident.title || "",
      description: incident.description || "",
      category: incident.category || "",
      severity: incident.severity || "Low",
      status: incident.status || "Open"
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setError("");

      await api.put(`/incidents/${editingId}`, editData);

      setEditingId(null);
      await fetchIncidents();

      // Refresh Dashboard statistics
      onIncidentUpdated?.();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update incident."
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this incident?")) {
      return;
    }

    try {
      setError("");

      await api.delete(`/incidents/${id}`);

      await fetchIncidents();

      // Refresh Dashboard statistics
      onIncidentUpdated?.();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete incident."
      );
    }
  };

  return (
    <section className="mt-8 bg-[#111c30] border border-slate-700 rounded-xl p-6">

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">
          Recent Incidents
        </h2>

        <button
          type="button"
          onClick={fetchIncidents}
          className="flex items-center gap-2 text-blue-400"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && (
        <p className="text-red-400 mb-4 text-sm">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-slate-400">Loading incidents...</p>
      ) : incidents.length === 0 ? (
        <p className="text-slate-400">No incidents found.</p>
      ) : (
        <div className="space-y-4">
          {incidents.map((incident) => (
            <div
              key={incident._id}
              className="border border-slate-700 rounded-lg p-4"
            >
              {editingId === incident._id ? (
                <form onSubmit={handleUpdate} className="space-y-3">

                  <input
                    required
                    value={editData.title}
                    onChange={(e) =>
                      setEditData({ ...editData, title: e.target.value })
                    }
                    placeholder="Title"
                    className="w-full bg-[#0b1120] border border-slate-700 rounded-lg p-3 text-white"
                  />

                  <textarea
                    required
                    value={editData.description}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        description: e.target.value
                      })
                    }
                    placeholder="Description"
                    className="w-full bg-[#0b1120] border border-slate-700 rounded-lg p-3 text-white"
                  />

                  <input
                    required
                    value={editData.category}
                    onChange={(e) =>
                      setEditData({ ...editData, category: e.target.value })
                    }
                    placeholder="Category"
                    className="w-full bg-[#0b1120] border border-slate-700 rounded-lg p-3 text-white"
                  />

                  <select
                    value={editData.severity}
                    onChange={(e) =>
                      setEditData({ ...editData, severity: e.target.value })
                    }
                    className="w-full bg-[#0b1120] border border-slate-700 rounded-lg p-3 text-white"
                  >
                    {["Low", "Medium", "High", "Critical"].map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>

                  <select
                    value={editData.status}
                    onChange={(e) =>
                      setEditData({ ...editData, status: e.target.value })
                    }
                    className="w-full bg-[#0b1120] border border-slate-700 rounded-lg p-3 text-white"
                  >
                    {["Open", "In Progress", "Resolved", "Closed"].map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                      Save Changes
                    </button>

                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="bg-slate-700 text-white px-4 py-2 rounded-lg"
                    >
                      <X size={16} className="inline mr-1" />
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex flex-col sm:flex-row justify-between gap-4">

                  <div>
                    <h3 className="font-semibold text-white">
                      {incident.title}
                    </h3>

                    <p className="text-slate-400 text-sm mt-2">
                      {incident.description}
                    </p>

                    <p className="text-slate-400 text-xs mt-2">
                      {incident.category} | {incident.severity} | {incident.status}
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => startEditing(incident)}
                      className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                    >
                      <Pencil size={16} />
                      Edit
                    </button>

                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => handleDelete(incident._id)}
                        className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default IncidentList;
