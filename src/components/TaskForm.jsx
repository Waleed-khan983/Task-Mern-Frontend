import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../features/Task/taskSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const TaskForm = () => {
  const [task, setTask] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const taskChange = (e) => {
    setTask(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim() === "") {
      toast.error("Please enter a task");
      return;
    }
    dispatch(addTask({ text: task }));
    toast.success("Task added successfully");

    setTask("");
    navigate("/alltasks");
    
  };

  return (
    <section className="mt-20">
      <form className="flex flex-col max-w-lg mx-auto " onSubmit={handleSubmit} data-aos='fade-up'>
        <div className="">
          <label htmlFor="task" className="mb-1 font-medium">
            Task
          </label>

          <input
            type="text"
            id="task"
            name="task"
            value={task}
            onChange={taskChange}
            placeholder="Enter your task"
            className="border px-2 py-1 rounded border-gray-300 outline-none w-full"
          />
        </div>

        <button className="bg-black text-white mt-6 w-full py-1 rounded cursor-pointer uppercase hover:opacity-80">
          Add Task
        </button>
      </form>
    </section>
  );
};

export default TaskForm;
