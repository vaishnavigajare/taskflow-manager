// =======================
// src/components/Navbar.jsx
// =======================

import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const logoutHandler = () => {

    localStorage.removeItem("token");

    navigate("/");

  };

  return (

    <div className="bg-blue-600 text-white p-4 flex justify-between items-center rounded-lg">

      <h1 className="text-2xl font-bold">
        Task Manager
      </h1>

      <button
        onClick={logoutHandler}
        className="bg-red-500 px-4 py-2 rounded-lg"
      >
        Logout
      </button>

    </div>

  );
}

export default Navbar;