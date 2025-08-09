import { Task, TaskStatus } from "./types";

const TASKS_KEY = "tasks";

export const getTasks = (): Task[] => {
  const data = localStorage.getItem(TASKS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveTasks = (tasks: Task[]): void => {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
};

export const createTask = (task: Omit<Task, "id" | "createdAt" | "updatedAt">): Task => {
  const tasks = getTasks();
  const newTask: Task = {
    ...task,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  tasks.push(newTask);
  saveTasks(tasks);
  return newTask;
};

export const updateTask = (id: string, updates: Partial<Task>): Task | null => {
  const tasks = getTasks();
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return null;

  tasks[index] = { ...tasks[index], ...updates, updatedAt: new Date().toISOString() };
  saveTasks(tasks);
  return tasks[index];
};

export const deleteTask = (id: string): void => {
  const tasks = getTasks().filter(t => t.id !== id);
  saveTasks(tasks);
};

export const filterTasks = (
  status?: TaskStatus,
  dueDate?: string
): Task[] => {
  let tasks = getTasks();
  if (status) tasks = tasks.filter(t => t.status === status);
  if (dueDate) tasks = tasks.filter(t => t.dueDate === dueDate);
  return tasks;
};
