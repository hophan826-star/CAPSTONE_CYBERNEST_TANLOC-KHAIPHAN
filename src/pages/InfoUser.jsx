import { useEffect } from "react";
import { App, Tabs } from "antd";
import ThongTinCaNhan from "../components/user/ThongTinCaNhan";
import PhongDaThue from "../components/user/PhongDaThue";
import PhongYeuThich from "../components/user/PhongYeuThich";
import { useAuthStore } from "../store/useAuthStore";
import { layNguoiDungTheoId } from "../services/nguoiDungService";
import { layThongBaoLoi } from "../utils/helpers";
import "./InfoUser.css";

// Thông tin lưu lúc đăng nhập có thể đã cũ, nên mỗi lần mở trang lấy lại hồ sơ mới nhất từ API
function useLamMoiHoSo(maNguoiDung) {
  const { message } = App.useApp();
  const capNhatUser = useAuthStore((state) => state.capNhatUser);

  useEffect(() => {
    // Bỏ qua kết quả về trễ khi đã rời trang, ví dụ vừa đăng xuất
    let conHieuLuc = true;
    const taiHoSo = async () => {
      try {
        const ketQua = await layNguoiDungTheoId(maNguoiDung);
        if (conHieuLuc && ketQua) {
          // Không lưu mật khẩu vào trình duyệt
          const hoSo = { ...ketQua };
          delete hoSo.password;
          capNhatUser(hoSo);
        }
      } catch (error) {
        if (conHieuLuc) message.error(layThongBaoLoi(error));
      }
    };
    taiHoSo();
    return () => {
      conHieuLuc = false;
    };
  }, [maNguoiDung, capNhatUser, message]);
}

export default function InfoUser() {
  const nguoiDung = useAuthStore((state) => state.userLogin.user);
  useLamMoiHoSo(nguoiDung.id);

  const danhSachTab = [
    { key: "daThue", label: "Phòng đã thuê", children: <PhongDaThue maNguoiDung={nguoiDung.id} /> },
    { key: "yeuThich", label: "Phòng yêu thích", children: <PhongYeuThich /> },
  ];

  return (
    <div className="container info-user">
      <ThongTinCaNhan nguoiDung={nguoiDung} />

      <section>
        <h1 className="info-user__chao">Xin chào {nguoiDung.name}</h1>
        <p className="info-user__phu">Quản lý hồ sơ, xem lại phòng đã đặt và phòng bạn yêu thích.</p>
        <Tabs items={danhSachTab} />
      </section>
    </div>
  );
}
