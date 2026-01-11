import React,{useEffect} from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Login from "./components/Login";
import Register from "./components/Register";
import Header from "./components/Header";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import TaskList from "./components/TaskList";
import AOS from 'aos';

const App = () => {
  useEffect(() =>{
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-in-out',
    });
    
  }, []);
  return (
    <div>
      <Header />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/alltasks" element={<TaskList />} />
      </Routes>
      <ToastContainer />
    </div>
  );
};

export default App;
