import { useEffect, useState } from "react";
import { App } from "antd";
import { layDanhSachViTri } from "../services/viTriService";
import { layThongBaoLoi } from "../utils/helpers";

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
