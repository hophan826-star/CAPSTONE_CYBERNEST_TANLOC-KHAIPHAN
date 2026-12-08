import { App, Avatar, Button, Descriptions, Upload } from "antd";
import { CameraOutlined, EditOutlined, SafetyCertificateOutlined, UserOutlined } from "@ant-design/icons";
import TruongNguoiDung from "../TruongNguoiDung";
import ModalBieuMau from "../admin/ModalBieuMau";
import { useModalBieuMau } from "../../hooks/useModalBieuMau";
import { useAuthStore } from "../../store/useAuthStore";
import { capNhatNguoiDung, uploadAvatar } from "../../services/nguoiDungService";
import { hienThiNgay, layThongBaoLoi } from "../../utils/helpers";
import "./ThongTinCaNhan.css";

const DUNG_LUONG_ANH_TOI_DA = 2 * 1024 * 1024;

function NutDoiAnh({ onChonAnh }) {
  return (
    // beforeUpload trả về false để antd không tự gửi file, mình tự gọi API upload
    <Upload
      accept="image/*"
      showUploadList={false}
      beforeUpload={(file) => {
        onChonAnh(file);
        return false;
      }}
    >
      <Button type="link" icon={<CameraOutlined />}>
        Cập nhật ảnh
      </Button>
    </Upload>
  );
}

function ChiTietHoSo({ nguoiDung }) {
  return (
    <Descriptions column={1} size="small" className="thong-tin__chi-tiet">
      <Descriptions.Item label="Email">{nguoiDung.email}</Descriptions.Item>
      <Descriptions.Item label="Điện thoại">{nguoiDung.phone}</Descriptions.Item>
      <Descriptions.Item label="Ngày sinh">{hienThiNgay(nguoiDung.birthday)}</Descriptions.Item>
      <Descriptions.Item label="Giới tính">{nguoiDung.gender ? "Nam" : "Nữ"}</Descriptions.Item>
    </Descriptions>
  );
}

function useCapNhatHoSo(nguoiDung, onLuuXong) {
  const { message } = App.useApp();
  const capNhatUser = useAuthStore((state) => state.capNhatUser);

  const doiAnh = async (file) => {
    if (file.size > DUNG_LUONG_ANH_TOI_DA) {
      message.error("Ảnh đại diện tối đa 2MB");
      return;
    }
    try {
      const ketQua = await uploadAvatar(file);
      capNhatUser({ ...nguoiDung, avatar: ketQua.avatar });
      message.success("Đã cập nhật ảnh đại diện");
    } catch (error) {
      message.error(layThongBaoLoi(error));
    }
  };

  const luuHoSo = async (values) => {
    try {
      await capNhatNguoiDung(nguoiDung.id, { ...values, id: nguoiDung.id, role: nguoiDung.role });
      capNhatUser({ ...nguoiDung, ...values });
      message.success("Đã lưu hồ sơ");
      onLuuXong();
    } catch (error) {
      message.error(layThongBaoLoi(error));
    }
  };

  return { doiAnh, luuHoSo };
}

export default function ThongTinCaNhan({ nguoiDung }) {
  const bieuMau = useModalBieuMau();
  const { doiAnh, luuHoSo } = useCapNhatHoSo(nguoiDung, bieuMau.dong);

  return (
    <aside className="thong-tin">
      <Avatar size={128} src={nguoiDung.avatar || undefined} icon={<UserOutlined />} className="thong-tin__avatar" />
      <NutDoiAnh onChonAnh={doiAnh} />

      <div className="thong-tin__xac-minh">
        <SafetyCertificateOutlined />
        <span>{nguoiDung.name} đã xác nhận địa chỉ email</span>
      </div>

      <ChiTietHoSo nguoiDung={nguoiDung} />

      <Button block icon={<EditOutlined />} onClick={() => bieuMau.moSua(nguoiDung)}>
        Chỉnh sửa hồ sơ
      </Button>

      <ModalBieuMau tieuDe="Chỉnh sửa hồ sơ" bieuMau={bieuMau} width={640} onLuu={luuHoSo}>
        <TruongNguoiDung />
      </ModalBieuMau>
    </aside>
  );
}
