import { describe, expect, it } from "vitest";
import dayjs from "dayjs";
import { CHU_NHA } from "./constants";
import {
  boDau,
  doiChuNhaTrongMoTa,
  gomViTriTheoTinh,
  hienThiNgay,
  khoaNgayDatPhong,
  kiemTraNgayDaDat,
  kiemTraTrungLich,
  laDonDangO,
  laDonSapToi,
  laViTriHopLe,
  layThongBaoLoi,
  layTienNghi,
  locPhong,
  moTaSoLuong,
  tinhDiemDanhGia,
  tinhSoDem,
  tinhTongTien,
} from "./helpers";

const PHONG_MAU = [
  { id: 1, tenPhong: "Phòng A", khach: 2, giaTien: 40, phongNgu: 1, giuong: 1, phongTam: 1, wifi: true, hoBoi: false },
  {
    id: 2,
    tenPhong: "Phòng B",
    khach: 4,
    giaTien: 90,
    phongNgu: 2,
    giuong: 2,
    phongTam: 1,
    wifi: true,
    hoBoi: true,
    bep: true,
  },
  { id: 3, tenPhong: "Phòng C", khach: 6, giaTien: 250, phongNgu: 3, giuong: 3, phongTam: 2, wifi: false, hoBoi: true },
];

// Phòng đã có người ở từ 10/12 đến 13/12 (trả phòng sáng 13/12)
const DON_MAU = [{ id: 1, maPhong: 1, ngayDen: "2026-12-10T00:00:00", ngayDi: "2026-12-13T00:00:00" }];

describe("doiChuNhaTrongMoTa", () => {
  const MO_TA_API =
    "Tự nhận phòng\r\nTự nhận phòng bằng khóa thông minh.\r\nDinh Long là Chủ nhà siêu cấp\r\n" +
    "Chủ nhà siêu cấp là những chủ nhà có kinh nghiệm, được đánh giá cao và là những người cam kết mang lại quãng thời gian ở tuyệt vời cho khách.";

  it("đổi tên chủ nhà và bỏ cụm 'siêu cấp', giữ nguyên các dòng khác", () => {
    const ketQua = doiChuNhaTrongMoTa(MO_TA_API);

    expect(ketQua).toContain("Tự nhận phòng bằng khóa thông minh.");
    expect(ketQua).toContain(`${CHU_NHA} là Chủ nhà xuất sắc`);
    expect(ketQua).not.toContain("Dinh Long");
    expect(ketQua).not.toContain("siêu cấp");
  });

  it("mô tả không nhắc chủ nhà hoặc để trống thì giữ nguyên", () => {
    expect(doiChuNhaTrongMoTa("Phòng gần biển")).toBe("Phòng gần biển");
    expect(doiChuNhaTrongMoTa("")).toBe("");
  });
});

describe("hienThiNgay", () => {
  it("đọc được cả 2 dạng ngày của API", () => {
    expect(hienThiNgay("29/11/1993")).toBe("29/11/1993");
    expect(hienThiNgay("1993-11-29T00:00:00")).toBe("29/11/1993");
  });

  it("đọc được các dạng ngày khác có trong dữ liệu API", () => {
    expect(hienThiNgay("5/11/2000")).toBe("05/11/2000");
    expect(hienThiNgay("29-11-1993")).toBe("29/11/1993");
  });

  it("trả về chuỗi rỗng khi không có ngày hoặc ngày sai", () => {
    expect(hienThiNgay("")).toBe("");
    expect(hienThiNgay("abc")).toBe("");
    expect(hienThiNgay("Invalid Date")).toBe("");
  });
});

describe("tinhSoDem", () => {
  it("chỉ tính theo ngày, không tính giờ", () => {
    expect(tinhSoDem(dayjs("2026-12-01T15:00"), dayjs("2026-12-04T09:00"))).toBe(3);
  });

  it("đơn có ngày đi trước ngày đến thì tính 0 đêm", () => {
    expect(tinhSoDem(dayjs("2026-06-04"), dayjs("2026-05-22"))).toBe(0);
  });
});

describe("tinhTongTien", () => {
  it("lấy giá nhân số đêm rồi cộng phí vệ sinh $8", () => {
    expect(tinhTongTien(25, 7)).toBe(183);
  });
});

describe("tinhDiemDanhGia", () => {
  it("bỏ qua bình luận 0 sao khi tính điểm", () => {
    const danhSach = [{ saoBinhLuan: 5 }, { saoBinhLuan: 4 }, { saoBinhLuan: 0 }];
    expect(tinhDiemDanhGia(danhSach)).toEqual({ diemTrungBinh: "4.5", soDanhGia: 2 });
  });

  it("chưa có ai chấm sao thì hiện Mới", () => {
    expect(tinhDiemDanhGia([{ saoBinhLuan: 0 }])).toEqual({ diemTrungBinh: "Mới", soDanhGia: 0 });
  });
});

