import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Dashboard from "./components/layout/Dashboard";
import AddStudent from "./components/students/AddStudent";
import StudentList from "./components/students/StudentList";
import UpdateStudent from "./components/students/UpdateStudent";
import StudentDetails from "./components/students/StudentDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={
              <div className="text-center py-20">
                <h1 className="text-4xl font-bold text-gray-700 mb-4">
                  Welcome to Student Portal! 🎓
                </h1>
                <p className="text-gray-500 text-lg">
                  Select an option from the menu to get started
                </p>
              </div>
            }
          />
        </Route>

        <Route
          path="/students/add"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<AddStudent />} />
        </Route>

        <Route
          path="/students/list"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<StudentList />} />
        </Route>

        <Route
          path="/students/update"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<UpdateStudent />} />
        </Route>

        <Route
          path="/students/view"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<StudentDetails />} />
        </Route>

        {/* 404 Route */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
