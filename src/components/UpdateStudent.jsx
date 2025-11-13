import { getDatabase, ref, set, update } from "firebase/database";
import React, { useState } from "react";
import { app } from "../Firebase";
import { useLocation, useNavigate } from "react-router-dom";

const UpdateStudent = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState(location.state[1].studentName);
  const [phone, setPhone] = useState(location.state[1].studentPhone);
  const [roll, setRoll] = useState(location.state[0]);
  const [success, setSuccess] = useState(false);

  console.log(location);

  const handleSubmit = (e) => {
    e.preventDefault();

    const db = getDatabase(app);
    const studentRef = ref(db, "user/" + location.state[0]);
    update(studentRef, { studentName: name, studentPhone: phone })
      .then(() => {
        setSuccess(true);

        console.log("Student Updated successfully!");
        navigate("/studentList");
      })
      .catch((error) => {
        console.error("Error updating student:", error);
      });

    console.log(name, phone);

    console.log("ok");
  };
  return (
    <div className="flex justify-center items-center">
      <div className=" rounded-2xl p-10 w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center text-blue-600 mb-6">
          ➕ Add Student
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            disabled
            value={roll}
            onChange={(e) => setRoll(e.target.value)}
            type="number"
            placeholder="Roll No."
            className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Student Name"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            type="number"
            placeholder="Phone Number"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition-all duration-300"
          >
            Update
          </button>
        </form>
        {success && (
          <p className="text-green-600 text-center mt-4 font-medium">
            ✅ Update successfully!
          </p>
        )}
      </div>
    </div>
  );
};

export default UpdateStudent;
