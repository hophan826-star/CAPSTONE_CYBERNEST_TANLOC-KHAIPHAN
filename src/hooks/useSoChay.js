import { useEffect, useRef, useState } from "react";

// easeOutCubic: nhanh lúc đầu, chậm dần về cuối
const lamMuotCuoi = (tienDo) => 1 - (1 - tienDo) ** 3;

// số chạy dần từ giá trị cũ sang mới trong thoiGian (ms)
export function useSoChay(giaTriDich, thoiGian = 500) {
  const [giaTriHienThi, setGiaTriHienThi] = useState(giaTriDich);
  // ref để lần đổi sau chạy tiếp từ đúng giá trị đang hiện, dù lần trước chưa chạy xong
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
