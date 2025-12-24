import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const EditUser = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const accessToken = localStorage.getItem("accessToken");

  const [name, setName] = useState(state?.name || "");
  const [email, setEmail] = useState(state?.email || "");

  const handleSave = async () => {
    try {
      const response = await fetch(
        "http://localhost:3001/api/v1/users/update-user",
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          credentials: "include",
          body: JSON.stringify({ name, email }),
        }
      );
      const data = await response.json();
      console.log("data --------------", data);
      if (data.ok) {
        navigate("/");
      }
    } catch (error) {
      console.error("Update error:", error);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-5 border rounded shadow">
      <div className="flex justify-between mb-4">
        <button onClick={() => navigate(-1)} className="text-red-500 font-bold">
          ✕ Close
        </button>
        <button
          onClick={handleSave}
          className="bg-green-500 text-white px-3 rounded"
        >
          Save
        </button>
      </div>
      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Name"
          className="border p-2 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          className="border p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
    </div>
  );
};

export default EditUser;
