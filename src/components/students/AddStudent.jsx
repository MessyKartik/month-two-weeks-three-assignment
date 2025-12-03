import React, { useState } from "react";
import { getDatabase, ref, set, get } from "firebase/database";
import { app } from "../../config/Firebase";
import { useNavigate } from "react-router-dom";

const AddStudent = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    roll: "",
    name: "",
    phone: "",
    email: "",
    address: "",
    course: "",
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

    if (!formData.roll || !formData.name || !formData.phone) {
      setError("Please fill all required fields!");
      return;
    }

    setLoading(true);

    try {
      const db = getDatabase(app);
      const studentRef = ref(db, "students/" + formData.roll);

      // Check if student already exists
      const snapshot = await get(studentRef);
      if (snapshot.exists()) {
        setError("Student with this roll number already exists!");
        setLoading(false);
        return;
      }

      // Add student
      await set(studentRef, {
        studentName: formData.name,
        studentPhone: formData.phone,
        studentEmail: formData.email,
        studentAddress: formData.address,
        studentCourse: formData.course,
        createdAt: new Date().toISOString(),
      });

      setSuccess(true);
      setFormData({
        roll: "",
        name: "",
        phone: "",
        email: "",
        address: "",
        course: "",
      });

      setTimeout(() => {
        navigate("/students/list");
      }, 1500);
    } catch (error) {
      console.error("Error adding student:", error);
      setError("Failed to add student. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-blue-600 mb-8">
        ➕ Add New Student
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <input
            name="roll"
            value={formData.roll}
            onChange={handleChange}
            type="number"
            placeholder="Roll No. *"
            required
            className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            type="text"
            placeholder="Student Name *"
            required
            className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            type="tel"
            placeholder="Phone Number *"
            required
            className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            type="email"
            placeholder="Email (optional)"
            className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        <input
          name="course"
          value={formData.course}
          onChange={handleChange}
          type="text"
          placeholder="Course (optional)"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-400 outline-none"
        />

        <textarea
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="Address (optional)"
          rows="3"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-400 outline-none"
        />

        {error && (
          <p className="text-red-600 text-sm text-center bg-red-50 py-2 rounded">
            ❌ {error}
          </p>
        )}

        {success && (
          <p className="text-green-600 text-sm text-center bg-green-50 py-2 rounded">
            ✅ Student added successfully! Redirecting...
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 disabled:opacity-50"
        >
          {loading ? "Adding Student..." : "Add Student"}
        </button>
      </form>
    </div>
  );
};

export default AddStudent;