import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { App, Avatar, Button, Empty, Form, Input, Popconfirm, Rate } from "antd";
import { DeleteOutlined, EditOutlined, UserOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import ModalBieuMau from "../admin/ModalBieuMau";
import { useModalBieuMau } from "../../hooks/useModalBieuMau";
import { useThaoTacAdmin } from "../../hooks/useThaoTacAdmin";
import { useAuthStore } from "../../store/useAuthStore";
import { capNhatBinhLuan, layTatCaBinhLuan, themBinhLuan, xoaBinhLuan } from "../../services/binhLuanService";
import { DINH_DANG_NGAY_API } from "../../utils/constants";
import { hienThiNgay, layThongBaoLoi } from "../../utils/helpers";
import "./BinhLuan.css";

const SO_BINH_LUAN_MOI_LAN = 6;

function TruongBinhLuan() {
  return (
    <>
      <Form.Item label="Đánh giá của bạn" name="saoBinhLuan">
        <Rate allowClear={false} />
      </Form.Item>
      <Form.Item
        name="noiDung"
        rules={[{ required: true, whitespace: true, message: "Vui lòng nhập nội dung bình luận" }]}
      >
        <Input.TextArea rows={4} maxLength={500} showCount placeholder="Chia sẻ trải nghiệm của bạn về chỗ ở này..." />
      </Form.Item>
    </>
  );
}

// API lấy bình luận theo phòng không có mã người viết,
// nên lấy thêm toàn bộ bình luận để biết bình luận nào của người đang đăng nhập
function useBinhLuanCuaToi(maPhong, danhSachBinhLuan) {
  const userLogin = useAuthStore((state) => state.userLogin);
  const [binhLuanCuaToi, setBinhLuanCuaToi] = useState([]);

  useEffect(() => {
    let conHieuLuc = true;
    const taiBinhLuanCuaToi = async () => {
      if (!userLogin) {
        setBinhLuanCuaToi([]);
        return;
      }
      // Không lấy được thì chỉ ẩn nút sửa/xóa, vẫn xem bình luận bình thường
      const tatCa = await layTatCaBinhLuan().catch(() => []);
      if (conHieuLuc) {
        setBinhLuanCuaToi(
          tatCa.filter((binhLuan) => binhLuan.maPhong === maPhong && binhLuan.maNguoiBinhLuan === userLogin.user.id),
        );
      }
    };
    taiBinhLuanCuaToi();
    return () => {
      conHieuLuc = false;
    };
  }, [maPhong, userLogin, danhSachBinhLuan]);

  return binhLuanCuaToi;
}

function useSuaXoaBinhLuan(onThayDoi) {
  const bieuMau = useModalBieuMau();
  const thucHien = useThaoTacAdmin(onThayDoi);

  const luuSua = async (values) => {
    const banGoc = bieuMau.banGhiDangSua;
    const binhLuanMoi = { ...banGoc, noiDung: values.noiDung.trim(), saoBinhLuan: values.saoBinhLuan };
    const daLuu = await thucHien(() => capNhatBinhLuan(banGoc.id, binhLuanMoi), "Đã cập nhật bình luận");
    if (daLuu) {
      bieuMau.dong();
    }
  };

  const xoa = (banGoc) => thucHien(() => xoaBinhLuan(banGoc.id), "Đã xóa bình luận");

  return { bieuMau, luuSua, xoa };
}

// banGoc là bình luận gốc trên API khi bình luận này của người đang đăng nhập, ngược lại là undefined.
// API chỉ cho tài khoản ADMIN xóa bình luận, nên người dùng thường chỉ thấy nút Sửa
function MotBinhLuan({ binhLuan, banGoc, choXoa, onSua, onXoa }) {
  return (
    <li className="hien-dan">
      <div className="binh-luan__nguoi">
        <Avatar size={44} src={binhLuan.avatar || undefined} icon={<UserOutlined />} />
        <div>
          <p className="binh-luan__ten">{binhLuan.tenNguoiBinhLuan || "Người dùng CyberNest"}</p>
          <p className="binh-luan__ngay">{hienThiNgay(binhLuan.ngayBinhLuan)}</p>
        </div>
      </div>
      {binhLuan.saoBinhLuan > 0 && <Rate disabled value={binhLuan.saoBinhLuan} className="binh-luan__sao" />}
      <p className="binh-luan__noi-dung">{binhLuan.noiDung}</p>
      {banGoc && (
        <div className="binh-luan__thao-tac">
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => onSua(banGoc)}>
            Sửa
          </Button>
          {choXoa && (
            <Popconfirm title="Xóa bình luận này?" okText="Xóa" cancelText="Hủy" onConfirm={() => onXoa(banGoc)}>
              <Button type="link" size="small" danger icon={<DeleteOutlined />}>
                Xóa
              </Button>
            </Popconfirm>
          )}
        </div>
      )}
    </li>
  );
}

