import { useEffect, useState } from "react";
import { App } from "antd";
import { layDanhSachViTri } from "../services/viTriService";
import { layThongBaoLoi } from "../utils/helpers";

// Tải toàn bộ vị trí từ API, dùng cho ô tìm địa điểm ở trang chủ và bảng quản lý phòng
export function useDanhSachViTri() {
  const { message } = App.useApp();
  const [danhSachViTri, setDanhSachViTri] = useState([]);

  useEffect(() => {
    const taiViTri = async () => {
      try {
        setDanhSachViTri(await layDanhSachViTri());
      } catch (error) {
        message.error(layThongBaoLoi(error));
      }
    };
    taiViTri();
  }, [message]);

  return danhSachViTri;
}
