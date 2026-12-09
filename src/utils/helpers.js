import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import {
  CHU_NHA,
  DANH_SACH_TIEN_NGHI,
  DINH_DANG_NGAY,
  HINH_MAC_DINH,
  PHI_VE_SINH,
  TIEN_NGHI_MAC_DINH,
} from "./constants";

// Plugin để dayjs đọc được ngày dạng "29/11/1993"
dayjs.extend(customParseFormat);

// Lỗi từ API có dạng { statusCode, message, content: "nội dung lỗi" }
export const layThongBaoLoi = (error) => {
  const noiDung = error.response?.data?.content;
  if (typeof noiDung === "string") {
    return noiDung;
  }
  return "Có lỗi xảy ra, vui lòng thử lại";
};

export const doiHinhMacDinh = (event) => {
  event.target.src = HINH_MAC_DINH;
};

// Bỏ dấu và viết thường để gõ "ha noi" vẫn tìm ra "Hà Nội"
export const boDau = (chuoi) => chuoi.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");

// API có sẵn vài vị trí rác (tên và tỉnh đều là "string"), ô tìm địa điểm không hiện những vị trí này
const laChuHopLe = (chu) => Boolean(chu) && chu.trim() !== "" && chu.trim().toLowerCase() !== "string";

export const laViTriHopLe = (viTri) => laChuHopLe(viTri.tenViTri) && laChuHopLe(viTri.tinhThanh);

// Mỗi tỉnh thành chỉ giữ vị trí đầu tiên (Quận 1 và Quận 2 cùng thuộc Hồ Chí Minh thì chỉ lấy Quận 1)
export const gomViTriTheoTinh = (danhSachViTri) =>
  danhSachViTri.filter(
    (viTri, thuTu) =>
      danhSachViTri.findIndex((item) => boDau(item.tinhThanh.trim()) === boDau(viTri.tinhThanh.trim())) === thuTu,
  );

// Dữ liệu API có ngày dạng "29/11/1993", "5/11/1993", "29-11-1993" hoặc "1993-11-29T00:00:00"
const CAC_DANG_NGAY_VIET = [DINH_DANG_NGAY, "D/M/YYYY", "DD-MM-YYYY"];

export const docNgay = (chuoiNgay) => {
  if (!chuoiNgay) {
    return null;
  }

  const ngay = dayjs(chuoiNgay, CAC_DANG_NGAY_VIET, true);
  if (ngay.isValid()) {
    return ngay;
  }

  const ngayKhac = dayjs(chuoiNgay);
  if (ngayKhac.isValid()) {
    return ngayKhac;
  }
  return null;
};

export const hienThiNgay = (chuoiNgay) => {
  const ngay = docNgay(chuoiNgay);
  if (!ngay) {
    return "";
  }
  return ngay.format(DINH_DANG_NGAY);
};

// API có vài đơn ngày đi trước ngày đến, khi đó tính 0 đêm thay vì ra số âm
export const tinhSoDem = (ngayDen, ngayDi) => Math.max(ngayDi.startOf("day").diff(ngayDen.startOf("day"), "day"), 0);

export const tinhTongTien = (giaTien, soDem) => giaTien * soDem + PHI_VE_SINH;

// Bình luận 0 sao là bình luận chưa chấm điểm, nên không tính vào điểm trung bình
export const tinhDiemDanhGia = (danhSachBinhLuan) => {
  const coSao = danhSachBinhLuan.filter((binhLuan) => binhLuan.saoBinhLuan > 0);
  if (coSao.length === 0) {
    return { diemTrungBinh: "Mới", soDanhGia: 0 };
  }

  const tongSao = coSao.reduce((tong, binhLuan) => tong + Math.min(binhLuan.saoBinhLuan, 5), 0);
  return { diemTrungBinh: (tongSao / coSao.length).toFixed(1), soDanhGia: coSao.length };
};

