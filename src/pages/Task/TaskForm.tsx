import React, { useState, useEffect } from "react";
import { Task, TaskStatus } from "../../utils/types";
import { createTask, updateTask } from "../../utils/taskService";
import Button from "../../components/Button/Button";
import { toast } from "react-toastify";

interface Props {
  onTaskSaved: () => void;
  initialData?: Task | null; // new prop for editing
  editingTask: any;
  setEditingTask: any;
}

const TaskForm: React.FC<Props> = ({
  onTaskSaved,
  initialData,
  editingTask,
  setEditingTask,
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskStatus>("pending");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDescription(initialData.description);
      setStatus(initialData.status);
      setDueDate(initialData.dueDate);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (initialData) {
      updateTask(initialData.id, { title, description, status, dueDate });
      toast.success("Task Updated successfully!");
    } else {
      createTask({ title, description, status, dueDate });
      toast.success("Task Created successfully!");
    }

    setTitle("");
    setDescription("");
    setStatus("pending");
    setDueDate("");
    onTaskSaved();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h5>{initialData ? "Edit Task" : "Create Task"}</h5>

      <div className="d-flex flex-column">
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="mt-2 mb-2 pt-1 pb-1 px-2"
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="mt-2 mb-2 pt-1 pb-1 px-2"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as TaskStatus)}
          className="mt-2 mb-2 pt-1 pb-1 px-2"
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <input
          type="date"
          placeholder="Select Task Due Date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="mt-2 mb-2 pt-1 pb-1 px-2"
          required
        />
      </div>
      <Button
        style={{
          backgroundColor: "#5fa8d3",
          border: "none",
          padding: "5px 15px",
          float: "right",
        }}
        className="mt-2 mb-2"
        type="submit"
      >
        {initialData ? "Update Task" : "Add Task"}
      </Button>
    </form>
  );
};

export default TaskForm;
