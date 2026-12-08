import { useEffect, useRef, useState } from "react";

// Ngưỡng bật hiệu ứng: phần tử lộ ra từ 15% trở lên thì chạy. Ngưỡng 0 dùng để biết nó đã ra hẳn khỏi màn hình
const NGUONG_HIEN = 0.15;

// Gắn ref vào phần tử cần hiệu ứng. daHien là true khi phần tử đang ở trong màn hình, lúc đó thêm class da-hien
// để CSS chạy hiệu ứng. Phần tử ra hẳn khỏi màn hình thì tắt đi, nên cuộn lại tới sẽ chạy hiệu ứng lần nữa
export function useHienKhiCuon() {
  const ref = useRef(null);
  const [daHien, setDaHien] = useState(false);

  useEffect(() => {
    const giamChuyenDong = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (giamChuyenDong || !("IntersectionObserver" in window)) {
      setDaHien(true);
      return undefined;
    }

    const quanSat = new IntersectionObserver(
      ([muc]) => {
        if (muc.intersectionRatio >= NGUONG_HIEN) {
          setDaHien(true);
        } else if (!muc.isIntersecting) {
          setDaHien(false);
        }
      },
      { threshold: [0, NGUONG_HIEN] },
    );
    quanSat.observe(ref.current);
    return () => quanSat.disconnect();
  }, []);

  return [ref, daHien];
}
