import { create } from "zustand";

export const useSearchStore = create((set) => ({
  khoangNgay: null,
  soKhach: 1,
  luuTimKiem: (khoangNgay, soKhach) => set({ khoangNgay, soKhach }),
}));
