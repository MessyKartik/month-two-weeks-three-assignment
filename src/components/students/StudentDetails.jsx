import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const StudentDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { roll, data } = location.state || {};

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

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-blue-600 mb-8">
        👁️ Student Details
      </h2>

      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl shadow-xl p-8">
        {/* Header Section */}
        <div className="bg-white rounded-xl p-6 mb-6 shadow-md">
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            {data.studentName}
          </h3>
          <p className="text-blue-600 font-medium">Roll Number: {roll}</p>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-md">
            <p className="text-gray-500 text-sm mb-1">📞 Phone Number</p>
            <p className="text-gray-800 font-medium text-lg">
              {data.studentPhone}
            </p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-md">
            <p className="text-gray-500 text-sm mb-1">✉️ Email</p>
            <p className="text-gray-800 font-medium text-lg">
              {data.studentEmail || "Not provided"}
            </p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-md">
            <p className="text-gray-500 text-sm mb-1">📚 Course</p>
            <p className="text-gray-800 font-medium text-lg">
              {data.studentCourse || "Not provided"}
            </p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-md">
            <p className="text-gray-500 text-sm mb-1">📅 Created At</p>
            <p className="text-gray-800 font-medium text-sm">
              {formatDate(data.createdAt)}
            </p>
          </div>
        </div>

        {/* Address Section */}
        {data.studentAddress && (
          <div className="bg-white rounded-xl p-4 shadow-md mb-6">
            <p className="text-gray-500 text-sm mb-2">🏠 Address</p>
            <p className="text-gray-800 font-medium">{data.studentAddress}</p>
          </div>
        )}

        {/* Last Updated */}
        {data.updatedAt && (
          <div className="bg-white rounded-xl p-4 shadow-md mb-6">
            <p className="text-gray-500 text-sm mb-1">🔄 Last Updated</p>
            <p className="text-gray-800 font-medium text-sm">
              {formatDate(data.updatedAt)}
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={() =>
              navigate("/students/update", { state: { roll, data } })
            }
            className="flex-1 bg-green-600 text-white font-medium py-3 rounded-lg hover:bg-green-700 transition-all duration-300"
          >
            ✏️ Edit Student
          </button>

          <button
            onClick={() => navigate("/students/list")}
            className="flex-1 bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition-all duration-300"
          >
            📋 Back to List
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentDetails;
