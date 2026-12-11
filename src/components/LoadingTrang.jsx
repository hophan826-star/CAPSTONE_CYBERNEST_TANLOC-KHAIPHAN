import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "./LoadingTrang.css";

// ms, phải khớp thời gian trong LoadingTrang.css
const THOI_GIAN_LOADING = 1200;

// gắn lên body khi loading đang che trang, index.css dùng để tạm dừng hiệu ứng cuộn tới
const LOP_DANG_LOADING = "dang-loading";

const DANH_SACH_CHAM = Array.from({ length: 12 }, (_, viTri) => viTri);

export default function LoadingTrang() {
  const { pathname } = useLocation();
  // pathname đã loading xong; khác pathname hiện tại = vừa chuyển trang
  const [trangDaTai, setTrangDaTai] = useState("");

  useEffect(() => {
    document.body.classList.add(LOP_DANG_LOADING);
    const henGio = setTimeout(() => {
      document.body.classList.remove(LOP_DANG_LOADING);
      setTrangDaTai(pathname);
    }, THOI_GIAN_LOADING);

    return () => {
      clearTimeout(henGio);
      document.body.classList.remove(LOP_DANG_LOADING);
    };
  }, [pathname]);

  if (trangDaTai === pathname) return null;

  return (
    <div className="loading-trang">
      <div className="loading-trang__vong">
        {/* --vi-tri: biến CSS để xoay chấm tới đúng chỗ và lệch pha sáng */}
        {DANH_SACH_CHAM.map((viTri) => (
          <span key={viTri} className="loading-trang__cham" style={{ "--vi-tri": viTri }} />
        ))}

        <svg className="loading-trang__vien" viewBox="0 0 100 100">
          <circle className="loading-trang__vien-ngoai" cx="50" cy="50" r="45" />
          <circle className="loading-trang__vien-trong" cx="50" cy="50" r="12" />
        </svg>
      </div>
      <p className="loading-trang__chu">CyberNest</p>
    </div>
  );
}
