import React, { useState } from "react";
import { getDatabase, ref, update } from "firebase/database";
import { app } from "../../config/Firebase";
import { useLocation, useNavigate } from "react-router-dom";

const UpdateStudent = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { roll, data } = location.state || {};

  const [formData, setFormData] = useState({
    name: data?.studentName || "",
    phone: data?.studentPhone || "",
    email: data?.studentEmail || "",
    address: data?.studentAddress || "",
    course: data?.studentCourse || "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!formData.name || !formData.phone) {
      setError("Name and Phone are required!");
      return;
    }

    setLoading(true);

    try {
      const db = getDatabase(app);
      const studentRef = ref(db, "students/" + roll);

      await update(studentRef, {
        studentName: formData.name,
        studentPhone: formData.phone,
        studentEmail: formData.email,
        studentAddress: formData.address,
        studentCourse: formData.course,
        updatedAt: new Date().toISOString(),
      });

      setSuccess(true);

      setTimeout(() => {
        navigate("/students/list");
      }, 1500);
    } catch (error) {
      console.error("Error updating student:", error);
      setError("Failed to update student. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!roll || !data) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 text-lg mb-4">Invalid student data!</p>
        <button
          onClick={() => navigate("/students/list")}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Back to Student List
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-green-600 mb-8">
        ✏️ Update Student
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-gray-100 p-3 rounded-lg">
          <p className="text-gray-600">
            <strong>Roll Number:</strong> {roll}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            type="text"
            placeholder="Student Name *"
            required
            className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none"
          />

          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            type="tel"
            placeholder="Phone Number *"
            required
            className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none"
          />
        </div>

        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          type="email"
          placeholder="Email (optional)"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none"
        />

        <input
          name="course"
          value={formData.course}
          onChange={handleChange}
          type="text"
          placeholder="Course (optional)"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none"
        />

        <textarea
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="Address (optional)"
          rows="3"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none"
        />

        {error && (
          <p className="text-red-600 text-sm text-center bg-red-50 py-2 rounded">
            ❌ {error}
          </p>
        )}

        {success && (
          <p className="text-green-600 text-sm text-center bg-green-50 py-2 rounded">
            ✅ Student updated successfully! Redirecting...
          </p>
        )}

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-green-600 text-white font-medium py-3 rounded-lg hover:bg-green-700 transition-all duration-300 disabled:opacity-50"
          >
            {loading ? "Updating..." : "Update Student"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/students/list")}
            className="flex-1 bg-gray-500 text-white font-medium py-3 rounded-lg hover:bg-gray-600 transition-all duration-300"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateStudent;