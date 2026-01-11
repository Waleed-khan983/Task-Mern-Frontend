import React, { useState, useEffect } from "react";
import { FaSignInAlt } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { loginUser, reset } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Spinner from "./Spinner";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const { email, password } = formData;

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, isSuccess, isError, isLoading, message } = useSelector(
    (state) => state.auth
  );

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const userData = { email, password };
    dispatch(loginUser(userData));
  };

  useEffect(() => {
    if (isError) {
      toast.error(message);
      dispatch(reset());
    }

    if (isSuccess) {
       toast.success(message || "Login successful");
      navigate("/");
      dispatch(reset());
    }
  }, [isError, isSuccess, message, user, dispatch, navigate]);

  return isLoading ? (
    <Spinner />
  ) : (
    <>
      <div className="flex flex-col justify-center  max-w-md mx-auto shadow-lg shadow-gray-600 my-8 p-6 ">
        <div className="flex justify-center gap-3">
          <FaSignInAlt size={30} />
          <h1 className="text-2xl font-semibold">Login</h1>
        </div>

        <p className="my-5 text-center text-xl text-gray-500 font-semibold">
          Login and start creating tasks
        </p>

        <form className="space-y-4 " onSubmit={handleSubmit} data-aos='fade-up'>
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

          <button
            className="mt-4 border w-full py-1 bg-black text-white font-semibold rounded cursor-pointer uppercase hover:opacity-80"
            type="submit"
            data-aos='zoom-in'
          >
            Login
          </button>
        </form>
      </div>
    </>
  );
};

export default Login;
