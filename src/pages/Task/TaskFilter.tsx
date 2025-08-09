import React from "react";
import { TaskStatus } from "../../utils/types";
import "./task.css";

type Props = {
  statusFilter: any;
  setStatusFilter: any;
  dueDateFilter: any;
  setDueDateFilter: any;
};

const TaskFilter = ({
  statusFilter,
  setStatusFilter,
  dueDateFilter,
  setDueDateFilter,
}: Props) => {
  return (
    <>
      <div className="d-flex align-content-center">
        <div className="d-flex align-content-center flex-wrap me-3">Task Filter:</div>
        <div className="d-flex justify-content-between col-3">
          <select
            className="status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as TaskStatus | "")}
          >
            <option value="">All Task</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <input
            className="date-filter"
            placeholder="Select Task Due Date"
            type="date"
            value={dueDateFilter}
            onChange={(e) => setDueDateFilter(e.target.value)}
          />
        </div>
      </div>
    </>
  );
};

export default TaskFilter;
