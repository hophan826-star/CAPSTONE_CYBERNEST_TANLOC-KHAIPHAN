import { lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuthStore } from "./store/useAuthStore";
import UserLayout from "./layouts/UserLayout";
import AuthLayout from "./layouts/AuthLayout";
import AdminLayout from "./layouts/AdminLayout";
import Home from "./pages/Home";
import RoomList from "./pages/RoomList";
import RoomDetail from "./pages/RoomDetail";
import InfoUser from "./pages/InfoUser";
import HoiDap from "./pages/HoiDap";
import DangNhap from "./pages/DangNhap";
import DangKy from "./pages/DangKy";
import NotFound from "./pages/NotFound";
import LoadingTrang from "./components/LoadingTrang";

// lazy: trang quản trị chỉ admin dùng nên tách file, mở tới mới tải
const QuanLyNguoiDung = lazy(() => import("./pages/admin/QuanLyNguoiDung"));
const QuanLyViTri = lazy(() => import("./pages/admin/QuanLyViTri"));
const QuanLyPhong = lazy(() => import("./pages/admin/QuanLyPhong"));
const QuanLyDatPhong = lazy(() => import("./pages/admin/QuanLyDatPhong"));

export default function App() {
  const userLogin = useAuthStore((state) => state.userLogin);
  const laAdmin = userLogin?.user.role === "ADMIN";

  // chưa đăng nhập → /dangnhap; đã đăng nhập nhưng không phải admin → /
  const trangAdmin = laAdmin ? <AdminLayout /> : <Navigate to={userLogin ? "/" : "/dangnhap"} replace />;

  return (
    <>
      <LoadingTrang />
      <Routes>
        <Route element={<UserLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/rooms/:maViTri" element={<RoomList />} />
          <Route path="/room-detail/:id" element={<RoomDetail />} />
          <Route path="/hoi-dap" element={<HoiDap />} />
          <Route path="/info-user" element={userLogin ? <InfoUser /> : <Navigate to="/dangnhap" replace />} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path="/dangnhap" element={<DangNhap />} />
          <Route path="/dangky" element={<DangKy />} />
        </Route>

        <Route path="/admin" element={trangAdmin}>
          <Route index element={<Navigate to="QuanLyNguoiDung" replace />} />
          <Route path="QuanLyNguoiDung" element={<QuanLyNguoiDung />} />
          <Route path="QuanLyViTri" element={<QuanLyViTri />} />
          <Route path="QuanLyPhong" element={<QuanLyPhong />} />
          <Route path="QuanLyDatPhong" element={<QuanLyDatPhong />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
