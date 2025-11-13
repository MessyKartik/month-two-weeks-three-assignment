import React from "react";
import { Link, Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="flex h-screen">
      {/* Left Side */}
      <div className="w-1/3 bg-blue-600 flex flex-col justify-center items-center text-white space-y-6">
        <h2 className="text-3xl font-bold mb-8">Dashboard</h2>

        <Link
          to="/addStudent"
          className="text-lg font-medium border border-white px-6 py-2 rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300"
        >
          ➕ Add Student 
        </Link>

        <Link
          to="/studentList"
          className="text-lg font-medium border border-white px-6 py-2 rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300"
        >
          📋 Student List
        </Link>
      </div>

      {/* Right Side */}
      <div className="w-2/3 bg-gray-900 flex justify-center items-center p-10">
        <div className="bg-white rounded-2xl shadow-lg w-full h-full p-8 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
