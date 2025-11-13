import React, { useEffect, useState } from "react";
import { getDatabase, onValue, ref, remove } from "firebase/database";
import { app } from "../Firebase";
import { useNavigate } from "react-router-dom";

const StudentList = () => {
  const [studentData, setStudentData] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const db = getDatabase(app);
    const studentRef = ref(db, "user");
    onValue(studentRef, (snapshot) => {
      const data = snapshot.val();
      console.log("Student Data:", data);
      setStudentData(data || {});
    });
  }, []);

  const deleteData = (key) => {
    const db = getDatabase(app);
    const studentRef = ref(db, "user/" + key);
    remove(studentRef)
      .then(() => alert("🗑️ Student deleted successfully"))
      .catch((error) => console.error("Error deleting student:", error));
  };

  return (
    <div className="p-8 min-h-screen bg-gradient-to-r from-blue-50 to-indigo-100">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
        📋 Student List
      </h1>

      {studentData && Object.keys(studentData).length > 0 ? (
        <div className="space-y-4 max-w-3xl mx-auto">
          {Object.entries(studentData).map(([key, value]) => (
            <div
              key={key}
              className="flex justify-between items-center bg-white rounded-xl shadow-md hover:shadow-lg p-5 transition-all duration-300"
            >
              <div>
                <p className="text-lg font-semibold text-gray-800">
                  {value.StudentName || value.studentName}
                </p>
                <p className="text-gray-500 text-sm">📞 {value.studentPhone}</p>
              </div>

              <div className="flex gap-3">
                {/* Update Button */}
                <button
                  onClick={() =>
                    navigate("/updateStudent", { state: [key, value] })
                  }
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition duration-200 shadow-sm"
                >
                  ✏️ Update
                </button>

                {/* Delete Button */}
                <button
                  onClick={() => deleteData(key)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-200 shadow-sm"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600 text-lg mt-8">
          No student data available.
        </p>
      )}
    </div>
  );
};

export default StudentList;
