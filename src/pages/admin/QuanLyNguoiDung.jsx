import { useState } from "react";
import { Avatar, Form, Input, Select, Table, Tag } from "antd";
import { UserOutlined } from "@ant-design/icons";
import TruongNguoiDung from "../../components/TruongNguoiDung";
import ChiTietNguoiDung from "../../components/admin/ChiTietNguoiDung";
import DauTrangQuanLy from "../../components/admin/DauTrangQuanLy";
import ModalBieuMau from "../../components/admin/ModalBieuMau";
import NutThaoTac from "../../components/admin/NutThaoTac";
import { useDanhSachPhanTrang } from "../../hooks/useDanhSachPhanTrang";
import { useModalBieuMau } from "../../hooks/useModalBieuMau";
import { luuBanGhi, useThaoTacAdmin } from "../../hooks/useThaoTacAdmin";
import { capNhatNguoiDung, layNguoiDungPhanTrang, themNguoiDung, xoaNguoiDung } from "../../services/nguoiDungService";
import { QUY_TAC_MAT_KHAU } from "../../utils/constants";
import { hienThiNgay } from "../../utils/helpers";

// thêm từ trang admin nên mặc định tạo quản trị viên
const NGUOI_DUNG_MOI = { gender: true, role: "ADMIN" };

const LUA_CHON_VAI_TRO = [
  { label: "Quản trị viên (ADMIN)", value: "ADMIN" },
  { label: "Người dùng (USER)", value: "USER" },
];

const COT_NGUOI_DUNG = [
  { title: "Mã", dataIndex: "id" },
  {
    title: "Ảnh",
    dataIndex: "avatar",
    render: (avatar) => <Avatar src={avatar || undefined} icon={<UserOutlined />} />,
  },
  { title: "Họ tên", dataIndex: "name" },
  { title: "Email", dataIndex: "email" },
  { title: "Điện thoại", dataIndex: "phone" },
  { title: "Ngày sinh", dataIndex: "birthday", render: (birthday) => hienThiNgay(birthday) },
  {
    title: "Vai trò",
    dataIndex: "role",
    render: (role) => <Tag color={role === "ADMIN" ? "green" : "default"}>{role}</Tag>,
  },
];

// mật khẩu chỉ nhập khi thêm mới, sửa thì không đổi mật khẩu
function TruongTaiKhoan({ laThemMoi }) {
  return (
    <>
      {laThemMoi && (
        <Form.Item label="Mật khẩu" name="password" rules={QUY_TAC_MAT_KHAU}>
          <Input.Password />
        </Form.Item>
      )}
      <Form.Item label="Vai trò" name="role">
        <Select options={LUA_CHON_VAI_TRO} />
      </Form.Item>
    </>
  );
}

export default function QuanLyNguoiDung() {
  const { danhSach, dangTai, taiLai, timKiem, phanTrang } = useDanhSachPhanTrang(layNguoiDungPhanTrang);
  const bieuMau = useModalBieuMau();
  const thucHien = useThaoTacAdmin(taiLai);
  const [maNguoiDungDangXem, setMaNguoiDungDangXem] = useState(null);
  const laThemMoi = !bieuMau.banGhiDangSua;
  const handleLuu = (giaTri) =>
    luuBanGhi(
      bieuMau,
      thucHien,
      {
        them: themNguoiDung,
        capNhat: capNhatNguoiDung,
        tenDoiTuong: "người dùng",
      },
      giaTri,
    );

  const cotThaoTac = {
    title: "Thao tác",
    key: "thaoTac",
    render: (_, nguoiDung) => (
      <NutThaoTac
        tenDoiTuong="người dùng"
        onXem={() => setMaNguoiDungDangXem(nguoiDung.id)}
        onSua={() => bieuMau.moSua(nguoiDung)}
        onXoa={() => thucHien(() => xoaNguoiDung(nguoiDung.id), "Đã xóa người dùng")}
      />
    ),
  };

  return (
    <>
      <DauTrangQuanLy
        tieuDe="Quản lý người dùng"
        chuNutThem="Thêm quản trị viên"
        onThem={bieuMau.moThem}
        goiYTimKiem="Nhập tên người dùng"
        onTimKiem={timKiem}
      />

      <Table
        rowKey="id"
        columns={[...COT_NGUOI_DUNG, cotThaoTac]}
        dataSource={danhSach}
        loading={dangTai}
        scroll={{ x: "max-content" }}
        pagination={phanTrang}
      />

      <ModalBieuMau
        tieuDe={laThemMoi ? "Thêm quản trị viên" : "Cập nhật người dùng"}
        bieuMau={bieuMau}
        width={640}
        initialValues={NGUOI_DUNG_MOI}
        onLuu={handleLuu}
      >
        <TruongNguoiDung />
        <TruongTaiKhoan laThemMoi={laThemMoi} />
      </ModalBieuMau>

      <ChiTietNguoiDung maNguoiDung={maNguoiDungDangXem} onDong={() => setMaNguoiDungDangXem(null)} />
    </>
  );
}
