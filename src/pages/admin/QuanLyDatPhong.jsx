import { useCallback, useEffect, useState } from "react";
import { App, Table } from "antd";
import dayjs from "dayjs";
import DauTrangQuanLy from "../../components/admin/DauTrangQuanLy";
import ModalBieuMau from "../../components/admin/ModalBieuMau";
import NutThaoTac from "../../components/admin/NutThaoTac";
import TruongDonDatPhong from "../../components/admin/TruongDonDatPhong";
import { useModalBieuMau } from "../../hooks/useModalBieuMau";
import { luuBanGhi, useThaoTacAdmin } from "../../hooks/useThaoTacAdmin";
import { capNhatDatPhong, datPhong, layDanhSachDatPhong, xoaDatPhong } from "../../services/datPhongService";
import { DINH_DANG_NGAY_API, SO_DONG_MOI_TRANG } from "../../utils/constants";
import { hienThiNgay, kiemTraTrungLich, layThongBaoLoi } from "../../utils/helpers";

const DON_MOI = { soLuongKhach: 1 };

const COT_DAT_PHONG = [
  { title: "Mã đơn", dataIndex: "id" },
  { title: "Mã phòng", dataIndex: "maPhong" },
  { title: "Mã người dùng", dataIndex: "maNguoiDung" },
  { title: "Ngày đến", dataIndex: "ngayDen", render: (ngayDen) => hienThiNgay(ngayDen) },
  { title: "Ngày đi", dataIndex: "ngayDi", render: (ngayDi) => hienThiNgay(ngayDi) },
  { title: "Số khách", dataIndex: "soLuongKhach" },
];

// API đặt phòng không phân trang → lấy hết, tìm kiếm và chia trang ngay trên bảng
function useTatCaDonDatPhong() {
  const { message } = App.useApp();
  const [danhSach, setDanhSach] = useState([]);
  const [dangTai, setDangTai] = useState(false);

  const taiDanhSach = useCallback(async () => {
    setDangTai(true);
    try {
      const ketQua = await layDanhSachDatPhong();
      setDanhSach(ketQua.reverse());
    } catch (error) {
      message.error(layThongBaoLoi(error));
    }
    setDangTai(false);
  }, [message]);

  useEffect(() => {
    taiDanhSach();
  }, [taiDanhSach]);

  return { danhSach, dangTai, taiDanhSach };
}

// trả lời nhắc lỗi, hợp lệ thì trả chuỗi rỗng
const kiemTraDon = ({ maPhong, ngayDen, ngayDi }, danhSach, laThemMoi) => {
  if (!ngayDi.isAfter(ngayDen, "day")) {
    return "Ngày đi phải sau ngày đến";
  }
  // chỉ chặn trùng lịch khi thêm mới vì data cũ trên API đã có sẵn đơn trùng ngày
  const donCuaPhong = danhSach.filter((don) => don.maPhong === maPhong);
  if (laThemMoi && kiemTraTrungLich([ngayDen, ngayDi], donCuaPhong)) {
    return "Phòng đã có người đặt trong khoảng ngày này";
  }
  return "";
};

// tìm theo mã phòng hoặc mã người dùng, lọc ngay trên danh sách đã tải
const locDonTheoTuKhoa = (danhSach, tuKhoa) =>
  danhSach.filter((don) => String(don.maPhong).includes(tuKhoa) || String(don.maNguoiDung).includes(tuKhoa));

export default function QuanLyDatPhong() {
  const { message } = App.useApp();
  const { danhSach, dangTai, taiDanhSach } = useTatCaDonDatPhong();
  const [tuKhoa, setTuKhoa] = useState("");
  const bieuMau = useModalBieuMau();
  const thucHien = useThaoTacAdmin(taiDanhSach);
  const luu = (giaTri) =>
    luuBanGhi(bieuMau, thucHien, { them: datPhong, capNhat: capNhatDatPhong, tenDoiTuong: "đơn đặt phòng" }, giaTri);

  const handleLuu = (values) => {
    const loiNhac = kiemTraDon(values, danhSach, !bieuMau.banGhiDangSua);
    if (loiNhac) {
      message.error(loiNhac);
      return;
    }
    // đổi dayjs về chuỗi đúng định dạng API trước khi gửi
    luu({
      ...values,
      ngayDen: values.ngayDen.format(DINH_DANG_NGAY_API),
      ngayDi: values.ngayDi.format(DINH_DANG_NGAY_API),
    });
  };

  // form dùng dayjs cho ngày, nên khi sửa phải đổi chuỗi ngày từ API sang dayjs
  const cotThaoTac = {
    title: "Thao tác",
    key: "thaoTac",
    render: (_, don) => (
      <NutThaoTac
        tenDoiTuong="đơn đặt phòng"
        onSua={() => bieuMau.moSua(don, { ...don, ngayDen: dayjs(don.ngayDen), ngayDi: dayjs(don.ngayDi) })}
        onXoa={() => thucHien(() => xoaDatPhong(don.id), "Đã xóa đơn đặt phòng")}
      />
    ),
  };

  return (
    <>
      {/* nút thêm chờ tải xong danh sách vì cần nó để kiểm tra trùng lịch */}
      <DauTrangQuanLy
        tieuDe="Quản lý đặt phòng"
        chuNutThem="Thêm đơn đặt phòng"
        onThem={bieuMau.moThem}
        khoaNutThem={dangTai}
        goiYTimKiem="Nhập mã phòng hoặc mã người dùng"
        onTimKiem={(giaTri) => setTuKhoa(giaTri.trim())}
      />

      <Table
        rowKey="id"
        columns={[...COT_DAT_PHONG, cotThaoTac]}
        dataSource={locDonTheoTuKhoa(danhSach, tuKhoa)}
        loading={dangTai}
        scroll={{ x: "max-content" }}
        pagination={{ pageSize: SO_DONG_MOI_TRANG, showSizeChanger: false }}
      />

      <ModalBieuMau
        tieuDe={bieuMau.banGhiDangSua ? "Cập nhật đơn đặt phòng" : "Thêm đơn đặt phòng"}
        bieuMau={bieuMau}
        initialValues={DON_MOI}
        onLuu={handleLuu}
      >
        <TruongDonDatPhong />
      </ModalBieuMau>
    </>
  );
}
