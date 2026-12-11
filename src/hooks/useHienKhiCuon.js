import { useEffect, useRef, useState } from "react";

// lộ >= 15% thì bật hiệu ứng; ngưỡng 0 để biết phần tử đã ra hẳn khỏi màn hình
const NGUONG_HIEN = 0.15;

// daHien = true khi phần tử đang trong màn hình (thêm class da-hien cho CSS chạy hiệu ứng)
// ra hẳn khỏi màn hình thì tắt, nên cuộn lại tới sẽ chạy hiệu ứng lần nữa
export function useHienKhiCuon() {
  const ref = useRef(null);
  const [daHien, setDaHien] = useState(false);

  useEffect(() => {
    // giảm chuyển động hoặc không có IntersectionObserver → hiện luôn, không chạy hiệu ứng
    const giamChuyenDong = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (giamChuyenDong || !("IntersectionObserver" in window)) {
      setDaHien(true);
      return undefined;
    }

    const quanSat = new IntersectionObserver(
      ([muc]) => {
        // lộ ít hơn 15% mà chưa ra hẳn thì giữ nguyên trạng thái, tránh chớp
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
