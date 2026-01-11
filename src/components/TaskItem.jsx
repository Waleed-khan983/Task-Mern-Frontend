import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { FaTrashAlt } from "react-icons/fa";
import { deleteTask } from "../features/Task/taskSlice";
import { toast } from "react-toastify";
import AOS from 'aos';
const TaskItem = ({ task }) => {
  const dispatch = useDispatch();
  const deleteTaskFunc = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (confirmDelete) {
      dispatch(deleteTask(task._id));
      toast.success("Task deleted successfully");
    }
  };

  useEffect(() =>{
    AOS.refresh();
  },[task])

  return (
    <div className="bg-gray-200 m-2 px-3 py-2  relative shadow-md shadow-gray-500   " data-aos='flip-left' >
      <div className="absolute top-4 right-4 curesor-pointer text-red-500 hover:text-red-700">
        <button onClick={deleteTaskFunc}>{<FaTrashAlt size={18} />}</button>
      </div>
      <div className="mb-2">
        {new Date(task.createdAt).toLocaleString("en-Us")}
      </div>
      <h2 className="text-xl font-semibold">{task.text}</h2>
    </div>
  );
};

export default TaskItem;
