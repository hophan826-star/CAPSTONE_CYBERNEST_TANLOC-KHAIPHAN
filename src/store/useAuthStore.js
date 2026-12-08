import { create } from "zustand";

// userLogin có dạng { user, token } giống kết quả API đăng nhập.
// Lưu thêm vào localStorage để F5 trang không bị mất đăng nhập.
export const useAuthStore = create((set, get) => ({
  userLogin: JSON.parse(localStorage.getItem("userLogin")),

  luuDangNhap: (userLogin) => {
    localStorage.setItem("userLogin", JSON.stringify(userLogin));
    set({ userLogin });
  },

  capNhatUser: (user) => {
    get().luuDangNhap({ ...get().userLogin, user });
  },

  dangXuat: () => {
    localStorage.removeItem("userLogin");
    set({ userLogin: null });
  },
}));
