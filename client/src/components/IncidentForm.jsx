
import { useState } from "react";
import { PlusCircle } from "lucide-react";
import api from "../services/api";

function IncidentForm({ onIncidentCreated }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    severity: "Low",
    category: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await api.post("/incidents", formData);

      setSuccess("Incident created successfully!");

      setFormData({
        title: "",
        description: "",
        severity: "Low",
        category: ""
      });

      onIncidentCreated?.(response.data.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to create incident. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mt-8 bg-[#111c30] border border-slate-700 rounded-xl p-6">
      <div className="flex items-center gap-2 mb-6">
        <PlusCircle className="text-blue-400" size={22} />
        <h3 className="text-lg font-semibold text-white">
          Report New Incident
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm text-slate-300 mb-2">
            Incident Title
          </label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Example: Suspicious login attempt"
            required
            className="w-full bg-[#0b1120] border border-slate-700 rounded-lg p-3 text-white outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm text-slate-300 mb-2">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe what happened..."
            required
            rows={4}
            className="w-full bg-[#0b1120] border border-slate-700 rounded-lg p-3 text-white outline-none focus:border-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Category
            </label>
            <input
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="Example: Phishing"
              required
              className="w-full bg-[#0b1120] border border-slate-700 rounded-lg p-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Severity
            </label>
            <select
              name="severity"
              value={formData.severity}
              onChange={handleChange}
              className="w-full bg-[#0b1120] border border-slate-700 rounded-lg p-3 text-white outline-none focus:border-blue-500"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>
        </div>

        {error && <p className="text-red-400 text-sm">{error}</p>}
        {success && <p className="text-green-400 text-sm">{success}</p>}

        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold px-5 py-3 rounded-lg"
        >
          <PlusCircle size={18} />
          {loading ? "Creating..." : "Create Incident"}
        </button>
      </form>
    </section>
  );
}

export default IncidentForm;

