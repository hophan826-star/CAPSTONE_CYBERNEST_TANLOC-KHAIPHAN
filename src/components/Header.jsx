import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Avatar } from "antd";
import { MenuOutlined, UserOutlined } from "@ant-design/icons";
import Logo from "./Logo";
import MenuTaiKhoan from "./MenuTaiKhoan";
import MenuDiDong from "./MenuDiDong";
import NutKhach from "./NutKhach";
import { useAuthStore } from "../store/useAuthStore";
import "./Header.css";

// Các mục có dấu # sẽ cuộn tới phần tương ứng trên trang chủ (xem UserLayout)
const MENU = [
  { ten: "Trang chủ", duongDan: "/" },
  { ten: "Tìm phòng", duongDan: "/#tim-phong" },
  { ten: "Điểm đến", duongDan: "/#diem-den" },
  { ten: "Gợi ý chỗ nghỉ", duongDan: "/#goi-y-cho-nghi" },
  { ten: "Liên hệ", duongDan: "#lien-he" },
];

function useDaCuon() {
  const [daCuon, setDaCuon] = useState(false);

  useEffect(() => {
    const handleCuon = () => setDaCuon(window.scrollY > 50);
    window.addEventListener("scroll", handleCuon);
    return () => window.removeEventListener("scroll", handleCuon);
  }, []);

  return daCuon;
}

// Thanh xanh mỏng dưới header, dài ra theo phần trang đã cuộn. Chỉnh style trực tiếp qua ref
// để mỗi lần cuộn không phải render lại cả header
function ThanhTienDoCuon() {
  const ref = useRef(null);

  useEffect(() => {
    const capNhat = () => {
      const doDaiCuon = document.documentElement.scrollHeight - window.innerHeight;
      const tienDo = doDaiCuon > 0 ? window.scrollY / doDaiCuon : 0;
      ref.current.style.transform = `scaleX(${tienDo})`;
    };

    capNhat();
    window.addEventListener("scroll", capNhat, { passive: true });
    window.addEventListener("resize", capNhat);
    return () => {
      window.removeEventListener("scroll", capNhat);
      window.removeEventListener("resize", capNhat);
    };
  }, []);

  return <div ref={ref} className="header__tien-do" />;
}

// Ở trang chủ header nằm đè lên ảnh và trong suốt, cuộn xuống thì có nền sáng. Mọi trang đều thu nhỏ khi cuộn xuống
const tinhTenLop = (laTrangChu, daCuon) => {
  let tenLop = "header";
  if (laTrangChu) {
    tenLop += " header--trang-chu";
  }
  if (laTrangChu && !daCuon) {
    tenLop += " header--trong-suot";
  }
  if (daCuon) {
    tenLop += " header--thu-nho";
  }
  return tenLop;
};

export default function Header() {
  const { pathname } = useLocation();
  const userLogin = useAuthStore((state) => state.userLogin);
  const daCuon = useDaCuon();

  return (
    <header className={tinhTenLop(pathname === "/", daCuon)}>
      <ThanhTienDoCuon />
      <div className="container header__inner">
        <Logo />

        <nav className="header__menu">
          {MENU.map((muc) => (
            <Link key={muc.ten} to={muc.duongDan} className="header__menu-muc">
              {muc.ten}
            </Link>
          ))}
        </nav>

        <div className="header__phai">
          {userLogin ? (
            <MenuTaiKhoan>
              <button type="button" className="header__account">
                <MenuOutlined className="header__account-icon" />
                <Avatar size={30} src={userLogin.user.avatar || undefined} icon={<UserOutlined />} />
              </button>
            </MenuTaiKhoan>
          ) : (
            <NutKhach className="header__khach" />
          )}
          <MenuDiDong danhSachMuc={MENU} daDangNhap={Boolean(userLogin)} />
        </div>
      </div>
    </header>
  );
}
