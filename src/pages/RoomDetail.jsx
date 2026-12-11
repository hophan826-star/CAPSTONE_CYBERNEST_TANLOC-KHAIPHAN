import { useCallback, useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { App, Button, Empty } from "antd";
import { EnvironmentOutlined, ShareAltOutlined, StarFilled } from "@ant-design/icons";
import ThuVienAnh from "../components/room/ThuVienAnh";
import ThongTinPhong from "../components/room/ThongTinPhong";
import BookingCard from "../components/room/BookingCard";
import BinhLuan from "../components/room/BinhLuan";
import NutYeuThich from "../components/NutYeuThich";
import { layPhongTheoId } from "../services/phongService";
import { layViTriTheoId } from "../services/viTriService";
import { layBinhLuanTheoPhong } from "../services/binhLuanService";
import { layThongBaoLoi, tinhDiemDanhGia } from "../utils/helpers";
import "./RoomDetail.css";

function usePhong(id) {
  const { message } = App.useApp();
  const [phong, setPhong] = useState(null);
  const [viTri, setViTri] = useState(null);
  const [dangTai, setDangTai] = useState(true);

  useEffect(() => {
    // mã vị trí không tồn tại (phòng người khác thêm) → chỉ ẩn dòng vị trí, không báo lỗi
    const taiViTri = async (maViTri) => {
      try {
        setViTri(await layViTriTheoId(maViTri));
      } catch {
        setViTri(null);
      }
    };

    const taiPhong = async () => {
      setDangTai(true);
      try {
        const thongTinPhong = await layPhongTheoId(id);
        setPhong(thongTinPhong);
        taiViTri(thongTinPhong.maViTri);
      } catch (error) {
        message.error(layThongBaoLoi(error));
      }
      setDangTai(false);
    };

    taiPhong();
  }, [id, message]);

  return { phong, viTri, dangTai };
}

function useBinhLuanPhong(maPhong) {
  const { message } = App.useApp();
  const [danhSachBinhLuan, setDanhSachBinhLuan] = useState([]);

  const taiBinhLuan = useCallback(async () => {
    try {
      const ketQua = await layBinhLuanTheoPhong(maPhong);
      // bỏ bình luận rỗng, reverse để bình luận mới lên đầu
      const coNoiDung = ketQua.filter((binhLuan) => binhLuan.noiDung?.trim());
      setDanhSachBinhLuan(coNoiDung.reverse());
    } catch (error) {
      message.error(layThongBaoLoi(error));
    }
  }, [maPhong, message]);

  useEffect(() => {
    taiBinhLuan();
  }, [taiBinhLuan]);

  return { danhSachBinhLuan, taiBinhLuan };
}

// link có #dat-phong (bấm từ trang chủ): lúc mới vào chỉ có khung chờ,
// nên đợi tải xong phòng mới có thẻ đặt phòng để cuộn tới
function useCuonToiMuc(dangTai) {
  const { hash } = useLocation();

  useEffect(() => {
    if (dangTai || !hash) return;
    window.scrollTo(0, 0);
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
  }, [dangTai, hash]);
}

function DongThongTinPhu({ phong, viTri, diemTrungBinh, soDanhGia }) {
  const { message } = App.useApp();

  const chiaSe = () => {
    navigator.clipboard.writeText(window.location.href);
    message.success("Đã sao chép đường dẫn phòng");
  };

  return (
    <div className="room-detail__phu">
      <span>
        <StarFilled className="room-detail__sao" /> {diemTrungBinh} · {soDanhGia} đánh giá
      </span>
      {viTri && (
        <span>
          <EnvironmentOutlined /> {viTri.tenViTri}, {viTri.tinhThanh}, {viTri.quocGia}
        </span>
      )}
      <span className="room-detail__hanh-dong">
        <Button type="text" icon={<ShareAltOutlined />} onClick={chiaSe}>
          Chia sẻ
        </Button>
        <NutYeuThich maPhong={phong.id} />
      </span>
    </div>
  );
}

const DO_RONG_DONG_CHO = [100, 85, 92, 60];

function KhungChoTai() {
  return (
    <div aria-hidden="true">
      <div className="room-detail__cho-ten khung-cho" />
      <div className="room-detail__cho-phu khung-cho" />
      <div className="room-detail__cho-anh khung-cho" />
      <div className="room-detail__bo-cuc">
        <div className="room-detail__cho-noi-dung">
          {DO_RONG_DONG_CHO.map((doRong) => (
            <div key={doRong} className="room-detail__cho-dong khung-cho" style={{ width: `${doRong}%` }} />
          ))}
        </div>
        <div className="room-detail__cho-the khung-cho" />
      </div>
    </div>
  );
}

export default function RoomDetail() {
  const { id } = useParams();
  const { phong, viTri, dangTai } = usePhong(id);
  const { danhSachBinhLuan, taiBinhLuan } = useBinhLuanPhong(id);
  useCuonToiMuc(dangTai);

  if (dangTai || !phong) {
    return (
      <div className="container room-detail">
        {dangTai ? <KhungChoTai /> : <Empty description="Không tìm thấy phòng này" />}
      </div>
    );
  }

  const { diemTrungBinh, soDanhGia } = tinhDiemDanhGia(danhSachBinhLuan);

  return (
    <div className="container room-detail hien-dan">
      <h1 className="room-detail__ten">{phong.tenPhong}</h1>
      <DongThongTinPhu phong={phong} viTri={viTri} diemTrungBinh={diemTrungBinh} soDanhGia={soDanhGia} />
      <ThuVienAnh hinhAnh={phong.hinhAnh} tenPhong={phong.tenPhong} />

      <div className="room-detail__bo-cuc">
        <ThongTinPhong phong={phong} />
        <BookingCard phong={phong} diemTrungBinh={diemTrungBinh} soDanhGia={soDanhGia} />
      </div>

      <section id="danh-gia" className="room-detail__danh-gia">
        <h2 className="room-detail__muc">
          <StarFilled className="room-detail__sao" /> {diemTrungBinh} · {soDanhGia} đánh giá
        </h2>
        <BinhLuan maPhong={phong.id} danhSachBinhLuan={danhSachBinhLuan} onThayDoi={taiBinhLuan} />
      </section>
    </div>
  );
}
