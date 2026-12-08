import { useEffect, useState } from "react";
import { App, Avatar, Descriptions, Empty, Modal, Spin } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { layNguoiDungTheoId } from "../../services/nguoiDungService";
import { hienThiNgay, layThongBaoLoi } from "../../utils/helpers";

const taoDanhSachThongTin = (nguoiDung) => [
  { key: "id", label: "Mã", children: nguoiDung.id },
  { key: "name", label: "Họ tên", children: nguoiDung.name },
  { key: "email", label: "Email", children: nguoiDung.email },
  { key: "phone", label: "Điện thoại", children: nguoiDung.phone },
  {
    key: "birthday",
    label: "Ngày sinh",
    children: hienThiNgay(nguoiDung.birthday),
  },
  {
    key: "gender",
    label: "Giới tính",
    children: nguoiDung.gender ? "Nam" : "Nữ",
  },
  { key: "role", label: "Vai trò", children: nguoiDung.role },
];

// Bỏ qua kết quả về trễ khi đã đóng cửa sổ hoặc chuyển sang người khác
function useChiTietNguoiDung(maNguoiDung) {
  const { message } = App.useApp();
  const [nguoiDung, setNguoiDung] = useState(null);
  const [dangTai, setDangTai] = useState(false);

  useEffect(() => {
    if (!maNguoiDung) {
      return;
    }
    let conHieuLuc = true;
    const taiChiTiet = async () => {
      setNguoiDung(null);
      setDangTai(true);
      try {
        const ketQua = await layNguoiDungTheoId(maNguoiDung);
        if (conHieuLuc) {
          setNguoiDung(ketQua);
        }
      } catch (error) {
        message.error(layThongBaoLoi(error));
      }
      if (conHieuLuc) {
        setDangTai(false);
      }
    };
    taiChiTiet();
    return () => {
      conHieuLuc = false;
    };
  }, [maNguoiDung, message]);

  return { nguoiDung, dangTai };
}

function NoiDungChiTiet({ nguoiDung, dangTai }) {
  if (dangTai) {
    return <Spin className="admin__cho" />;
  }
  if (!nguoiDung) {
    return <Empty description="Không lấy được thông tin người dùng" />;
  }
  return (
    <>
      <div className="admin__anh-dai-dien">
        <Avatar size={88} src={nguoiDung.avatar || undefined} icon={<UserOutlined />} />
      </div>
      <Descriptions bordered column={1} size="small" items={taoDanhSachThongTin(nguoiDung)} />
    </>
  );
}

export default function ChiTietNguoiDung({ maNguoiDung, onDong }) {
  const { nguoiDung, dangTai } = useChiTietNguoiDung(maNguoiDung);

  return (
    <Modal title="Chi tiết người dùng" open={Boolean(maNguoiDung)} footer={null} onCancel={onDong}>
      <NoiDungChiTiet nguoiDung={nguoiDung} dangTai={dangTai} />
    </Modal>
  );
}
