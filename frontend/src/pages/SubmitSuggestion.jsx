import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Send, ArrowLeft, PlusCircle } from "lucide-react";
import toast from "react-hot-toast";
import PageHeader from "../components/PageHeader.jsx";
import api from "../api/axios.js";

const CATEGORIES = [
  "Safety",
  "Cost Reduction",
  "Process Improvement",
  "Environment",
  "Quality",
  "Technology & Automation",
  "Employee Welfare",
  "Other",
];

const PRIORITIES = ["Low", "Medium", "High", "Critical"];

const initialForm = {
  title: "",
  category: "",
  problemStatement: "",
  proposedSolution: "",
  expectedImpact: "",
  expectedBenefits: "",
  estimatedSavings: "",
  priority: "Medium",
};

const SubmitSuggestion = () => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const update = (key) => (e) => {
    setForm({
      ...form,
      [key]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await api.post("/suggestions", form);

      toast.success("Suggestion submitted successfully!");

      navigate(`/suggestions/${data.suggestion._id}`);
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Could not submit suggestion.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-blue-900 mb-4"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <PageHeader
          title="Submit a New Suggestion"
          subtitle="Describe the issue, your proposed solution, and its expected benefits."
          icon={PlusCircle}
        />

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-slate-200 shadow-lg p-6 space-y-5"
        >
          <Field
            label="Suggestion Title"
            required
            hint="Provide a short and meaningful title."
          >
            <input
              type="text"
              required
              value={form.title}
              onChange={update("title")}
              className="input w-full"
              placeholder="Enter suggestion title"
            />
          </Field>

          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Category" required>
              <select
                required
                value={form.category}
                onChange={update("category")}
                className="input w-full"
              >
                <option value="">Select Category</option>
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Priority">
              <select
                value={form.priority}
                onChange={update("priority")}
                className="input w-full"
              >
                {PRIORITIES.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
          </div>

          <Field label="Problem Statement" required>
            <textarea
              rows={4}
              required
              value={form.problemStatement}
              onChange={update("problemStatement")}
              className="input w-full resize-none"
              placeholder="Describe the problem..."
            />
          </Field>

          <Field label="Proposed Solution" required>
            <textarea
              rows={4}
              required
              value={form.proposedSolution}
              onChange={update("proposedSolution")}
              className="input w-full resize-none"
              placeholder="Describe your solution..."
            />
          </Field>

          <Field label="Expected Impact" required>
            <textarea
              rows={3}
              required
              value={form.expectedImpact}
              onChange={update("expectedImpact")}
              className="input w-full resize-none"
              placeholder="Expected impact..."
            />
          </Field>

          <Field label="Expected Benefits" required>
            <textarea
              rows={3}
              required
              value={form.expectedBenefits}
              onChange={update("expectedBenefits")}
              className="input w-full resize-none"
              placeholder="Expected benefits..."
            />
          </Field>

          <Field
            label="Estimated Savings"
            hint="Optional (Cost, Time, Resources)"
          >
            <input
              type="text"
              value={form.estimatedSavings}
              onChange={update("estimatedSavings")}
              className="input w-full"
              placeholder="₹ 50,000/year"
            />
          </Field>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-5 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 font-semibold"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 font-semibold disabled:opacity-50"
            >
              <Send size={16} />
              {loading ? "Submitting..." : "Submit Suggestion"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

const Field = ({ label, required, hint, children }) => (
  <div>
    <label className="block text-sm font-semibold text-slate-700 mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>

    {hint && <p className="text-xs text-slate-500 mb-2">{hint}</p>}

    {children}
  </div>
);

export default SubmitSuggestion;
