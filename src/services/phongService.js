import { api, taoFormData } from "./api";

export const layDanhSachPhong = () => api.get("/phong-thue");

export const layPhongTheoViTri = (maViTri) => api.get("/phong-thue/lay-phong-theo-vi-tri", { params: { maViTri } });

export const layPhongPhanTrang = (pageIndex, pageSize, keyword) =>
  api.get("/phong-thue/phan-trang-tim-kiem", { params: { pageIndex, pageSize, keyword } });

export const layPhongTheoId = (id) => api.get(`/phong-thue/${id}`);

export const themPhong = (phong) => api.post("/phong-thue", phong);

export const capNhatPhong = (id, phong) => api.put(`/phong-thue/${id}`, phong);

export const xoaPhong = (id) => api.delete(`/phong-thue/${id}`);

export const uploadHinhPhong = (maPhong, file) =>
  api.post("/phong-thue/upload-hinh-phong", taoFormData(file), { params: { maPhong } });
