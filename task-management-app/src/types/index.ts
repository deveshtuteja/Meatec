// src/types/index.ts

export type TaskStatus = "todo" | "in-progress" | "completed";

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  username: string;
  token: string;
}

export interface TasksState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface AppState {
  auth: AuthState;
  tasks: TasksState;
  darkMode: boolean;
}

export type Action =
  | { type: "AUTH_LOGIN"; payload: User }
  | { type: "AUTH_LOGOUT" }
  | { type: "TASKS_LOADING" }
  | { type: "TASKS_SUCCESS"; payload: Task[] }
  | { type: "TASKS_ERROR"; payload: string }
  | { type: "TASK_ADD"; payload: Task }
  | { type: "TASK_UPDATE"; payload: Task }
  | { type: "TASK_DELETE"; payload: string }
  | { type: "TOGGLE_DARK_MODE" };
