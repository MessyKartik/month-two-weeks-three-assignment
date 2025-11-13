import { getDatabase, ref, set } from "firebase/database";
import React, { useState } from "react";
import { app } from "../Firebase";
import { useNavigate } from "react-router-dom";

const AddStudent = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [roll, setRoll] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!roll || !name || !phone) {
      alert("Please fill all fields!");
      return;
    }
    const db = getDatabase(app);
    set(ref(db, "user/" + roll), {
      studentName: name,
      studentPhone: phone,
    })
      .then(() => {
        setSuccess(true);
        setRoll("");
        setName("");
        setPhone("");
        console.log("Student added successfully!");
        navigate("/studentList");
      })
      .catch((error) => {
        console.error("Error adding student:", error);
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
            Submit
          </button>
        </form>
        {success && (
          <p className="text-green-600 text-center mt-4 font-medium">
            ✅ Student added successfully!
          </p>
        )}
      </div>
    </div>
  );
};

export default AddStudent;
