import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const LOGIN_PATH = import.meta.env.VITE_LOGIN_PATH;

interface LoginPayload {
  loginName: string;
  password: string;
  userType: 1 | 2;
  //   userType: "PRIVATE_NETWORK" | "MIS_ADMIN";
}

export async function loginUser(data: LoginPayload) {
  const response = await axios.post(`${API_BASE_URL}${LOGIN_PATH}`, data, {
    headers: { "Content-Type": "application/json" },
  });
  return response.data;
}
