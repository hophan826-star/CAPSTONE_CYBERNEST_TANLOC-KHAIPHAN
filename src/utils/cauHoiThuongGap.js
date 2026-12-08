import { PHI_VE_SINH } from "./constants";

export const DANH_SACH_CAU_HOI = [
  {
    key: "dat-phong",
    cauHoi: "Làm sao để đặt phòng?",
    traLoi:
      "Mở trang chi tiết của phòng bạn chọn, chọn ngày nhận phòng, ngày trả phòng và số khách ở khung đặt phòng, rồi bấm Đặt phòng và xác nhận.",
  },
  {
    key: "dang-nhap",
    cauHoi: "Tôi có cần tài khoản mới đặt được phòng không?",
    traLoi:
      "Có. Bạn có thể xem phòng thoải mái, nhưng cần đăng nhập mới đặt được. Chưa có tài khoản thì bạn đăng ký miễn phí ở nút Đăng ký trên đầu trang.",
  },
  {
    key: "tong-tien",
    cauHoi: "Tổng tiền được tính như thế nào?",
    traLoi: `Tổng tiền bằng giá mỗi đêm nhân với số đêm, cộng thêm phí vệ sinh $${PHI_VE_SINH}. Bạn thấy số tiền cuối cùng ngay trước khi xác nhận đặt phòng.`,
  },
  {
    key: "ngay-bi-khoa",
    cauHoi: "Vì sao tôi không chọn được một số ngày?",
    traLoi:
      "Những ngày đã qua hoặc đã có khách khác đặt sẽ bị làm mờ trên lịch. Bạn hãy chọn khoảng ngày còn trống khác.",
  },
  {
    key: "so-khach",
    cauHoi: "Mỗi phòng nhận tối đa bao nhiêu khách?",
    traLoi:
      "Số khách tối đa được ghi ngay dưới mục Khách trong khung đặt phòng. Bạn không thể chọn số khách vượt quá con số này.",
  },
  {
    key: "xem-lai",
    cauHoi: "Tôi xem lại các phòng đã đặt ở đâu?",
    traLoi: "Vào Trang cá nhân từ menu tài khoản, các đơn của bạn nằm ở thẻ Phòng đã thuê.",
  },
  {
    key: "huy-phong",
    cauHoi: "Tôi có thể hủy đặt phòng không?",
    traLoi:
      "Có, ở thẻ Phòng đã thuê trong Trang cá nhân, bấm Hủy đặt phòng. Bạn chỉ hủy được những đơn chưa đến ngày nhận phòng.",
  },
  {
    key: "yeu-thich",
    cauHoi: "Làm sao để lưu lại phòng mình thích?",
    traLoi:
      "Bấm biểu tượng trái tim ở góc ảnh phòng. Các phòng đã lưu hiện ở thẻ Phòng yêu thích trong Trang cá nhân và được ghi nhớ trên trình duyệt bạn đang dùng.",
  },
  {
    key: "cap-nhat-ho-so",
    cauHoi: "Tôi đổi thông tin cá nhân hoặc ảnh đại diện ở đâu?",
    traLoi:
      "Trong Trang cá nhân, bấm Cập nhật ảnh để đổi ảnh, hoặc Chỉnh sửa hồ sơ để đổi họ tên, số điện thoại, ngày sinh.",
  },
];
