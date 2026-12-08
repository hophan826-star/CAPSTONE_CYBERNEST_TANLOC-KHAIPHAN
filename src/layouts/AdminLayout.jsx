import { Suspense } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Avatar, Layout, Menu, Spin } from "antd";
import { CalendarOutlined, EnvironmentOutlined, HomeOutlined, TeamOutlined, UserOutlined } from "@ant-design/icons";
import MenuTaiKhoan from "../components/MenuTaiKhoan";
import { useAuthStore } from "../store/useAuthStore";
import "./AdminLayout.css";

const MENU_QUAN_TRI = [
  { key: "/admin/QuanLyNguoiDung", icon: <TeamOutlined />, label: "Quản lý người dùng" },
  { key: "/admin/QuanLyViTri", icon: <EnvironmentOutlined />, label: "Quản lý thông tin vị trí" },
  { key: "/admin/QuanLyPhong", icon: <HomeOutlined />, label: "Quản lý thông tin phòng" },
  { key: "/admin/QuanLyDatPhong", icon: <CalendarOutlined />, label: "Quản lý đặt phòng" },
];

export default function AdminLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const userLogin = useAuthStore((state) => state.userLogin);

  return (
    <Layout className="admin">
      <Layout.Sider breakpoint="lg" collapsedWidth={0} width={250} theme="light" className="admin__sider">
        <div className="admin__logo">Dashboard</div>
        <Menu mode="inline" items={MENU_QUAN_TRI} selectedKeys={[pathname]} onClick={({ key }) => navigate(key)} />
      </Layout.Sider>

      <Layout>
        <Layout.Header className="admin__header">
          <MenuTaiKhoan>
            <button type="button" className="admin__account">
              <span>{userLogin.user.name}</span>
              <Avatar src={userLogin.user.avatar || undefined} icon={<UserOutlined />} />
            </button>
          </MenuTaiKhoan>
        </Layout.Header>

        <Layout.Content className="admin__content">
          <Suspense fallback={<Spin size="large" className="admin__cho" />}>
            <Outlet />
          </Suspense>
        </Layout.Content>
      </Layout>
    </Layout>
  );
}