const coTienNghi = (phong, key) => TIEN_NGHI_MAC_DINH.includes(key) || Boolean(phong[key]);

export const layTienNghi = (phong) => DANH_SACH_TIEN_NGHI.filter((tienNghi) => coTienNghi(phong, tienNghi.key));

export const moTaSoLuong = (phong) =>
  `${phong.khach} khách · ${phong.phongNgu} phòng ngủ · ${phong.giuong} giường · ${phong.phongTam} phòng tắm`;

// Mô tả phòng trên API ghi tên chủ nhà khác nhau ở từng phòng, nên khi hiển thị đổi về chủ nhà chung của CyberNest
export const doiChuNhaTrongMoTa = (moTa) =>
  moTa
    .replace(
      /Chủ nhà siêu cấp là những chủ nhà có kinh nghiệm, được đánh giá cao và là những người cam kết mang lại quãng thời gian ở tuyệt vời cho khách\./g,
      "Chủ nhà xuất sắc là những chủ nhà giàu kinh nghiệm, được khách đánh giá cao và luôn mang đến kỳ nghỉ tuyệt vời.",
    )
    .replace(/.+ là Chủ nhà siêu cấp/g, `${CHU_NHA} là Chủ nhà xuất sắc`);

// boLoc có dạng { soKhach, giaToiDa, tienNghi }; giaToiDa để trống là không giới hạn giá
export const locPhong = (danhSachPhong, boLoc) =>
  danhSachPhong.filter((phong) => {
    const duCho = phong.khach >= boLoc.soKhach;
    const hopGia = !boLoc.giaToiDa || phong.giaTien <= boLoc.giaToiDa;
    const duTienNghi = boLoc.tienNghi.every((key) => coTienNghi(phong, key));
    return duCho && hopGia && duTienNghi;
  });

// Khách ở từ ngày đến tới trước ngày đi, nên ngày đi của đơn cũ vẫn cho người khác nhận phòng
export const kiemTraNgayDaDat = (ngay, danhSachDon) =>
  danhSachDon.some((don) => !ngay.isBefore(dayjs(don.ngayDen), "day") && ngay.isBefore(dayjs(don.ngayDi), "day"));

// Hai khoảng ngày bị trùng khi khoảng này bắt đầu trước lúc khoảng kia kết thúc và ngược lại
export const kiemTraTrungLich = (khoangNgay, danhSachDon) =>
  danhSachDon.some(
    (don) => khoangNgay[0].isBefore(dayjs(don.ngayDi), "day") && khoangNgay[1].isAfter(dayjs(don.ngayDen), "day"),
  );

// Ngày bị khóa trên lịch đặt phòng. ngayDaChon là ngày khách đã bấm trước ở ô bên kia (chưa bấm thì để trống).
// Chưa chọn ngày nào: khóa những đêm đã có người ở. Đã chọn một ngày: khóa ngày nào làm khoảng ngày chồng lên
// đơn khác, nên vẫn trả phòng được đúng ngày khách khác nhận phòng
export const khoaNgayDatPhong = (ngay, ngayDaChon, danhSachDon) => {
  if (ngay.isBefore(dayjs(), "day")) {
    return true;
  }
  if (!ngayDaChon) {
    return kiemTraNgayDaDat(ngay, danhSachDon);
  }
  const khoangNgay = ngay.isBefore(ngayDaChon, "day") ? [ngay, ngayDaChon] : [ngayDaChon, ngay];
  return kiemTraTrungLich(khoangNgay, danhSachDon);
};

export const laDonSapToi = (don) => dayjs(don.ngayDen).isAfter(dayjs(), "day");

// Đơn đang ở: đã tới ngày nhận phòng nhưng chưa tới ngày trả phòng
export const laDonDangO = (don) =>
  !dayjs().isBefore(dayjs(don.ngayDen), "day") && dayjs().isBefore(dayjs(don.ngayDi), "day");
