import { api, taoFormData } from "./api";

export const layDanhSachViTri = () => api.get("/vi-tri");

export const layViTriPhanTrang = (pageIndex, pageSize, keyword) =>
  api.get("/vi-tri/phan-trang-tim-kiem", { params: { pageIndex, pageSize, keyword } });

export const layViTriTheoId = (id) => api.get(`/vi-tri/${id}`);

export const themViTri = (viTri) => api.post("/vi-tri", viTri);

export const capNhatViTri = (id, viTri) => api.put(`/vi-tri/${id}`, viTri);

export const xoaViTri = (id) => api.delete(`/vi-tri/${id}`);

export const uploadHinhViTri = (maViTri, file) =>
  api.post("/vi-tri/upload-hinh-vitri", taoFormData(file), { params: { maViTri } });
