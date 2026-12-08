import { useNavigate } from "react-router-dom";
import { App, Dropdown } from "antd";
import { useAuthStore } from "../store/useAuthStore";

export default function MenuTaiKhoan({ children }) {
  const navigate = useNavigate();
  const { message } = App.useApp();
  const userLogin = useAuthStore((state) => state.userLogin);
  const dangXuat = useAuthStore((state) => state.dangXuat);

  const danhSachMuc = [{ key: "/info-user", label: "Trang cá nhân" }];
  if (userLogin.user.role === "ADMIN") {
    danhSachMuc.push({ key: "/admin", label: "Trang quản trị" });
  }
  danhSachMuc.push({ key: "/", label: "Về trang chủ" }, { type: "divider" }, { key: "dangXuat", label: "Đăng xuất" });

  const handleChonMuc = ({ key }) => {
    if (key === "dangXuat") {
      dangXuat();
      message.success("Đã đăng xuất");
      navigate("/dangnhap");
      return;
    }
    navigate(key);
  };

  return (
    <Dropdown
      menu={{ items: danhSachMuc, onClick: handleChonMuc }}
      rootClassName="menu-tai-khoan"
      trigger={["click"]}
      placement="bottomRight"
    >
      {children}
    </Dropdown>
  );
}
