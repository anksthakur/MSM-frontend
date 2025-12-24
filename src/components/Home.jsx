import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { Navigate, useNavigate } from "react-router-dom";

const Home = () => {
  const [user, setUser] = useState(null);
  const accessToken = localStorage.getItem("accessToken");
  const navigate = useNavigate()

  const handleUser = async () => {
    try {
      const response = await fetch(
        "http://localhost:3001/api/v1/users/user-details",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          credentials: "include",
        }
      );
      const result = await response.json();
      console.log("result ::::::", result.data);
      if (response.ok) {
        setUser(result?.data);
      }
    } catch (error) {
      console.error("Error fetching user:", error);
    }
  };

  useEffect(() => {
    if (!accessToken) {
      navigate("/login");
      return;
    }
    handleUser();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:3001/api/v1/users/logout", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        credentials: "include",
      });
      localStorage.removeItem("accessToken");
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handleDelete = async () => {
    console.log(`Token in delete handler: ${accessToken}`);
    try {
      const response = await fetch(
        "http://localhost:3001/api/v1/users/delete-user",
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          credentials: "include",
        }
      );
      const result = await response.json();
      if (response.ok) {
        handleUser();
      }
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

// const handleUpdate = async ()=>{
//   try {
//     const response = await fetch("http://localhost:3001/api/v1/users/update-user", {
//       method: "PUT",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${accessToken}`,
//       },
//       credentials: "include",
//       body: JSON.stringify({ name: "Updated Name", email: ""})
//     }
//     )
//     const result = await response.json();
//     if(response.ok){
//       handleUser();
//     }
//   } catch (error) {
//     console.error("Error updating user:", error);
//   }
// }

  const columns = [
    {
      name: "Name",
      selector: (row) => row.name,
      sortable: true,
    },
    {
      name: "Email",
      selector: (row) => row.email,
      sortable: true,
    },
    {
      name: "Action",
      cell: () => (
        <>
          <div className="">
            <button onClick={()=>navigate("/edit-user")} className="m-2 bg-amber-400 border rounded px-1 shadow-xl/30 hover:bg-amber-500 hover:text-amber-100">
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="bg-red-400 border rounded px-1 shadow-xl/30 hover:bg-red-500 hover:text-amber-100  "
            >
              Delete
            </button>
          </div>
        </>
      ),
    },
  ];

  return (
    <>
      <div>
        <div className="flex justify-end bg-gray-200 p-2">
          <button
            onClick={handleLogout}
            className="text-black hover:text-white bg-blue-500 border rounded px-2"
          >
            Logout
          </button>
        </div>

        {/* <div className="flex justify-center mt-10">
          {user ? (
            <div>
              <h1 className="font-bold">Username: {user.name}</h1>
              <h1 className="font-bold">User Email: {user.email}</h1>
            </div>
          ) : (
            <h1>Loading...</h1>
          )}
        </div> */}
        <div>
          <DataTable
            title={<div className="flex justify-center">User details</div>}
            columns={columns}
            data={user ? user : []}
            keyField="_id"
            pagination
          />
        </div>
      </div>
    </>
  );
};

export default Home;
