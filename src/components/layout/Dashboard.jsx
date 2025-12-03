import React, { useState, useEffect } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../config/Firebase";

const Dashboard = () => {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    if (auth.currentUser) {
      setUserEmail(auth.currentUser.email);
    }
  }, []);

  const handleLogout = async () => {
    const confirmed = window.confirm("Are you sure you want to logout?");
    if (confirmed) {
      try {
        await signOut(auth);
        navigate("/login");
      } catch (error) {
        console.error("Error logging out:", error);
        alert("Failed to logout. Please try again.");
      }
    }
  };

  return (
    <div className="flex h-screen">
      {/* Left Sidebar */}
      <div className="w-1/3 bg-gradient-to-b from-blue-600 to-blue-800 flex flex-col text-white shadow-2xl">
        {/* User Info */}
        <div className="p-6 border-b border-blue-500">
          <h2 className="text-2xl font-bold mb-2">📚 Student Portal</h2>
          <p className="text-sm text-blue-200">👤 {userEmail}</p>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 flex flex-col justify-center items-center space-y-6 p-8">
          <Link
            to="/dashboard"
            className="w-full text-center text-lg font-medium border-2 border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300 shadow-lg"
          >
            🏠 Home
          </Link>

          <Link
            to="/students/add"
            className="w-full text-center text-lg font-medium border-2 border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300 shadow-lg"
          >
            ➕ Add Student
          </Link>

          <Link
            to="/students/list"
            className="w-full text-center text-lg font-medium border-2 border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300 shadow-lg"
          >
            📋 Student List
          </Link>
        </nav>

        {/* Logout Button */}
        <div className="p-6 border-t border-blue-500">
          <button
            onClick={handleLogout}
            className="w-full text-lg font-medium bg-red-500 px-6 py-3 rounded-lg hover:bg-red-600 transition-all duration-300 shadow-lg"
          >
            🚪 Logout
          </button>
        </div>
      </div>

      {/* Right Content Area */}
      <div className="w-2/3 bg-gray-100 flex justify-center items-center p-10">
        <div className="bg-white rounded-2xl shadow-2xl w-full h-full p-8 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
