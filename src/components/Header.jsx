import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { FaSignInAlt, FaSignOutAlt, FaUser } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logoutUser, reset } from "../features/auth/authSlice";

const Header = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const logoutFunc = () => {
    dispatch(logoutUser());
    dispatch(reset());
    navigate("/");
  };

  return (
    <header className="flex justify-between mx-5 py-4 border-b-2 " data-aos='fade-down'>
      <h1 className="text-2xl font-semibold cursor-pointer" onClick={()=> navigate('/')}>Task Creator</h1>

      <ul className="flex gap-4 items-center">
        {user ? (
          <li>
            <button
            data-aos='zoom-in'
              className="flex items-center gap-2 text-xl bg-black px-2 py-1 rounded text-white hover:opacity-80 transition duration-300 cursor-pointer"
              onClick={logoutFunc}
            >
              <FaSignOutAlt size={20} />
              logout
            </button>
          </li>
        ) : (
          <>
            <li className="flex items-center gap-2 bg-black text-white px-3 py-1 rounded hover:opacity-80 transition duration-400">
              <FaSignInAlt size={20} />
              <Link to="/login" className="text-xl">
                Login
              </Link>
            </li>
            <li className="flex items-center gap-2 bg-black text-white px-2 py-1 rounded hover:opacity-80 transition duration-400">
              <FaUser size={20} />
              <Link to="/register" className="text-xl">
                Register
              </Link>
            </li>
          </>
        )}
      </ul>
    </header>
  );
};

export default Header;
