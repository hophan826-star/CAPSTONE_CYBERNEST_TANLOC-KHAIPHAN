import axios from "axios";
import { useAuthStore } from "../store/useAuthStore";

export const api = axios.create({
  baseURL: "https://airbnbnew.cybersoft.edu.vn/api",
});

api.interceptors.request.use((config) => {
  config.headers.tokenCybersoft = import.meta.env.VITE_TOKEN_CYBERSOFT;

  // API CyberSoft nhận token đăng nhập qua header "token" (không phải "Authorization: Bearer")
  const userLogin = useAuthStore.getState().userLogin;
  if (userLogin) {
    config.headers.token = userLogin.token;
  }
  return config;
});

// API luôn trả về dạng { statusCode, message, content }, nên lấy sẵn phần content
api.interceptors.response.use((response) => response.data.content);

export const taoFormData = (file) => {
  const formData = new FormData();
  formData.append("formFile", file);
  return formData;
};
