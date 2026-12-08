import { useState } from "react";
import { Link } from "react-router-dom";
import { Drawer } from "antd";
import { MenuOutlined } from "@ant-design/icons";
import NutKhach from "./NutKhach";
import "./MenuDiDong.css";

export default function MenuDiDong({ danhSachMuc, daDangNhap }) {
  const [dangMo, setDangMo] = useState(false);
  const handleDong = () => setDangMo(false);

  return (
    <>
      <button type="button" className="menu-di-dong__nut" aria-label="Mở menu" onClick={() => setDangMo(true)}>
        <MenuOutlined />
      </button>
      <Drawer title="Menu" width={280} open={dangMo} onClose={handleDong}>
        <nav className="menu-di-dong">
          {danhSachMuc.map((muc) => (
            <Link key={muc.ten} to={muc.duongDan} className="menu-di-dong__muc" onClick={handleDong}>
              {muc.ten}
            </Link>
          ))}
        </nav>
        {!daDangNhap && <NutKhach className="menu-di-dong__khach" onClick={handleDong} />}
      </Drawer>
    </>
  );
}
