import { useEffect, useRef, useState } from "react";

const lamMuotCuoi = (tienDo) => 1 - (1 - tienDo) ** 3;

// Trả về số đang hiển thị. Khi giaTriDich đổi, số chạy dần từ giá trị cũ sang giá trị mới trong thoiGian (ms)
export function useSoChay(giaTriDich, thoiGian = 500) {
  const [giaTriHienThi, setGiaTriHienThi] = useState(giaTriDich);
  // Giá trị đang hiện, lưu bằng ref để lần đổi tiếp theo chạy tiếp từ đúng chỗ đó dù lần trước chưa chạy xong
  const giaTriDangHien = useRef(giaTriDich);

  useEffect(() => {
    const giamChuyenDong = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (giamChuyenDong) {
      giaTriDangHien.current = giaTriDich;
      setGiaTriHienThi(giaTriDich);
      return undefined;
    }

    const giaTriBatDau = giaTriDangHien.current;
    const thoiDiemBatDau = performance.now();
    let maKhungHinh = 0;

    const chaySo = (thoiDiemHienTai) => {
      const tienDo = Math.min((thoiDiemHienTai - thoiDiemBatDau) / thoiGian, 1);
      const giaTriMoi = Math.round(giaTriBatDau + (giaTriDich - giaTriBatDau) * lamMuotCuoi(tienDo));
      giaTriDangHien.current = giaTriMoi;
      setGiaTriHienThi(giaTriMoi);
      if (tienDo < 1) {
        maKhungHinh = requestAnimationFrame(chaySo);
      }
    };

    maKhungHinh = requestAnimationFrame(chaySo);
    return () => cancelAnimationFrame(maKhungHinh);
  }, [giaTriDich, thoiGian]);

  return giaTriHienThi;
}
