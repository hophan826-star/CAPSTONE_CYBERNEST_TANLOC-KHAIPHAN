import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { App, Skeleton } from "antd";
import HeroBanner from "../components/home/HeroBanner";
import SearchBar from "../components/SearchBar";
import { useHienKhiCuon } from "../hooks/useHienKhiCuon";
import { layViTriPhanTrang } from "../services/viTriService";
import { doiHinhMacDinh, layThongBaoLoi } from "../utils/helpers";
import { HINH_DIEM_DEN } from "../utils/constants";
import "./Home.css";

// Mỗi ô là một phòng có thật trong API, bấm vào sẽ tới thẻ đặt phòng của phòng đó
const LOAI_CHO_O = [
  {
    maPhong: 1,
    ten: "Phòng ngủ ngập nắng",
    hinh: "https://airbnbnew.cybersoft.edu.vn/images/phong1.jpg",
  },
  {
    maPhong: 9,
    ten: "Góc đọc sách yên tĩnh",
    hinh: "https://airbnbnew.cybersoft.edu.vn/images/phong9.png",
  },
  {
    maPhong: 13,
    ten: "Homestay rực rỡ sắc màu",
    hinh: "https://airbnbnew.cybersoft.edu.vn/images/phong13.png",
  },
  {
    maPhong: 21,
    ten: "Ngắm phố lên đèn",
    hinh: "https://airbnbnew.cybersoft.edu.vn/images/phong21.png",
  },
];

function useDiemDen() {
  const { message } = App.useApp();
  const [danhSachViTri, setDanhSachViTri] = useState([]);
  const [dangTai, setDangTai] = useState(true);

  useEffect(() => {
    const taiDiemDen = async () => {
      try {
        const ketQua = await layViTriPhanTrang(1, 8, "");
        setDanhSachViTri(ketQua.data);
      } catch (error) {
        message.error(layThongBaoLoi(error));
      }
      setDangTai(false);
    };
    taiDiemDen();
  }, [message]);

  return { danhSachViTri, dangTai };
}

const tinhDoTre = (thuTu) => ({ "--tre": `${thuTu * 0.1}s` });
const tinhKieuXenKe = (thuTu) => ({ ...tinhDoTre(thuTu % 4), "--tu-x": thuTu % 2 === 0 ? "-48px" : "48px" });
const layLopHienKhiCuon = (daHien, lopRieng) => `${lopRieng} ${daHien ? "da-hien" : ""}`;

function TieuDeMuc({ children }) {
  const [ref, daHien] = useHienKhiCuon();
  return (
    <h2 ref={ref} className={layLopHienKhiCuon(daHien, "section-title cho-cuon")}>
      {children}
    </h2>
  );
}

function DiemDenO({ viTri, thuTu }) {
  const [ref, daHien] = useHienKhiCuon();

  return (
    <Link
      ref={ref}
      to={`/rooms/${viTri.id}`}
      className={layLopHienKhiCuon(daHien, "diem-den__item truot-xen-ke")}
      style={tinhKieuXenKe(thuTu)}
    >
      <img
        src={HINH_DIEM_DEN[viTri.id] || viTri.hinhAnh}
        alt={viTri.tenViTri}
        className="diem-den__hinh"
        onError={doiHinhMacDinh}
      />
      <div>
        <p className="diem-den__ten">{viTri.tenViTri}</p>
        <p className="diem-den__tinh">{viTri.tinhThanh}</p>
      </div>
    </Link>
  );
}

function DanhSachDiemDen() {
  const { danhSachViTri, dangTai } = useDiemDen();

  if (dangTai) {
    return <Skeleton active paragraph={{ rows: 4 }} />;
  }

  return (
    <div className="diem-den">
      {danhSachViTri.map((viTri, thuTu) => (
        <DiemDenO key={viTri.id} viTri={viTri} thuTu={thuTu} />
      ))}
    </div>
  );
}

function ChoNghiO({ loai, thuTu }) {
  const [ref, daHien] = useHienKhiCuon();

  return (
    <Link
      ref={ref}
      to={`/room-detail/${loai.maPhong}#dat-phong`}
      className={layLopHienKhiCuon(daHien, "loai-cho-o__item bat-len")}
      style={tinhDoTre(thuTu)}
    >
      <img src={loai.hinh} alt={loai.ten} className="loai-cho-o__hinh" onError={doiHinhMacDinh} />
      <p className="loai-cho-o__ten">{loai.ten}</p>
    </Link>
  );
}

function GoiYChoNghi() {
  return (
    <div className="loai-cho-o">
      {LOAI_CHO_O.map((loai, thuTu) => (
        <ChoNghiO key={loai.maPhong} loai={loai} thuTu={thuTu} />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <HeroBanner />
      <div id="tim-phong" className="home-tim-kiem">
        <SearchBar />
      </div>
      <section id="diem-den" className="container home-section">
        <TieuDeMuc>Khám phá điểm đến yêu thích tại Việt Nam</TieuDeMuc>
        <DanhSachDiemDen />
      </section>
      <section id="goi-y-cho-nghi" className="container home-section">
        <TieuDeMuc>Chỗ nghỉ chuẩn gu, vi vu không lo nghĩ</TieuDeMuc>
        <GoiYChoNghi />
      </section>
    </>
  );
}
