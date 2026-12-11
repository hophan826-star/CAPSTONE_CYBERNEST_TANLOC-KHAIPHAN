import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { App, Empty, Select } from "antd";
import SearchBar from "../components/SearchBar";
import RoomCard, { RoomCardSkeleton } from "../components/RoomCard";
import { layViTriTheoId } from "../services/viTriService";
import { layPhongTheoViTri } from "../services/phongService";
import { useSearchStore } from "../store/useSearchStore";
import { DANH_SACH_TIEN_NGHI, TIEN_NGHI_MAC_DINH } from "../utils/constants";
import { layThongBaoLoi, locPhong } from "../utils/helpers";
import "./RoomList.css";

const LUA_CHON_GIA = [
  { value: 50, label: "Dưới $50 / đêm" },
  { value: 100, label: "Dưới $100 / đêm" },
  { value: 200, label: "Dưới $200 / đêm" },
  { value: 500, label: "Dưới $500 / đêm" },
];

// tiện nghi mặc định phòng nào cũng có nên không cần lọc
const LUA_CHON_TIEN_NGHI = DANH_SACH_TIEN_NGHI.filter((tienNghi) => !TIEN_NGHI_MAC_DINH.includes(tienNghi.key)).map(
  (tienNghi) => ({ value: tienNghi.key, label: tienNghi.ten }),
);

const SO_THE_CHO_TAI = 3;

function useViTriVaPhong(maViTri) {
  const { message } = App.useApp();
  const [viTri, setViTri] = useState(null);
  const [danhSachPhong, setDanhSachPhong] = useState([]);
  const [dangTai, setDangTai] = useState(true);

  useEffect(() => {
    const taiDuLieu = async () => {
      setDangTai(true);
      try {
        const thongTinViTri = await layViTriTheoId(maViTri);
        const phongCuaViTri = await layPhongTheoViTri(maViTri);
        setViTri(thongTinViTri);
        setDanhSachPhong(phongCuaViTri);
      } catch (error) {
        message.error(layThongBaoLoi(error));
      }
      setDangTai(false);
    };
    taiDuLieu();
  }, [maViTri, message]);

  return { viTri, danhSachPhong, dangTai };
}

function BoLoc({ giaToiDa, tienNghi, onDoiGia, onDoiTienNghi }) {
  return (
    <div className="bo-loc">
      <Select
        className="bo-loc__gia"
        placeholder="Mọi mức giá"
        allowClear
        options={LUA_CHON_GIA}
        value={giaToiDa}
        onChange={onDoiGia}
      />
      <Select
        className="bo-loc__tien-nghi"
        mode="multiple"
        placeholder="Tiện nghi cần có"
        allowClear
        maxTagCount="responsive"
        options={LUA_CHON_TIEN_NGHI}
        value={tienNghi}
        onChange={onDoiTienNghi}
      />
    </div>
  );
}

function KetQuaPhong({ dangTai, danhSachPhong, tenViTri }) {
  if (dangTai) {
    return Array.from({ length: SO_THE_CHO_TAI }, (_, viTri) => <RoomCardSkeleton key={viTri} />);
  }
  if (danhSachPhong.length === 0) {
    return <Empty className="room-list__trong" description="Không có chỗ ở nào phù hợp, bạn thử đổi bộ lọc nhé" />;
  }
  return danhSachPhong.map((phong) => <RoomCard key={phong.id} phong={phong} diaDiem={tenViTri} />);
}

function BanDo({ diaDiem }) {
  return (
    <div className="room-list__ban-do">
      <iframe
        title={`Bản đồ ${diaDiem}`}
        src={`https://maps.google.com/maps?q=${encodeURIComponent(diaDiem)}&z=13&output=embed`}
        loading="lazy"
      />
    </div>
  );
}

export default function RoomList() {
  const { maViTri } = useParams();
  const soKhach = useSearchStore((state) => state.soKhach);
  const { viTri, danhSachPhong, dangTai } = useViTriVaPhong(maViTri);
  const [giaToiDa, setGiaToiDa] = useState(undefined);
  const [tienNghi, setTienNghi] = useState([]);

  const phongPhuHop = locPhong(danhSachPhong, { soKhach, giaToiDa, tienNghi });
  const diaDiem = viTri ? `${viTri.tenViTri}, ${viTri.tinhThanh}` : "";

  return (
    <div className="container room-list">
      <div className="room-list__tim-kiem">
        {/* key đổi theo maViTri để SearchBar khởi tạo lại, hiện đúng địa điểm đang xem */}
        <SearchBar key={maViTri} maViTriBanDau={Number(maViTri)} />
      </div>

      <div className="room-list__bo-cuc">
        <section>
          <p className="room-list__phu">
            {phongPhuHop.length} chỗ ở · {soKhach} khách
          </p>
          <h1 className="room-list__tieu-de">Chỗ ở tại {diaDiem}</h1>
          <BoLoc giaToiDa={giaToiDa} tienNghi={tienNghi} onDoiGia={setGiaToiDa} onDoiTienNghi={setTienNghi} />
          <KetQuaPhong dangTai={dangTai} danhSachPhong={phongPhuHop} tenViTri={viTri?.tenViTri} />
        </section>

        {viTri && <BanDo diaDiem={diaDiem} />}
      </div>
    </div>
  );
}
