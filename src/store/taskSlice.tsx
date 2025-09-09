import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Priority = 'Low' | 'Medium' | 'High';
export type Task = {
    id: string,
    title: string,
    description?: string,
    dueDate?: string,
    priority: Priority,
    completed: boolean,
    reminderAt?: string | null;
};

type State = { list: Task[] };
const initialState: State = { list: [] };

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setTasks(state, action: PayloadAction<Task[]>) {
      state.list = action.payload;
    },
    addTask(state, action: PayloadAction<Task>) {
      state.list.push(action.payload);
    },
    updateTask(state, action: PayloadAction<Task>) {
      const i = state.list.findIndex((t) => t.id === action.payload.id);
      if (i >= 0) state.list[i] = action.payload;
    },
    deleteTask(state, action: PayloadAction<string>) {
      state.list = state.list.filter((t) => t.id !== action.payload);
    },
    toggleCompleted(state, action: PayloadAction<string>) {
      const t = state.list.find((x) => x.id === action.payload);
      if (t) t.completed = !t.completed;
    },
  },
});

export const { setTasks, addTask, updateTask, deleteTask, toggleCompleted } = tasksSlice.actions;
export default tasksSlice.reducer;