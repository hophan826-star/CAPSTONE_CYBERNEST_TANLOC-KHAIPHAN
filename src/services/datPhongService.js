import { api } from "./api";

export const layDanhSachDatPhong = () => api.get("/dat-phong");

export const layDatPhongTheoNguoiDung = (maNguoiDung) => api.get(`/dat-phong/lay-theo-nguoi-dung/${maNguoiDung}`);

export const datPhong = (donDatPhong) => api.post("/dat-phong", donDatPhong);

export const capNhatDatPhong = (id, donDatPhong) => api.put(`/dat-phong/${id}`, donDatPhong);

export const xoaDatPhong = (id) => api.delete(`/dat-phong/${id}`);
