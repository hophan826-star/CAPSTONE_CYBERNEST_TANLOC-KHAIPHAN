import { api } from "./api";

export const dangNhap = (thongTin) => api.post("/auth/signin", thongTin);

export const dangKy = (thongTin) => api.post("/auth/signup", thongTin);
