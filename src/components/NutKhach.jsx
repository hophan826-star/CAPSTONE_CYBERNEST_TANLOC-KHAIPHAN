import { Link } from "react-router-dom";
import "./NutKhach.css";

export default function NutKhach({ className, onClick }) {
  return (
    <div className={`nut-khach ${className}`}>
      <Link to="/dangnhap" className="nut-khach__dang-nhap" onClick={onClick}>
        Đăng nhập
      </Link>
      <Link to="/dangky" className="nut-khach__dang-ky" onClick={onClick}>
        Đăng ký
      </Link>
    </div>
  );
}
