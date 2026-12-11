import { useEffect, useState } from "react";
import { App, Empty, Skeleton } from "antd";
import RoomCard from "../RoomCard";
import { layDanhSachPhong } from "../../services/phongService";
import { useYeuThichStore } from "../../store/useYeuThichStore";
import { layThongBaoLoi } from "../../utils/helpers";

export default function PhongYeuThich() {
  const { message } = App.useApp();
  const danhSachYeuThich = useYeuThichStore((state) => state.danhSachYeuThich);
  const [tatCaPhong, setTatCaPhong] = useState([]);
  const [dangTai, setDangTai] = useState(true);

  useEffect(() => {
    const taiPhong = async () => {
      try {
        const ketQua = await layDanhSachPhong();
        setTatCaPhong(ketQua);
      } catch (error) {
        message.error(layThongBaoLoi(error));
      }
      setDangTai(false);
    };
    taiPhong();
  }, [message]);

  // chỉ lưu mã phòng yêu thích ở localStorage → tải hết phòng rồi lọc theo mã
  const phongYeuThich = tatCaPhong.filter((phong) => danhSachYeuThich.includes(phong.id));

  if (dangTai) {
    return <Skeleton active paragraph={{ rows: 6 }} />;
  }

  if (phongYeuThich.length === 0) {
    return <Empty description="Bạn chưa thích phòng nào, bấm hình trái tim ở phòng để lưu lại nhé" />;
  }

  return (
    <div>
      {phongYeuThich.map((phong) => (
        <RoomCard key={phong.id} phong={phong} />
      ))}
    </div>
  );
}
