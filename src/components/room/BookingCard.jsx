import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { App, Button, DatePicker } from "antd";
import { MinusOutlined, PlusOutlined, StarFilled } from "@ant-design/icons";
import { useSoChay } from "../../hooks/useSoChay";
import { useAuthStore } from "../../store/useAuthStore";
import { useSearchStore } from "../../store/useSearchStore";
import { datPhong, layDanhSachDatPhong } from "../../services/datPhongService";
import { DINH_DANG_NGAY, DINH_DANG_NGAY_API, PHI_VE_SINH } from "../../utils/constants";
import { khoaNgayDatPhong, kiemTraTrungLich, layThongBaoLoi, tinhSoDem, tinhTongTien } from "../../utils/helpers";
import "./BookingCard.css";

// Theo đặc tả: lấy hết đơn đặt phòng rồi lọc theo mã phòng để biết những ngày đã có người đặt
function useDonCuaPhong(maPhong) {
  const { message } = App.useApp();
  const [donCuaPhong, setDonCuaPhong] = useState([]);

  const taiDonCuaPhong = useCallback(async () => {
    try {
      const tatCaDon = await layDanhSachDatPhong();
      setDonCuaPhong(tatCaDon.filter((don) => don.maPhong === maPhong));
    } catch (error) {
      message.error(layThongBaoLoi(error));
    }
  }, [maPhong, message]);

  useEffect(() => {
    taiDonCuaPhong();
  }, [taiDonCuaPhong]);

  return { donCuaPhong, taiDonCuaPhong };
}

function ChonSoKhach({ soKhach, toiDa, onDoi }) {
  return (
    <div className="booking-card__khach">
      <div>
        <p className="booking-card__nhan">Khách</p>
        <p className="booking-card__phu">Tối đa {toiDa} khách</p>
      </div>
      <div className="booking-card__dem-khach">
        <Button
          shape="circle"
          size="large"
          icon={<MinusOutlined />}
          aria-label="Bớt 1 khách"
          disabled={soKhach <= 1}
          onClick={() => onDoi(soKhach - 1)}
        />
        <span>{soKhach}</span>
        <Button
          shape="circle"
          size="large"
          icon={<PlusOutlined />}
          aria-label="Thêm 1 khách"
          disabled={soKhach >= toiDa}
          onClick={() => onDoi(soKhach + 1)}
        />
      </div>
    </div>
  );
}

function BangTinhTien({ giaTien, soDem }) {
  const tienPhong = useSoChay(giaTien * soDem);
  const tongTien = useSoChay(tinhTongTien(giaTien, soDem));

  return (
    <div className="booking-card__tinh-tien">
      <div>
        <span>
          ${giaTien} × {soDem} đêm
        </span>
        <span>${tienPhong}</span>
      </div>
      <div>
        <span>Phí vệ sinh</span>
        <span>${PHI_VE_SINH}</span>
      </div>
      <div className="booking-card__tong">
        <span>Tổng trước thuế</span>
        <span>${tongTien}</span>
      </div>
    </div>
  );
}

// Vòng tròn và dấu tick là hai nét SVG, CSS vẽ dần từng nét (xem .dau-tick trong BookingCard.css)
function DauTick() {
  return (
    <svg className="dau-tick" viewBox="0 0 52 52" aria-hidden="true">
      <circle className="dau-tick__vong" cx="26" cy="26" r="24" />
      <path className="dau-tick__net" d="M14 27 l8 8 l16 -17" />
    </svg>
  );
}

// Trả về lời nhắc nếu chưa đặt được, trả về chuỗi rỗng nếu mọi thứ hợp lệ
const kiemTraDonDat = (khoangNgay, soDem, donCuaPhong) => {
  if (soDem < 1) {
    return "Vui lòng chọn ngày nhận phòng và ngày trả phòng (ít nhất 1 đêm)";
  }
  if (kiemTraTrungLich(khoangNgay, donCuaPhong)) {
    return "Phòng đã có người đặt trong khoảng ngày này, vui lòng chọn ngày khác";
  }
  return "";
};

function DauThe({ giaTien, diemTrungBinh, soDanhGia }) {
  return (
    <div className="booking-card__dau">
      <p className="booking-card__gia">
        <strong>${giaTien}</strong> / đêm
      </p>
      <Link to="#danh-gia" className="booking-card__danh-gia">
        <StarFilled /> {diemTrungBinh} · {soDanhGia} đánh giá
      </Link>
    </div>
  );
}

