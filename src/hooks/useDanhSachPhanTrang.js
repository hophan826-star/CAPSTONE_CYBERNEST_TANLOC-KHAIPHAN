import { useCallback, useEffect, useState } from "react";
import { App } from "antd";
import { SO_DONG_MOI_TRANG } from "../utils/constants";
import { layThongBaoLoi } from "../utils/helpers";

// Dùng cho các bảng quản trị lấy dữ liệu từ API phân trang và tìm kiếm theo từ khóa
export function useDanhSachPhanTrang(layPhanTrang) {
  const { message } = App.useApp();
  const [danhSach, setDanhSach] = useState([]);
  const [tongSo, setTongSo] = useState(0);
  const [trang, setTrang] = useState(1);
  const [tuKhoa, setTuKhoa] = useState("");
  const [dangTai, setDangTai] = useState(false);

  const taiLai = useCallback(async () => {
    setDangTai(true);
    try {
      const ketQua = await layPhanTrang(trang, SO_DONG_MOI_TRANG, tuKhoa);
      setDanhSach(ketQua.data);
      setTongSo(ketQua.totalRow);
    } catch (error) {
      message.error(layThongBaoLoi(error));
    }
    setDangTai(false);
  }, [layPhanTrang, trang, tuKhoa, message]);

  useEffect(() => {
    taiLai();
  }, [taiLai]);

  const timKiem = (giaTri) => {
    setTuKhoa(giaTri.trim());
    setTrang(1);
  };

  const phanTrang = {
    current: trang,
    pageSize: SO_DONG_MOI_TRANG,
    total: tongSo,
    showSizeChanger: false,
    onChange: setTrang,
  };

  return { danhSach, dangTai, taiLai, timKiem, phanTrang };
}
