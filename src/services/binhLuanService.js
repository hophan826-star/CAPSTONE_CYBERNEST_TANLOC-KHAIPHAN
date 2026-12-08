import { api } from "./api";

export const layTatCaBinhLuan = () => api.get("/binh-luan");

export const layBinhLuanTheoPhong = (maPhong) => api.get(`/binh-luan/lay-binh-luan-theo-phong/${maPhong}`);

export const themBinhLuan = (binhLuan) => api.post("/binh-luan", binhLuan);

export const capNhatBinhLuan = (id, binhLuan) => api.put(`/binh-luan/${id}`, binhLuan);

export const xoaBinhLuan = (id) => api.delete(`/binh-luan/${id}`);