function FormVietBinhLuan({ maPhong, onDaGui }) {
  const { message } = App.useApp();
  const location = useLocation();
  const userLogin = useAuthStore((state) => state.userLogin);
  const [form] = Form.useForm();

  const handleGuiBinhLuan = async (values) => {
    try {
      await themBinhLuan({
        id: 0,
        maPhong,
        maNguoiBinhLuan: userLogin.user.id,
        ngayBinhLuan: dayjs().format(DINH_DANG_NGAY_API),
        noiDung: values.noiDung.trim(),
        saoBinhLuan: values.saoBinhLuan,
      });
      message.success("Cảm ơn bạn đã đánh giá!");
      form.resetFields();
      onDaGui();
    } catch (error) {
      message.error(layThongBaoLoi(error));
    }
  };

  if (!userLogin) {
    return (
      <div className="form-binh-luan form-binh-luan--khach">
        <span>Bạn cần đăng nhập để viết bình luận.</span>
        <Link to="/dangnhap" state={{ trangTruoc: location.pathname }}>
          Đăng nhập
        </Link>
      </div>
    );
  }

  return (
    <Form
      form={form}
      className="form-binh-luan"
      layout="vertical"
      initialValues={{ saoBinhLuan: 5 }}
      onFinish={handleGuiBinhLuan}
    >
      <TruongBinhLuan />
      <Button type="primary" htmlType="submit">
        Gửi bình luận
      </Button>
    </Form>
  );
}

export default function BinhLuan({ maPhong, danhSachBinhLuan, onThayDoi }) {
  const [soDangHien, setSoDangHien] = useState(SO_BINH_LUAN_MOI_LAN);
  const binhLuanCuaToi = useBinhLuanCuaToi(maPhong, danhSachBinhLuan);
  const laAdmin = useAuthStore((state) => state.userLogin?.user.role === "ADMIN");
  const { bieuMau, luuSua, xoa } = useSuaXoaBinhLuan(onThayDoi);

  return (
    <>
      {danhSachBinhLuan.length === 0 && <Empty description="Chưa có bình luận nào, hãy là người đầu tiên!" />}

      <ul className="binh-luan">
        {danhSachBinhLuan.slice(0, soDangHien).map((binhLuan) => (
          <MotBinhLuan
            key={binhLuan.id}
            binhLuan={binhLuan}
            banGoc={binhLuanCuaToi.find((cuaToi) => cuaToi.id === binhLuan.id)}
            choXoa={laAdmin}
            onSua={(banGoc) => bieuMau.moSua(banGoc)}
            onXoa={xoa}
          />
        ))}
      </ul>

      {danhSachBinhLuan.length > soDangHien && (
        <Button size="large" onClick={() => setSoDangHien(soDangHien + SO_BINH_LUAN_MOI_LAN)}>
          Xem thêm bình luận
        </Button>
      )}

      <FormVietBinhLuan maPhong={maPhong} onDaGui={onThayDoi} />

      <ModalBieuMau tieuDe="Sửa bình luận" bieuMau={bieuMau} onLuu={luuSua}>
        <TruongBinhLuan />
      </ModalBieuMau>
    </>
  );
}
