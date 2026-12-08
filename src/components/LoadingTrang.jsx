import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "./LoadingTrang.css";

// Màn hình chờ hiện bao lâu (ms), phải khớp với thời gian trong LoadingTrang.css
const THOI_GIAN_LOADING = 1200;

// Class gắn lên body trong lúc màn hình chờ đang che trang, index.css dùng nó để tạm dừng các hiệu ứng cuộn tới
const LOP_DANG_LOADING = "dang-loading";

const DANH_SACH_CHAM = Array.from({ length: 12 }, (_, viTri) => viTri);

export default function LoadingTrang() {
  const { pathname } = useLocation();
  // Đường dẫn của trang đã tải xong. Khác đường dẫn hiện tại nghĩa là vừa chuyển sang trang mới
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
        {/* --vi-tri là biến CSS, dùng để xoay từng chấm tới đúng chỗ và cho chấm sáng lần lượt */}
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