describe("layTienNghi và moTaSoLuong", () => {
  it("chỉ lấy những tiện nghi phòng có", () => {
    const tenTienNghi = layTienNghi(PHONG_MAU[1]).map((tienNghi) => tienNghi.ten);
    expect(tenTienNghi).toEqual(["Wifi", "Bếp", "Tivi", "Hồ bơi", "Bàn ủi"]);
  });

  it("phòng chưa ghi Wifi, Tivi, Bàn ủi vẫn được tính là có", () => {
    const tenTienNghi = layTienNghi({ id: 9 }).map((tienNghi) => tienNghi.ten);
    expect(tenTienNghi).toEqual(["Wifi", "Tivi", "Bàn ủi"]);
  });

  it("ghi đủ số khách, phòng ngủ, giường, phòng tắm", () => {
    expect(moTaSoLuong(PHONG_MAU[0])).toBe("2 khách · 1 phòng ngủ · 1 giường · 1 phòng tắm");
  });
});

describe("locPhong", () => {
  it("không chọn gì thì hiện đủ phòng", () => {
    expect(locPhong(PHONG_MAU, { soKhach: 1, giaToiDa: undefined, tienNghi: [] })).toHaveLength(3);
  });

  it("lọc theo số khách", () => {
    const ketQua = locPhong(PHONG_MAU, { soKhach: 5, giaToiDa: undefined, tienNghi: [] });
    expect(ketQua.map((phong) => phong.id)).toEqual([3]);
  });

  it("lọc theo giá tối đa", () => {
    const ketQua = locPhong(PHONG_MAU, { soKhach: 1, giaToiDa: 100, tienNghi: [] });
    expect(ketQua.map((phong) => phong.id)).toEqual([1, 2]);
  });

  it("phòng phải có đủ mọi tiện nghi đã chọn", () => {
    const ketQua = locPhong(PHONG_MAU, { soKhach: 1, giaToiDa: undefined, tienNghi: ["hoBoi", "bep"] });
    expect(ketQua.map((phong) => phong.id)).toEqual([2]);
  });

  it("lọc theo tiện nghi mặc định thì phòng nào cũng đạt", () => {
    const ketQua = locPhong(PHONG_MAU, { soKhach: 1, giaToiDa: undefined, tienNghi: ["wifi", "tivi", "banUi"] });
    expect(ketQua).toHaveLength(3);
  });
});

describe("kiemTraNgayDaDat", () => {
  it("khóa các ngày khách đang ở", () => {
    expect(kiemTraNgayDaDat(dayjs("2026-12-10"), DON_MAU)).toBe(true);
    expect(kiemTraNgayDaDat(dayjs("2026-12-12"), DON_MAU)).toBe(true);
  });

  it("ngày trước đó và ngày trả phòng vẫn đặt được", () => {
    expect(kiemTraNgayDaDat(dayjs("2026-12-09"), DON_MAU)).toBe(false);
    expect(kiemTraNgayDaDat(dayjs("2026-12-13"), DON_MAU)).toBe(false);
  });
});

describe("kiemTraTrungLich", () => {
  it("báo trùng khi khoảng ngày chạm vào đơn cũ", () => {
    expect(kiemTraTrungLich([dayjs("2026-12-08"), dayjs("2026-12-11")], DON_MAU)).toBe(true);
    expect(kiemTraTrungLich([dayjs("2026-12-05"), dayjs("2026-12-20")], DON_MAU)).toBe(true);
  });

  it("không trùng khi đi trước hoặc đến sau đơn cũ", () => {
    expect(kiemTraTrungLich([dayjs("2026-12-08"), dayjs("2026-12-10")], DON_MAU)).toBe(false);
    expect(kiemTraTrungLich([dayjs("2026-12-13"), dayjs("2026-12-15")], DON_MAU)).toBe(false);
  });
});

