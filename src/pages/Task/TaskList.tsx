import React, { useState, useEffect } from "react";
import { Task, TaskStatus } from "../../utils/types";
import { filterTasks } from "../../utils/taskService";
import TaskFilter from "./TaskFilter";
import Button from "../../components/Button/Button";

const ITEMS_PER_PAGE = 5;

type Props = {
  setEditingTask: any;
  setCreate: any;
};

const TaskList = ({ setEditingTask, setCreate }: Props) => {
  const [statusFilter, setStatusFilter] = useState<TaskStatus | "">("");
  const [dueDateFilter, setDueDateFilter] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setTasks(
      filterTasks(statusFilter || undefined, dueDateFilter || undefined)
    );
    setPage(1);
  }, [statusFilter, dueDateFilter]);

  const paginatedTasks = tasks.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );
  const totalPages = Math.ceil(tasks.length / ITEMS_PER_PAGE);

  function formatDate(date: string) {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0"); // months are 0-indexed
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  }

  return (
    <div>
      <div className="mt-4 mb-4">
        <TaskFilter
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          dueDateFilter={dueDateFilter}
          setDueDateFilter={setDueDateFilter}
        />
      </div>

      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Title</th>
              <th className="text-center" scope="col">
                Description
              </th>
              <th className="text-center" scope="col">
                Status
              </th>
              <th className="text-center" scope="col">
                Due Date
              </th>
              <th className="text-center" scope="col">
                Created At
              </th>
              <th className="text-center" scope="col">
                Updated At
              </th>
              <th className="text-center" scope="col">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {paginatedTasks.length > 0 ? (
              paginatedTasks.map((task) => (
                <tr key={task.id}>
                  <td>{task.title}</td>
                  <td className="text-center">{task.description}</td>
                  <td className="text-center">{task.status}</td>
                  <td className="text-center">{formatDate(task.dueDate)}</td>
                  <td className="text-center">{formatDate(task.createdAt)}</td>
                  <td className="text-center">{formatDate(task.updatedAt)}</td>
                  <td className="text-center">
                    <Button
                      onClick={() => {
                        setCreate(true);
                        setEditingTask(task);
                      }}
                      variant="primary"
                      className="mx-1"
                      style={{
                        backgroundColor: "#62b6cb",
                        border: "none",
                        padding: "5px 15px",
                      }}
                    >
                      Edit
                    </Button>

                    <Button
                      onClick={() =>
                        setTasks(tasks.filter((t) => t.id !== task.id))
                      }
                      style={{
                        backgroundColor: "#1b4965",
                        border: "none",
                        padding: "5px 15px",
                      }}
                      className="mx-1"
                      variant="primary"
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} style={{ textAlign: "center" }}>
                  No tasks found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="text-center">
        {Array.from({ length: totalPages }, (_, i) => (
          <Button
            key={i}
            disabled={page === i + 1}
            onClick={() => setPage(i + 1)}
            style={{
              border: "none",
              backgroundColor: "#1b4965",
              margin: "5px",
              padding: "5px 10px"
            }}
          >
            {i + 1}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default TaskList;