function ChonNgay({ khoangNgay, donCuaPhong, onDoi }) {
  // info.from là ngày khách vừa bấm ở ô bên kia, dùng để khóa những ngày làm khoảng ngày chồng lên đơn khác.
  // Lúc kiểm tra lại ngày trả phòng đã chọn, antd không gửi info.from, nên lấy ngày nhận phòng đang chọn,
  // để ngày trả phòng trùng ngày nhận phòng của đơn khác không bị đánh dấu sai
  const khoaNgay = (ngay, info) => {
    const laNgayTraPhongDaChon = Boolean(khoangNgay) && ngay.isSame(khoangNgay[1], "day");
    const ngayDaChon = info?.from ?? (laNgayTraPhongDaChon ? khoangNgay[0] : undefined);
    return khoaNgayDatPhong(ngay, ngayDaChon, donCuaPhong);
  };

  return (
    <>
      <div className="booking-card__nhan-ngay">
        <span>Nhận phòng</span>
        <span>Trả phòng</span>
      </div>
      <DatePicker.RangePicker
        className="booking-card__chon-ngay"
        classNames={{ popup: { root: "booking-card__lich" } }}
        variant="borderless"
        size="large"
        format={DINH_DANG_NGAY}
        placeholder={["Thêm ngày", "Thêm ngày"]}
        disabledDate={khoaNgay}
        value={khoangNgay}
        onChange={onDoi}
      />
    </>
  );
}

const taoDonDatPhong = (maPhong, khoangNgay, soKhach, maNguoiDung) => ({
  id: 0,
  maPhong,
  ngayDen: khoangNgay[0].format(DINH_DANG_NGAY_API),
  ngayDi: khoangNgay[1].format(DINH_DANG_NGAY_API),
  soLuongKhach: soKhach,
  maNguoiDung,
});

// Hỏi lại khách rồi mới gửi đơn lên API, gửi xong gọi onDaDat để tải lại lịch đã đặt
function useGuiDonDatPhong(phong, onDaDat) {
  const { message, modal } = App.useApp();
  const userLogin = useAuthStore((state) => state.userLogin);

  const guiDon = async (khoangNgay, soKhach) => {
    try {
      await datPhong(taoDonDatPhong(phong.id, khoangNgay, soKhach, userLogin.user.id));
      modal.success({
        icon: <DauTick />,
        centered: true,
        title: "Đặt phòng thành công!",
        content: "Bạn có thể xem lại đơn ở trang cá nhân.",
        okText: "Đóng",
      });
      onDaDat();
    } catch (error) {
      message.error(layThongBaoLoi(error));
    }
  };

  return (khoangNgay, soKhach, soDem) =>
    modal.confirm({
      title: "Xác nhận đặt phòng",
      content: `${khoangNgay[0].format(DINH_DANG_NGAY)} → ${khoangNgay[1].format(DINH_DANG_NGAY)} · ${soKhach} khách · Tổng $${tinhTongTien(phong.giaTien, soDem)}`,
      okText: "Đặt phòng",
      cancelText: "Hủy",
      onOk: () => guiDon(khoangNgay, soKhach),
    });
}

export default function BookingCard({ phong, diemTrungBinh, soDanhGia }) {
  const { message } = App.useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const userLogin = useAuthStore((state) => state.userLogin);
  const timKiemDaLuu = useSearchStore();
  const [khoangNgay, setKhoangNgay] = useState(timKiemDaLuu.khoangNgay);
  const [soKhach, setSoKhach] = useState(Math.min(timKiemDaLuu.soKhach, phong.khach));
  const { donCuaPhong, taiDonCuaPhong } = useDonCuaPhong(phong.id);
  const soDem = khoangNgay ? tinhSoDem(khoangNgay[0], khoangNgay[1]) : 0;

  const xacNhanDatPhong = useGuiDonDatPhong(phong, () => {
    setKhoangNgay(null);
    taiDonCuaPhong();
  });

  const handleDatPhong = () => {
    if (!userLogin) {
      message.info("Vui lòng đăng nhập để đặt phòng");
      navigate("/dangnhap", { state: { trangTruoc: location.pathname } });
      return;
    }
    const loiNhac = kiemTraDonDat(khoangNgay, soDem, donCuaPhong);
    if (loiNhac) {
      message.warning(loiNhac);
      return;
    }
    xacNhanDatPhong(khoangNgay, soKhach, soDem);
  };

  return (
    <aside id="dat-phong" className="booking-card">
      <DauThe giaTien={phong.giaTien} diemTrungBinh={diemTrungBinh} soDanhGia={soDanhGia} />
      <div className="booking-card__khung">
        <ChonNgay khoangNgay={khoangNgay} donCuaPhong={donCuaPhong} onDoi={setKhoangNgay} />
        <ChonSoKhach soKhach={soKhach} toiDa={phong.khach} onDoi={setSoKhach} />
      </div>
      <button type="button" className="nut-3d booking-card__nut" onClick={handleDatPhong}>
        Đặt phòng
      </button>
      <p className="booking-card__ghi-chu">Bạn vẫn chưa bị trừ tiền</p>
      {soDem > 0 && <BangTinhTien giaTien={phong.giaTien} soDem={soDem} />}
    </aside>
  );
}
