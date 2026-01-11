import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import TaskForm from "./TaskForm";

const Dashboard = () => {
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  return (
    <div>
      <div className="text-2xl text-center font-bold mt-10" data-aos='fade-up'>
        {user ? <h1>Welcome {user.name}</h1> : <h1>Dashboard</h1>}
      </div>
      <div className="flex justify-center">
        <button
           data-aos='zoom-in'
          className="bg-black text-white px-2 py-1 rounded uppercase hover:opacity-80 mt-2"
          onClick={() => navigate("/alltasks")}
        >
          Check Tasks
        </button>
      </div>

      <TaskForm />
    </div>
  );
};

export default Dashboard;
