import { create } from "zustand";

export const useYeuThichStore = create((set, get) => ({
  danhSachYeuThich: JSON.parse(localStorage.getItem("danhSachYeuThich")) || [],

  doiYeuThich: (maPhong) => {
    const danhSachCu = get().danhSachYeuThich;
    let danhSachMoi;
    if (danhSachCu.includes(maPhong)) {
      danhSachMoi = danhSachCu.filter((id) => id !== maPhong);
    } else {
      danhSachMoi = [...danhSachCu, maPhong];
    }

    localStorage.setItem("danhSachYeuThich", JSON.stringify(danhSachMoi));
    set({ danhSachYeuThich: danhSachMoi });
  },
}));
