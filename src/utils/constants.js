export const DINH_DANG_NGAY = "DD/MM/YYYY";
export const DINH_DANG_NGAY_API = "YYYY-MM-DD";

export const HINH_MAC_DINH = "/hinh-mac-dinh.svg";
export const VIDEO_BANNER = {
  src: "/videos/gioi-thieu.mp4",
  poster: "/videos/poster-video.jpg",
};

// ảnh đúng địa điểm (Wikimedia Commons) theo mã vị trí API; chỉ đổi hình hiển thị, không sửa data API
export const HINH_DIEM_DEN = {
  1: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Notre_dame_saigon.jpg/330px-Notre_dame_saigon.jpg",
  2: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/M%E1%BB%99t_c%E1%BA%A3nh_%E1%BB%9F_ch%E1%BB%A3_n%E1%BB%95i_C%C3%A1i_R%C4%83ng.jpg/330px-M%E1%BB%99t_c%E1%BA%A3nh_%E1%BB%9F_ch%E1%BB%A3_n%E1%BB%95i_C%C3%A1i_R%C4%83ng.jpg",
  3: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Nha_Trang_%2C_Vietnam_-_panoramio_%2835%29.jpg/330px-Nha_Trang_%2C_Vietnam_-_panoramio_%2835%29.jpg",
  4: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Cau_The_Huc_%28Pont_du_soleil_levant%29.jpg/330px-Cau_The_Huc_%28Pont_du_soleil_levant%29.jpg",
  5: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Bai-sao-phu-quoc-tuonglamphotos.jpg/330px-Bai-sao-phu-quoc-tuonglamphotos.jpg",
  6: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/C%E1%BA%A7u_R%E1%BB%93ng.jpg/330px-C%E1%BA%A7u_R%E1%BB%93ng.jpg",
  7: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/%C4%90%E1%BB%89nh_Langbiang.JPG/330px-%C4%90%E1%BB%89nh_Langbiang.JPG",
  8: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Mui_Ne2.jpg/330px-Mui_Ne2.jpg",
};

// API không có chủ nhà nên mọi phòng dùng chung tên này
export const CHU_NHA = "TanLoc & KhaiPhan";

export const PHI_VE_SINH = 8;

export const LIEN_HE = {
  email: "lienhecybernest@gmail.com",
};

export const QUY_TAC_MAT_KHAU = [
  { required: true, message: "Vui lòng nhập mật khẩu" },
  { min: 6, message: "Mật khẩu ít nhất 6 ký tự" },
];

export const SO_DONG_MOI_TRANG = 10;

// key = tên trường true/false của phòng trên API
export const DANH_SACH_TIEN_NGHI = [
  { key: "wifi", ten: "Wifi" },
  { key: "bep", ten: "Bếp" },
  { key: "dieuHoa", ten: "Điều hòa" },
  { key: "mayGiat", ten: "Máy giặt" },
  { key: "tivi", ten: "Tivi" },
  { key: "doXe", ten: "Chỗ đỗ xe" },
  { key: "hoBoi", ten: "Hồ bơi" },
  { key: "banUi", ten: "Bàn ủi" },
];

// phòng nào cũng có dù API chưa ghi; API tách "bàn là"/"bàn ủi" thành 2 trường nên chỉ giữ banUi
export const TIEN_NGHI_MAC_DINH = ["wifi", "tivi", "banUi"];