describe("khoaNgayDatPhong", () => {
  // Tính theo hôm nay để test chạy ngày nào cũng đúng: phòng có khách ở từ ngày +5 tới sáng ngày +8
  const homNay = dayjs().startOf("day");
  const sauNgay = (soNgay) => homNay.add(soNgay, "day");
  const donSapToi = [{ id: 2, maPhong: 1, ngayDen: sauNgay(5).format(), ngayDi: sauNgay(8).format() }];

  it("khóa ngày đã qua, hôm nay vẫn chọn được", () => {
    expect(khoaNgayDatPhong(sauNgay(-1), undefined, [])).toBe(true);
    expect(khoaNgayDatPhong(homNay, undefined, [])).toBe(false);
  });

  it("chưa chọn ngày nào thì khóa những đêm đã có người ở", () => {
    expect(khoaNgayDatPhong(sauNgay(5), undefined, donSapToi)).toBe(true);
    expect(khoaNgayDatPhong(sauNgay(8), undefined, donSapToi)).toBe(false);
  });

  it("đã chọn ngày nhận phòng thì trả phòng được đúng ngày khách khác nhận phòng", () => {
    expect(khoaNgayDatPhong(sauNgay(5), sauNgay(2), donSapToi)).toBe(false);
  });

  it("không cho chọn khoảng ngày chồng lên đơn khác", () => {
    expect(khoaNgayDatPhong(sauNgay(6), sauNgay(2), donSapToi)).toBe(true);
    expect(khoaNgayDatPhong(sauNgay(10), sauNgay(2), donSapToi)).toBe(true);
  });

  it("bấm ngày trả phòng trước rồi lùi về ngày nhận phòng cũng không được chồng lên đơn khác", () => {
    expect(khoaNgayDatPhong(sauNgay(2), sauNgay(10), donSapToi)).toBe(true);
    expect(khoaNgayDatPhong(sauNgay(8), sauNgay(10), donSapToi)).toBe(false);
  });
});

describe("laDonDangO", () => {
  const taoDon = (ngayDen, ngayDi) => ({
    ngayDen: dayjs().add(ngayDen, "day").format(),
    ngayDi: dayjs().add(ngayDi, "day").format(),
  });

  it("đã nhận phòng mà chưa tới ngày trả phòng là đang ở", () => {
    expect(laDonDangO(taoDon(-1, 2))).toBe(true);
    expect(laDonDangO(taoDon(0, 1))).toBe(true);
  });

  it("chưa tới ngày nhận phòng hoặc đã tới ngày trả phòng thì không phải đang ở", () => {
    expect(laDonDangO(taoDon(1, 3))).toBe(false);
    expect(laDonDangO(taoDon(-3, 0))).toBe(false);
  });
});

describe("laDonSapToi", () => {
  it("đơn chưa tới ngày nhận phòng là sắp tới", () => {
    expect(laDonSapToi({ ngayDen: dayjs().add(3, "day").format() })).toBe(true);
    expect(laDonSapToi({ ngayDen: dayjs().subtract(3, "day").format() })).toBe(false);
  });
});

describe("layThongBaoLoi", () => {
  it("lấy câu báo lỗi API gửi về", () => {
    const loi = { response: { data: { content: "Email đã tồn tại!" } } };
    expect(layThongBaoLoi(loi)).toBe("Email đã tồn tại!");
  });

  it("không có câu báo lỗi thì dùng câu mặc định", () => {
    expect(layThongBaoLoi(new Error("Network Error"))).toBe("Có lỗi xảy ra, vui lòng thử lại");
  });
});

describe("boDau", () => {
  it("bỏ dấu và viết thường, kể cả chữ đ", () => {
    expect(boDau("Hà Nội")).toBe("ha noi");
    expect(boDau("Đà Lạt")).toBe("da lat");
  });
});

describe("laViTriHopLe", () => {
  it("giữ vị trí có tên và tỉnh thật", () => {
    expect(laViTriHopLe({ tenViTri: "Quận 1", tinhThanh: "Hồ Chí Minh" })).toBe(true);
  });

  it("bỏ vị trí rác chỉ có chữ string hoặc để trống", () => {
    expect(laViTriHopLe({ tenViTri: "string", tinhThanh: "string" })).toBe(false);
    expect(laViTriHopLe({ tenViTri: "Quận 1", tinhThanh: " " })).toBe(false);
    expect(laViTriHopLe({ tenViTri: null, tinhThanh: "Hà Nội" })).toBe(false);
  });
});

describe("gomViTriTheoTinh", () => {
  it("mỗi tỉnh chỉ giữ vị trí đầu tiên và giữ nguyên thứ tự", () => {
    const danhSach = [
      { id: 1, tenViTri: "Quận 1", tinhThanh: "Hồ Chí Minh" },
      { id: 2, tenViTri: "Cái Răng", tinhThanh: "Cần Thơ" },
      { id: 3, tenViTri: "Quận 2", tinhThanh: "Hồ Chí Minh" },
    ];
    expect(gomViTriTheoTinh(danhSach).map((viTri) => viTri.id)).toEqual([1, 2]);
  });
});
