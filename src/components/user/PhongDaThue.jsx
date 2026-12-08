import { useCallback, useEffect, useState } from "react";
import { App, Button, Empty, Popconfirm, Skeleton, Tag } from "antd";
import { CalendarOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import RoomCard from "../RoomCard";
import { layDatPhongTheoNguoiDung, xoaDatPhong } from "../../services/datPhongService";
import { layDanhSachPhong } from "../../services/phongService";
import { hienThiNgay, laDonSapToi, layThongBaoLoi, tinhSoDem, tinhTongTien } from "../../utils/helpers";

function usePhongDaThue(maNguoiDung) {
  const { message } = App.useApp();
  const [danhSachThue, setDanhSachThue] = useState([]);
  const [dangTai, setDangTai] = useState(true);

  const taiPhongDaThue = useCallback(async () => {
    try {
      const danhSachDon = await layDatPhongTheoNguoiDung(maNguoiDung);
      const tatCaPhong = await layDanhSachPhong();

      // Đơn đặt phòng chỉ có mã phòng, nên tìm thêm thông tin phòng để hiện hình và tên
      const ketQua = danhSachDon.map((don) => ({
        ...don,
        phong: tatCaPhong.find((phong) => phong.id === don.maPhong),
      }));
      setDanhSachThue(ketQua.filter((don) => don.phong).reverse());
    } catch (error) {
      message.error(layThongBaoLoi(error));
    }
    setDangTai(false);
  }, [maNguoiDung, message]);

  useEffect(() => {
    taiPhongDaThue();
  }, [taiPhongDaThue]);

  const huyDon = async (id) => {
    try {
      await xoaDatPhong(id);
      message.success("Đã hủy đặt phòng");
      taiPhongDaThue();
    } catch (error) {
      message.error(layThongBaoLoi(error));
    }
  };

  return { danhSachThue, dangTai, huyDon };
}

function DonThue({ don, onHuy }) {
  const soDem = tinhSoDem(dayjs(don.ngayDen), dayjs(don.ngayDi));
  const sapToi = laDonSapToi(don);

  return (
    <RoomCard phong={don.phong}>
      <div className="don-thue">
        <Tag color={sapToi ? "green" : "default"}>{sapToi ? "Sắp tới" : "Đã qua"}</Tag>
        <span>
          <CalendarOutlined /> {hienThiNgay(don.ngayDen)} → {hienThiNgay(don.ngayDi)} · {don.soLuongKhach} khách ·{" "}
          {soDem} đêm · Tổng <strong>${tinhTongTien(don.phong.giaTien, soDem)}</strong>
        </span>

        {sapToi && (
          <Popconfirm title="Hủy đặt phòng này?" okText="Hủy phòng" cancelText="Không" onConfirm={() => onHuy(don.id)}>
            <Button size="small" danger className="don-thue__huy">
              Hủy đặt phòng
            </Button>
          </Popconfirm>
        )}
      </div>
    </RoomCard>
  );
}

export default function PhongDaThue({ maNguoiDung }) {
  const { danhSachThue, dangTai, huyDon } = usePhongDaThue(maNguoiDung);

  if (dangTai) {
    return <Skeleton active paragraph={{ rows: 6 }} />;
  }

  if (danhSachThue.length === 0) {
    return <Empty description="Bạn chưa đặt phòng nào" />;
  }

  return (
    <div>
      {danhSachThue.map((don) => (
        <DonThue key={don.id} don={don} onHuy={huyDon} />
      ))}
    </div>
  );
}
