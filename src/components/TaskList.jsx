import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getTasks, reset } from "../features/Task/taskSlice";
import { toast } from "react-toastify";
import Spinner from "./Spinner";
import TaskItem from "./TaskItem";
import { useNavigate } from "react-router-dom";
import AOS from 'aos';
const TaskList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isError, message, tasks, isLoading } = useSelector(
    (state) => state.task
  );

  useEffect(() => {
    if (isError) {
      console.log(message);
      toast.error(message);
    }
    dispatch(getTasks());
    return () => {
      dispatch(reset());
    };
  }, [navigate, isError, message, dispatch]);

  useEffect(() =>{
    AOS.refresh();
  },[tasks])
  return isLoading ? (
    <Spinner />
  ) : (
    <section>
      <div className="grid  sm:grid-cols-2 md:grid-cols-3">
        {tasks.length == 0 ? (
          <h1 className="text-center text-xl  mt-4 font-semibold  text-red-600">
            No task found
          </h1>
        ) : (
          tasks.length > 0 &&
          tasks.map((task) => <TaskItem key={task._id} task={task} />)
        )}
      </div>
    </section>
  );
};

export default TaskList;
