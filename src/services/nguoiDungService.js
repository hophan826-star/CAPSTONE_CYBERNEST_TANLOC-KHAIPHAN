import { api, taoFormData } from "./api";

export const layNguoiDungPhanTrang = (pageIndex, pageSize, keyword) =>
  api.get("/users/phan-trang-tim-kiem", {
    params: { pageIndex, pageSize, keyword },
  });

export const layNguoiDungTheoId = (id) => api.get(`/users/${id}`);

export const themNguoiDung = (nguoiDung) => api.post("/users", nguoiDung);

export const capNhatNguoiDung = (id, nguoiDung) => api.put(`/users/${id}`, nguoiDung);

export const xoaNguoiDung = (id) => api.delete("/users", { params: { id } });

export const uploadAvatar = (file) => api.post("/users/upload-avatar", taoFormData(file));
