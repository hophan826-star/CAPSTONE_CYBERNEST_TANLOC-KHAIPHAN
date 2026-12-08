# CyberNest

Dự án cuối khóa CyberSoft (Bootcamp 96, nhóm GP09): web đặt phòng giống Airbnb, dùng API của CyberSoft.

- Tác giả: **TanLoc & KhaiPhan**
- API: [airbnbnew.cybersoft.edu.vn/swagger](https://airbnbnew.cybersoft.edu.vn/swagger/index.html)
- Demo tham khảo: [demo5.cybersoft.edu.vn](https://demo5.cybersoft.edu.vn/)
- Link deploy (Vercel): _cập nhật sau khi deploy_
- Video demo (YouTube): _cập nhật sau khi đăng video_
- Wireframe (Balsamiq): docs/CyberNest-wireframe.bmpr

## Công nghệ

React 18 + Vite, React Router, Zustand, Axios, Ant Design 5 (form kiểm tra dữ liệu bằng `rules` của antd), React Icons, Day.js, Vitest (test).

## Chạy dự án

1. Cài thư viện: `npm install`
2. Tạo file `.env` (chép từ `.env.example`) và điền tokenCybersoft của lớp:
   ```
   VITE_TOKEN_CYBERSOFT=token_cua_lop
   ```
3. Chạy: `npm run dev`, mở http://localhost:3000
4. Chạy test: `npm test`

File `.env` không đưa lên GitHub. Khi deploy lên Vercel, vào **Settings → Environment Variables** thêm biến `VITE_TOKEN_CYBERSOFT`.

## Tài khoản quản trị

Trang `/admin` chỉ mở được với tài khoản có `role = "ADMIN"`. Tạo admin đầu tiên: mở Swagger, gọi `POST /api/users` (điền tokenCybersoft) với `"role": "ADMIN"`. Sau đó đăng nhập vào web và dùng nút **Thêm quản trị viên** để tạo thêm.

## Chức năng

**Khách**

- Trang chủ: tìm theo địa điểm, ngày nhận/trả phòng, số khách; 8 điểm đến; mục "Ở bất cứ đâu".
- Danh sách phòng theo vị trí kèm bản đồ Google; lọc theo số khách, mức giá và tiện nghi.
- Chi tiết phòng: thư viện ảnh bấm vào xem từng tấm, chủ nhà, điểm nổi bật, tiện ích có icon, điểm đánh giá trung bình, bình luận có chấm sao (phải đăng nhập).
- Đặt phòng: ngày đã có người đặt bị khóa trên lịch, nút +/− số khách, tự tính tiền (cộng phí vệ sinh $8), kiểm tra trùng ngày trước khi đặt.
- Nút tim để lưu phòng yêu thích (lưu trong `localStorage`).
- Trang Hỏi đáp (`/hoi-dap`): các câu hỏi thường gặp.
- Đăng ký, đăng nhập; trang cá nhân: đổi ảnh đại diện, sửa hồ sơ, xem phòng đã thuê (hủy được đơn chưa tới ngày nhận phòng), xem phòng yêu thích.

**Quản trị**: quản lý người dùng, vị trí, phòng, đặt phòng — tìm kiếm, phân trang, thêm, sửa, xóa, tải ảnh.

**Kiến thức mở rộng**

- Lazy loading: 4 trang quản trị dùng `React.lazy` + `Suspense`, chỉ tải khi admin mở tới.
- Unit test bằng Vitest cho các hàm trong `src/utils/helpers.js` (lọc phòng, kiểm tra ngày đã đặt, trùng lịch...).
- Custom hook tự viết trong `src/hooks/`: `useHienKhiCuon` (hiệu ứng hiện khi cuộn tới, dùng `IntersectionObserver`), `useSoChay` (số chạy dần bằng `requestAnimationFrame`), `useDanhSachPhanTrang`, `useModalBieuMau`, `useThaoTacAdmin` (phần lặp lại của các trang quản trị).

## Cấu trúc thư mục

```
src/
├─ services/    gọi API: api.js (cấu hình axios) và mỗi nhóm API một file
├─ hooks/       custom hook: hiệu ứng cuộn, số chạy, danh sách phân trang, modal biểu mẫu, thao tác admin
├─ store/       Zustand: useAuthStore (đăng nhập), useSearchStore (ngày, số khách đã tìm), useYeuThichStore
├─ utils/       constants.js (hằng số), helpers.js (hàm nhỏ dùng chung) + helpers.test.js
├─ components/  Header, Footer, SearchBar, RoomCard, NutYeuThich, TruongNguoiDung...
│  ├─ admin/    thành phần dùng chung của các trang quản trị
│  ├─ home/     HeroBanner
│  ├─ room/     ThuVienAnh, ThongTinPhong, BookingCard, BinhLuan
│  └─ user/     ThongTinCaNhan, PhongDaThue, PhongYeuThich
├─ layouts/     UserLayout, AuthLayout, AdminLayout
└─ pages/       các trang; trang quản trị nằm trong pages/admin
```

Mỗi trang tự gọi API bằng `useState` + `useEffect` + `async/await`; phần lặp lại giữa các trang quản trị được tách thành custom hook trong `hooks/`. Quy ước đặt tên: biến và hàm dùng camelCase, component dùng PascalCase, hằng số viết HOA.

## Các trang

| Trang                       | Đường dẫn                                                                                     |
| --------------------------- | --------------------------------------------------------------------------------------------- |
| Trang chủ                   | `/`                                                                                           |
| Danh sách phòng theo vị trí | `/rooms/:maViTri`                                                                             |
| Chi tiết phòng              | `/room-detail/:id`                                                                            |
| Hỏi đáp                     | `/hoi-dap`                                                                                    |
| Trang cá nhân               | `/info-user`                                                                                  |
| Đăng nhập / Đăng ký         | `/dangnhap`, `/dangky`                                                                        |
| Quản trị                    | `/admin/QuanLyNguoiDung`, `/admin/QuanLyViTri`, `/admin/QuanLyPhong`, `/admin/QuanLyDatPhong` |

## Phân công công việc

Hai thành viên làm khối lượng tương đương nhau (mỗi người khoảng 3.000 dòng code), chia theo từng phần chức năng để mỗi người nắm trọn phần của mình.

| Thành viên | Phần phụ trách                            | File chính                                                                                                                      |
| ---------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| KhaiPhan   | Trang chủ                                 | `pages/Home`, `components/home/`, `SearchBar`, `NutKhach`                                                                       |
| KhaiPhan   | Khung giao diện người dùng                | `Header`, `Footer`, `MenuDiDong`, `LoadingTrang`, `layouts/UserLayout`                                                          |
| KhaiPhan   | Chi tiết phòng: ảnh, thông tin, bình luận | `pages/RoomDetail`, `components/room/ThuVienAnh`, `ThongTinPhong`, `BinhLuan`                                                   |
| KhaiPhan   | Hỏi đáp                                   | `pages/HoiDap`, `utils/cauHoiThuongGap.js`                                                                                      |
| KhaiPhan   | Quản trị: trang Quản lý vị trí            | `pages/admin/QuanLyViTri`, `components/admin/TruongViTri`, `services/viTriService.js`                                           |
| KhaiPhan   | Hiệu ứng và responsive                    | `index.css`, `hooks/useHienKhiCuon`, `hooks/useSoChay`                                                                          |
| KhaiPhan   | README và deploy Vercel                   | `README.md`, `vercel.json`                                                                                                      |
| TanLoc     | Đặt phòng, hàm dùng chung và unit test    | `components/room/BookingCard`, `services/datPhongService.js`, `utils/helpers.js`, `utils/helpers.test.js`, `utils/constants.js` |
| TanLoc     | Danh sách phòng, lọc, yêu thích           | `pages/RoomList`, `RoomCard`, `NutYeuThich`, `store/useYeuThichStore`, `store/useSearchStore`                                   |
| TanLoc     | Đăng ký, đăng nhập, phân quyền            | `pages/DangNhap`, `pages/DangKy`, `layouts/AuthLayout`, `store/useAuthStore`, `services/api.js`, `App.jsx`                      |
| TanLoc     | Trang cá nhân                             | `pages/InfoUser`, `components/user/`, `TruongNguoiDung`                                                                         |
| TanLoc     | Quản trị: Người dùng, Phòng, Đặt phòng    | `layouts/AdminLayout`, `pages/admin/` (3 trang còn lại), `components/admin/`, `hooks/useThaoTacAdmin`, `useModalBieuMau`        |
| TanLoc     | Wireframe Figma và bảng Trello            | Figma, Trello                                                                                                                   |
| Cả hai     | Video demo YouTube                        | Mỗi người trình bày phần mình phụ trách                                                                                         |

### Quy ước làm việc nhóm

- Mỗi người làm trên nhánh riêng (ví dụ `feature/trang-chu`, `feature/chi-tiet-phong`), không đẩy thẳng vào `main`.
- Làm xong thì tạo Pull Request, người còn lại xem qua rồi mới gộp vào `main`.
- Viết thông điệp commit bằng tiếng Việt, nói rõ làm gì (ví dụ "Thêm lọc phòng theo mức giá").
- Mỗi người tự commit phần mình phụ trách, để lịch sử GitHub thể hiện đúng ai làm gì.

## Giao diện

- Màu chủ đạo xanh rêu `#1e493b`, nhấn xanh nhạt `#e4f2cd`, nền `#fbfaf6`. Đổi màu: sửa `--mau-chinh` trong `src/index.css` và `MAU_CHINH` trong `src/main.jsx`.
- Font: Fraunces (tiêu đề) và Be Vietnam Pro (nội dung), đều hỗ trợ tiếng Việt.
- Hiệu ứng (viết bằng CSS `@keyframes` và `transition`, JavaScript chỉ dùng khi cần tính toán; hiệu ứng hiện khi cuộn, số chạy và skeleton tự tắt khi máy bật chế độ giảm chuyển động):
  - Header trong suốt trên ảnh, hiện nền và thu nhỏ khi cuộn; thanh tiến độ cuộn dưới header; menu có gạch chân chạy.
  - Thẻ phòng bật lên có độ nảy, điểm đến trượt xen kẽ trái/phải, tiêu đề hiện dần khi cuộn tới (chạy lại khi cuộn lên rồi xuống).
  - Skeleton loading khi tải danh sách phòng và chi tiết phòng; màn hình chờ khi chuyển trang.
  - Nút tim nảy khi yêu thích, nút Tìm phòng và Đặt phòng dạng 3D nảy lên khi bấm, tổng tiền chạy số khi đổi ngày, dấu tick vẽ nét khi đặt phòng thành công, ảnh phóng nhẹ khi rê chuột vào thư viện ảnh.
  - Đường cong sóng ở đáy ảnh đầu trang, ảnh nền phóng to chậm.
- Responsive cho điện thoại (iPhone) và máy tính bảng (iPad).
- Ảnh đầu trang: "A quiet cabin hidden in the forest" của Naz Colak trên [Unsplash](https://unsplash.com/photos/rustic-wooden-cabin-hidden-among-dark-green-trees-2QQxF9lx9S8) (giấy phép Unsplash, dùng miễn phí).
