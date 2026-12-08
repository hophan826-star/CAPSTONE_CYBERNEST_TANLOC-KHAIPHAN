import { Link } from "react-router-dom";
import NutYeuThich from "./NutYeuThich";
import { useHienKhiCuon } from "../hooks/useHienKhiCuon";
import { doiHinhMacDinh, layTienNghi, moTaSoLuong } from "../utils/helpers";
import "./RoomCard.css";

export default function RoomCard({ phong, diaDiem, children }) {
  const [ref, daHien] = useHienKhiCuon();
  const tienNghi = layTienNghi(phong)
    .slice(0, 4)
    .map((item) => item.ten)
    .join(" · ");

  return (
    <article ref={ref} className={`room-card bat-len ${daHien ? "da-hien" : ""}`}>
      <Link to={`/room-detail/${phong.id}`} className="room-card__khung">
        <img className="room-card__hinh" src={phong.hinhAnh} alt={phong.tenPhong} onError={doiHinhMacDinh} />

        <div className="room-card__thong-tin">
          {diaDiem && <p className="room-card__phu">Toàn bộ căn hộ dịch vụ tại {diaDiem}</p>}
          <h3 className="room-card__ten">{phong.tenPhong}</h3>
          <div className="room-card__vach" />
          <p className="room-card__phu">{moTaSoLuong(phong)}</p>
          <p className="room-card__phu">{tienNghi}</p>
          <p className="room-card__gia">
            <strong>${phong.giaTien}</strong> / đêm
          </p>
        </div>
      </Link>

      {/* Nút tim nằm ngoài Link để bấm tim không bị chuyển sang trang chi tiết */}
      <div className="room-card__yeu-thich">
        <NutYeuThich maPhong={phong.id} />
      </div>

      {children && <div className="room-card__them">{children}</div>}
    </article>
  );
}

export function RoomCardSkeleton() {
  return (
    <div className="room-card" aria-hidden="true">
      <div className="room-card__khung">
        <div className="room-card__hinh khung-cho" />
        <div className="room-card__thong-tin room-card__thong-tin--cho">
          <div className="room-card__dong-cho khung-cho" />
          <div className="room-card__dong-cho khung-cho" />
          <div className="room-card__dong-cho khung-cho" />
        </div>
      </div>
    </div>
  );
}
