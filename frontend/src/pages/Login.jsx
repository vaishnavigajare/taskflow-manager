// =======================
// src/pages/Login.jsx
// =======================

import { useState } from "react";

import API from "../services/api";

import { Link, useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({

      email: "",
      password: "",

    });

  const changeHandler = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,

    });

  };

  const submitHandler = async (e) => {

    e.preventDefault();

    try {

      const res = await API.post(

        "/users/login",

        formData

      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      navigate("/dashboard");

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div className="min-h-screen flex justify-center items-center">

      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

        <h1 className="text-3xl font-bold text-center mb-5">
          Login
        </h1>

        <form
          onSubmit={submitHandler}
          className="space-y-4"
        >

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            onChange={changeHandler}
            className="border p-3 rounded-lg w-full"
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            onChange={changeHandler}
            className="border p-3 rounded-lg w-full"
          />

          <button
            className="bg-blue-600 text-white p-3 rounded-lg w-full"
          >
            Login
          </button>

        </form>

        <p className="mt-4 text-center">

          Don't have account ?

          <Link
            to="/register"
            className="text-blue-600"
          >
            Register
          </Link>

        </p>

      </div>

    </div>

  );
}

export default Login;