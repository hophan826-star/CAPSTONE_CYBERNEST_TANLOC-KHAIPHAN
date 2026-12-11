import { useState } from "react";
import { Button, Modal } from "antd";
import { LeftOutlined, PictureOutlined, RightOutlined } from "@ant-design/icons";
import "./ThuVienAnh.css";

// ảnh phòng API là 1 ảnh ghép 5 tấm (1 lớn bên trái, 4 nhỏ bên phải)
// mỗi ô phóng ảnh (kichThuoc) rồi dời (viTri) để chỉ lộ đúng 1 tấm
const O_ANH_GHEP = [
  { kichThuoc: "204% auto", viTri: "0% 50%" },
  { kichThuoc: "435% auto", viTri: "67% 0%" },
  { kichThuoc: "435% auto", viTri: "100% 0%" },
  { kichThuoc: "435% auto", viTri: "67% 100%" },
  { kichThuoc: "435% auto", viTri: "100% 100%" },
];

// phòng do người khác thêm chỉ có 1 ảnh thường
const O_ANH_DON = [{ kichThuoc: "cover", viTri: "center" }];

const taoKieuO = (hinhAnh, o) => ({
  backgroundImage: `url("${hinhAnh}")`,
  backgroundSize: o.kichThuoc,
  backgroundPosition: o.viTri,
});

function KhongCoAnh() {
  return (
    <div className="thu-vien thu-vien--trong">
      <PictureOutlined />
      <span>Phòng này chưa có hình ảnh</span>
    </div>
  );
}

// oDangXem = thứ tự ô đang phóng, null = đang đóng
function CuaSoXemAnh({ hinhAnh, tenPhong, danhSachO, oDangXem, onDoiO }) {
  return (
    <Modal open={oDangXem !== null} title={tenPhong} footer={null} width={960} centered onCancel={() => onDoiO(null)}>
      {oDangXem !== null && (
        <>
          <div className="thu-vien__anh-lon" style={taoKieuO(hinhAnh, danhSachO[oDangXem])} />

          <div className="thu-vien__dieu-khien">
            <Button
              shape="circle"
              icon={<LeftOutlined />}
              aria-label="Ảnh trước"
              disabled={oDangXem === 0}
              onClick={() => onDoiO(oDangXem - 1)}
            />
            <span>
              {oDangXem + 1} / {danhSachO.length}
            </span>
            <Button
              shape="circle"
              icon={<RightOutlined />}
              aria-label="Ảnh sau"
              disabled={oDangXem === danhSachO.length - 1}
              onClick={() => onDoiO(oDangXem + 1)}
            />
          </div>
        </>
      )}
    </Modal>
  );
}

export default function ThuVienAnh({ hinhAnh, tenPhong }) {
  const [laAnhGhep, setLaAnhGhep] = useState(false);
  const [anhLoi, setAnhLoi] = useState(false);
  const [oDangXem, setODangXem] = useState(null);

  const danhSachO = laAnhGhep ? O_ANH_GHEP : O_ANH_DON;

  // ảnh ghép rất dài (rộng/cao > 2.5), ảnh thường thì không
  const kiemTraAnh = (event) => {
    const anh = event.target;
    setLaAnhGhep(anh.naturalWidth / anh.naturalHeight > 2.5);
  };

  // không có ảnh hoặc link ảnh hỏng (vd "room.jpg")
  if (!hinhAnh || anhLoi) {
    return <KhongCoAnh />;
  }

  return (
    <>
      {/* img ẩn chỉ để đo kích thước và bắt lỗi tải ảnh */}
      <img src={hinhAnh} alt="" hidden onLoad={kiemTraAnh} onError={() => setAnhLoi(true)} />

      <div className={laAnhGhep ? "thu-vien thu-vien--ghep" : "thu-vien"}>
        {danhSachO.map((o, soThuTu) => (
          <button
            key={soThuTu}
            type="button"
            className="thu-vien__o"
            style={taoKieuO(hinhAnh, o)}
            aria-label={`Xem ảnh ${soThuTu + 1} của ${tenPhong}`}
            onClick={() => setODangXem(soThuTu)}
          />
        ))}
      </div>

      <CuaSoXemAnh
        hinhAnh={hinhAnh}
        tenPhong={tenPhong}
        danhSachO={danhSachO}
        oDangXem={oDangXem}
        onDoiO={setODangXem}
      />
    </>
  );
}
