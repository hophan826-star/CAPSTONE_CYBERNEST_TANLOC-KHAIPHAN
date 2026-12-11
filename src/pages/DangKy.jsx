import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { App, Button, Col, Form, Input, Row } from "antd";
import TruongNguoiDung from "../components/TruongNguoiDung";
import { dangKy } from "../services/authService";
import { QUY_TAC_MAT_KHAU } from "../utils/constants";
import { layThongBaoLoi } from "../utils/helpers";

// ô trống để rule required lo; dependencies=[password] ở ô nhập lại giúp sửa password thì kiểm lại ngay
const kiemTraNhapLaiMatKhau = ({ getFieldValue }) => ({
  validator: (_, giaTri) => {
    if (!giaTri || giaTri === getFieldValue("password")) {
      return Promise.resolve();
    }
    return Promise.reject(new Error("Mật khẩu nhập lại không khớp"));
  },
});

function TruongMatKhau() {
  return (
    <Row gutter={16}>
      <Col xs={24} sm={12}>
        <Form.Item label="Mật khẩu" name="password" rules={QUY_TAC_MAT_KHAU}>
          <Input.Password />
        </Form.Item>
      </Col>

      <Col xs={24} sm={12}>
        <Form.Item
          label="Nhập lại mật khẩu"
          name="nhapLaiMatKhau"
          dependencies={["password"]}
          rules={[{ required: true, message: "Vui lòng nhập lại mật khẩu" }, kiemTraNhapLaiMatKhau]}
        >
          <Input.Password />
        </Form.Item>
      </Col>
    </Row>
  );
}

const taoTaiKhoanMoi = (values) => ({
  id: 0,
  name: values.name,
  email: values.email,
  password: values.password,
  phone: values.phone,
  birthday: values.birthday,
  gender: values.gender,
  role: "USER",
});

export default function DangKy() {
  const { message } = App.useApp();
  const navigate = useNavigate();
  const [dangGui, setDangGui] = useState(false);

  const handleDangKy = async (values) => {
    setDangGui(true);
    try {
      await dangKy(taoTaiKhoanMoi(values));
      message.success("Đăng ký thành công, mời bạn đăng nhập");
      navigate("/dangnhap");
    } catch (error) {
      message.error(layThongBaoLoi(error));
    }
    setDangGui(false);
  };

  return (
    <>
      <h1 className="auth__tieu-de">Đăng ký</h1>
      <p className="auth__mo-ta">Tạo tài khoản để đặt phòng và viết đánh giá</p>

      <Form layout="vertical" initialValues={{ gender: true }} onFinish={handleDangKy}>
        <TruongNguoiDung />
        <TruongMatKhau />
        <Button type="primary" htmlType="submit" size="large" block loading={dangGui}>
          Đăng ký
        </Button>
      </Form>

      <p className="auth__chuyen-trang">
        Đã có tài khoản? <Link to="/dangnhap">Đăng nhập</Link>
      </p>
    </>
  );
}
