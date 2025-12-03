import React, { useEffect, useState } from "react";
import { getDatabase, onValue, ref, remove } from "firebase/database";
import { app } from "../../config/Firebase";
import { useNavigate } from "react-router-dom";

const StudentList = () => {
  const [studentData, setStudentData] = useState({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const db = getDatabase(app);
    const studentRef = ref(db, "students");

    const unsubscribe = onValue(studentRef, (snapshot) => {
      const data = snapshot.val();
      setStudentData(data || {});
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const deleteStudent = (roll) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmed) {
      const db = getDatabase(app);
      const studentRef = ref(db, "students/" + roll);
      remove(studentRef)
        .then(() => {
          alert("🗑️ Student deleted successfully!");
        })
        .catch((error) => {
          console.error("Error deleting student:", error);
          alert("Failed to delete student. Please try again.");
        });
    }
  };

  const viewDetails = (roll, data) => {
    navigate("/students/view", { state: { roll, data } });
  };

  const updateStudent = (roll, data) => {
    navigate("/students/update", { state: { roll, data } });
  };

  // Filter students based on search term
  const filteredStudents = Object.entries(studentData).filter(
    ([roll, data]) =>
      data.studentName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      roll.includes(searchTerm) ||
      data.studentPhone?.includes(searchTerm)
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
        📋 Student List
      </h1>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="🔍 Search by name, roll, or phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-400 outline-none"
        />
      </div>

      {/* Student Cards */}
      {filteredStudents.length > 0 ? (
        <div className="space-y-4">
          {filteredStudents.map(([roll, data]) => (
            <div
              key={roll}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl shadow-md hover:shadow-xl p-6 transition-all duration-300 border-l-4 border-blue-600"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {data.studentName}
                  </h3>
                  <div className="space-y-1 text-gray-600">
                    <p>🎓 Roll: {roll}</p>
                    <p>📞 Phone: {data.studentPhone}</p>
                    {data.studentEmail && <p>✉️ Email: {data.studentEmail}</p>}
                    {data.studentCourse && <p>📚 Course: {data.studentCourse}</p>}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => viewDetails(roll, data)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 text-sm"
                  >
                    👁️ View
                  </button>

                  <button
                    onClick={() => updateStudent(roll, data)}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition duration-200 text-sm"
                  >
                    ✏️ Edit
                  </button>

                  <button
                    onClick={() => deleteStudent(roll)}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-200 text-sm"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            {searchTerm
              ? "No students found matching your search."
              : "No students available. Add a student to get started!"}
          </p>
        </div>
      )}

      {/* Statistics */}
      {Object.keys(studentData).length > 0 && (
        <div className="mt-8 p-4 bg-blue-100 rounded-lg text-center">
          <p className="text-blue-800 font-medium">
            Total Students: {Object.keys(studentData).length} | Showing:{" "}
            {filteredStudents.length}
          </p>
        </div>
      )}
    </div>
  );
};

export default StudentList;