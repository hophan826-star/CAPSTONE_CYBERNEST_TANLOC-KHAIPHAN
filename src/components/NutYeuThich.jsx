import { useState } from "react";
import { HeartFilled, HeartOutlined } from "@ant-design/icons";
import { useYeuThichStore } from "../store/useYeuThichStore";
import "./NutYeuThich.css";

const tinhTenLop = (daThich, dangNay) => {
  let tenLop = "nut-yeu-thich";
  if (daThich) {
    tenLop += " nut-yeu-thich--da-thich";
  }
  if (dangNay) {
    tenLop += " nut-yeu-thich--nay";
  }
  return tenLop;
};

export default function NutYeuThich({ maPhong }) {
  const danhSachYeuThich = useYeuThichStore((state) => state.danhSachYeuThich);
  const doiYeuThich = useYeuThichStore((state) => state.doiYeuThich);
  const daThich = danhSachYeuThich.includes(maPhong);
  const [dangNay, setDangNay] = useState(false);

  // Chỉ nảy lúc vừa bấm thích, không nảy khi trang vừa mở mà phòng đã được thích từ trước
  const handleBam = () => {
    doiYeuThich(maPhong);
    setDangNay(!daThich);
  };

  return (
    <button
      type="button"
      className={tinhTenLop(daThich, dangNay)}
      aria-label={daThich ? "Bỏ yêu thích" : "Thêm vào yêu thích"}
      onClick={handleBam}
      onAnimationEnd={() => setDangNay(false)}
    >
      {daThich ? <HeartFilled /> : <HeartOutlined />}
    </button>
  );
}
