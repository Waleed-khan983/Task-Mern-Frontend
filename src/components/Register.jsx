import React, { useState, useEffect } from "react";
import { FaUser } from "react-icons/fa";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { registerUser, reset } from "../features/auth/authSlice";
import Spinner from "./Spinner";
const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    cpassword: "",
  });
  const { name, email, password, cpassword } = formData;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, token, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (isError) {
      toast.error(message);
    }

    if (isSuccess) {
      toast.success(message || "Registered successfully");
      navigate("/");
    }

    dispatch(reset());
  }, [isError, isSuccess, message, navigate, dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  console.log(formData);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== cpassword) {
      toast.error("Password does not match");
    } else {
      const userData = { name, email, password };
      dispatch(registerUser(userData));
    }
  };
  return isLoading ? (
    <Spinner />
  ) : (
    <div className="flex flex-col justify-center  max-w-md mx-auto shadow-lg shadow-gray-600 my-8 p-6 " data-aos='fade-up'>
      <div className="flex justify-center gap-3">
        <FaUser size={30} />
        <h1 className="text-2xl font-semibold">Register</h1>
      </div>

      <p className="my-5 text-center text-xl text-gray-500 font-semibold">
        Please Create an acccount
      </p>

      <form className="space-y-4 " onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={name}
          onChange={handleChange}
          placeholder="Enter your name"
          className="w-full border px-3 py-2 rounded border-gray-200 outline-none "
        />

        <input
          type="email"
          name="email"
          value={email}
          onChange={handleChange}
          placeholder="Enter your email"
          className="w-full border px-3 py-2 rounded border-gray-200 outline-none "
        />

        <input
          type="password"
          name="password"
          value={password}
          onChange={handleChange}
          placeholder="Enter your password"
          className="w-full border px-3 py-2 rounded border-gray-200 outline-none "
        />

        <input
          type="password"
          name="cpassword"
          value={cpassword}
          onChange={handleChange}
          placeholder="confirm password"
          className="w-full border px-3 py-2 rounded border-gray-200 outline-none "
        />

        <button
          className="mt-4 border w-full py-1 bg-black text-white font-semibold rounded cursor-pointer uppercase hover:opacity-80"
          type="submit"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
