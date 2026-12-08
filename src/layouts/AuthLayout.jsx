import { Outlet } from "react-router-dom";
import Logo from "../components/Logo";
import "./AuthLayout.css";

export default function AuthLayout() {
  return (
    <div className="auth">
      <div className="auth__hinh">
        <div className="auth__loi-chao">
          <p className="auth__nhan">CyberNest / Việt Nam</p>
          <h2>
            Tìm nơi để <em>nghỉ ngơi.</em>
          </h2>
          <p>Hàng trăm chỗ ở đẹp trên khắp Việt Nam đang chờ bạn.</p>
        </div>
      </div>

      <div className="auth__noi-dung">
        <Logo />
        <div className="auth__form hien-dan">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
