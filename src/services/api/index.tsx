import axios from "axios";

const API = axios.create({
  baseURL: "https://reqres.in/api",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": "reqres-free-v1",
  },
});

export const register = async (email: string, password: string) => {
  const res = await API.post("/register", { email, password });
  return res.data;
};

export const login = async (email: string, password: string) => {
  const res = await API.post("/login", { email, password });
  return res.data;
};
