import { Avatar, Typography } from "antd";
import { CalendarOutlined, ClearOutlined, HomeOutlined, TrophyOutlined } from "@ant-design/icons";
import { FaHandsWash, FaParking, FaSnowflake, FaSwimmingPool, FaTv, FaUtensils, FaWifi } from "react-icons/fa";
import { MdIron } from "react-icons/md";
import { CHU_NHA } from "../../utils/constants";
import { doiChuNhaTrongMoTa, layTienNghi, moTaSoLuong } from "../../utils/helpers";
import "./ThongTinPhong.css";

const DIEM_NOI_BAT = [
  {
    icon: <HomeOutlined />,
    tieuDe: "Toàn bộ căn hộ",
    moTa: "Cả căn hộ là của riêng bạn, không ở chung với ai khác.",
  },
  {
    icon: <ClearOutlined />,
    tieuDe: "Dọn dẹp kỹ trước mỗi lượt khách",
    moTa: "Chăn ga được thay mới, phòng được lau dọn và khử khuẩn trước khi bạn đến.",
  },
  {
    icon: <TrophyOutlined />,
    tieuDe: `${CHU_NHA} là chủ nhà tận tâm`,
    moTa: "Phản hồi nhanh, nhiệt tình hỗ trợ và được nhiều khách đánh giá cao.",
  },
  {
    icon: <CalendarOutlined />,
    tieuDe: "Hủy miễn phí trước ngày nhận phòng",
    moTa: "Đổi kế hoạch? Bạn có thể tự hủy đơn trong trang cá nhân.",
  },
];

// Mỗi tiện nghi một icon, key trùng với DANH_SACH_TIEN_NGHI trong constants.js
const ICON_TIEN_NGHI = {
  wifi: <FaWifi />,
  bep: <FaUtensils />,
  dieuHoa: <FaSnowflake />,
  mayGiat: <FaHandsWash />,
  tivi: <FaTv />,
  doXe: <FaParking />,
  hoBoi: <FaSwimmingPool />,
  banUi: <MdIron />,
};

function ChuNha({ phong }) {
  return (
    <div className="thong-tin-phong__chu-nha">
      <div>
        <h2 className="thong-tin-phong__tieu-de">Trọn căn hộ tiện nghi · Chủ nhà {CHU_NHA}</h2>
        <p className="thong-tin-phong__so-luong">{moTaSoLuong(phong)}</p>
      </div>
      <Avatar.Group className="thong-tin-phong__nhom-avatar">
        <Avatar size={52} className="thong-tin-phong__avatar">
          TL
        </Avatar>
        <Avatar size={52} className="thong-tin-phong__avatar thong-tin-phong__avatar--phu">
          KP
        </Avatar>
      </Avatar.Group>
    </div>
  );
}

function DanhSachDiemNoiBat() {
  return (
    <ul className="diem-noi-bat">
      {DIEM_NOI_BAT.map((diem) => (
        <li key={diem.tieuDe}>
          <span className="diem-noi-bat__icon">{diem.icon}</span>
          <div>
            <p className="diem-noi-bat__tieu-de">{diem.tieuDe}</p>
            <p className="diem-noi-bat__mo-ta">{diem.moTa}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function DanhSachTienNghi({ phong }) {
  return (
    <ul className="tien-ich">
      {layTienNghi(phong).map((tienNghi) => (
        <li key={tienNghi.key}>
          <span className="tien-ich__icon">{ICON_TIEN_NGHI[tienNghi.key]}</span>
          {tienNghi.ten}
        </li>
      ))}
    </ul>
  );
}

export default function ThongTinPhong({ phong }) {
  return (
    <div className="thong-tin-phong">
      <ChuNha phong={phong} />
      <DanhSachDiemNoiBat />

      <section className="thong-tin-phong__muc">
        <h2 className="thong-tin-phong__tieu-de">Giới thiệu về chỗ ở</h2>
        <Typography.Paragraph
          className="thong-tin-phong__mo-ta"
          ellipsis={{ rows: 4, expandable: true, symbol: "Hiển thị thêm" }}
        >
          {doiChuNhaTrongMoTa(phong.moTa)}
        </Typography.Paragraph>
      </section>

      <section className="thong-tin-phong__muc">
        <h2 className="thong-tin-phong__tieu-de">Các tiện ích đi kèm</h2>
        <DanhSachTienNghi phong={phong} />
      </section>
    </div>
  );
}
