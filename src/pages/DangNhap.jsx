import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { App, Button, Form, Input } from "antd";
import { dangNhap } from "../services/authService";
import { useAuthStore } from "../store/useAuthStore";
import { layThongBaoLoi } from "../utils/helpers";

function useDangNhap() {
  const { message } = App.useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const luuDangNhap = useAuthStore((state) => state.luuDangNhap);
  const [dangGui, setDangGui] = useState(false);

  const handleDangNhap = async (values) => {
    setDangGui(true);
    try {
      const userLogin = await dangNhap(values);
      luuDangNhap(userLogin);
      message.success(`Xin chào ${userLogin.user.name}!`);

      // ADMIN vào /admin; user quay lại trang đang xem trước khi bị chuyển sang đăng nhập (trangTruoc)
      if (userLogin.user.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate(location.state?.trangTruoc || "/");
      }
    } catch (error) {
      message.error(layThongBaoLoi(error));
    }
    setDangGui(false);
  };

  return { dangGui, handleDangNhap };
}

export default function DangNhap() {
  const { dangGui, handleDangNhap } = useDangNhap();

  return (
    <>
      <h1 className="auth__tieu-de">Đăng nhập</h1>
      <p className="auth__mo-ta">Chào mừng bạn quay lại CyberNest</p>

      <Form layout="vertical" size="large" onFinish={handleDangNhap}>
        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: "Vui lòng nhập email" },
            { type: "email", message: "Email không hợp lệ" },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item label="Mật khẩu" name="password" rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}>
          <Input.Password />
        </Form.Item>

        <Button type="primary" htmlType="submit" block loading={dangGui}>
          Đăng nhập
        </Button>
      </Form>

      <p className="auth__chuyen-trang">
        Chưa có tài khoản? <Link to="/dangky">Đăng ký ngay</Link>
      </p>
    </>
  );
}
