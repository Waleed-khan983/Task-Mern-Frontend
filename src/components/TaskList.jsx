import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getTasks, reset } from "../features/Task/taskSlice";
import { toast } from "react-toastify";
import Spinner from "./Spinner";
import TaskItem from "./TaskItem";
import AOS from "aos";

const TaskList = () => {
  const dispatch = useDispatch();

  const {
    isError,
    message,
    tasks = [],   // ✅ fallback safety
    isLoading,
  } = useSelector((state) => state.task);

  useEffect(() => {
    if (isError) {
      toast.error(message);
    }

    dispatch(getTasks());

    return () => {
      dispatch(reset());
    };
  }, [isError, message, dispatch]);

  useEffect(() => {
    AOS.refresh();
  }, [tasks]);

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <section>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {tasks.length === 0 ? (
          <h1 className="col-span-full text-center text-xl mt-4 font-semibold text-red-600">
            No task found
          </h1>
        ) : (
          tasks.map((task) => (
            <TaskItem key={task._id} task={task} />
          ))
        )}
      </div>
    </section>
  );
};

export default TaskList;
