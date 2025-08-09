import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import TaskForm from "./Task/TaskForm";
import TaskList from "./Task/TaskList";
import Modal from "../components/Modal/Modal";
import Button from "../components/Button/Button";
import { Task } from "../utils/types";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Dashboard = () => {
  const [refresh, setRefresh] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const [isCreate, setCreate] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <div
        className="p-5 d-flex flex-column justify-content-between"
        style={{ height: "100%" }}
      >
        <div>
          <div className="d-flex justify-content-between">
            <div className="d-flex align-content-center">
              <h2 className="text-center" style={{ color: "#1b4965" }}>
                Task Details
              </h2>
            </div>
            <div className="d-flex align-content-center">
              <Button
                style={{
                  backgroundColor: "#5fa8d3",
                  border: "none",
                  padding: "5px 15px",
                }}
                onClick={() => setCreate(true)}
              >
                Create Your Task
              </Button>
            </div>
          </div>

          <Modal isOpen={isCreate} onClose={() => setCreate(false)}>
            <TaskForm
              onTaskSaved={() => {
                setEditingTask(null);
                setRefresh(!refresh);
                setCreate(false);
              }}
              editingTask={editingTask}
              setEditingTask={setEditingTask}
              initialData={editingTask}
            />
          </Modal>

          <TaskList
            key={refresh ? "refresh-1" : "refresh-0"}
            setEditingTask={setEditingTask}
            setCreate={setCreate}
          />
        </div>

        <div>
          <Button
            onClick={handleLogout}
            style={{
              backgroundColor: "#1b4965",
              border: "none",
              padding: "5px 15px",
            }}
          >
            Logout
          </Button>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
