import { App, Table } from "antd";
import ChiTietPhong from "../../components/admin/ChiTietPhong";
import DauTrangQuanLy from "../../components/admin/DauTrangQuanLy";
import ModalBieuMau from "../../components/admin/ModalBieuMau";
import NutThaoTac from "../../components/admin/NutThaoTac";
import TruongPhong from "../../components/admin/TruongPhong";
import { useDanhSachPhanTrang } from "../../hooks/useDanhSachPhanTrang";
import { useDanhSachViTri } from "../../hooks/useDanhSachViTri";
import { useModalBieuMau } from "../../hooks/useModalBieuMau";
import { luuBanGhi, useThaoTacAdmin } from "../../hooks/useThaoTacAdmin";
import { capNhatPhong, layPhongPhanTrang, themPhong, uploadHinhPhong, xoaPhong } from "../../services/phongService";
import { doiHinhMacDinh } from "../../utils/helpers";

const PHONG_MOI = { giaTien: 1, khach: 1, phongNgu: 1, giuong: 1, phongTam: 1 };

// Bảng phòng chỉ có mã vị trí, nên tải danh sách vị trí để hiện tên và làm ô chọn trong form
function useTenVaLuaChonViTri() {
  const danhSachViTri = useDanhSachViTri();

  const timTenViTri = (maViTri) => {
    const viTri = danhSachViTri.find((item) => item.id === maViTri);
    return viTri ? viTri.tenViTri : `Mã ${maViTri}`;
  };

  const luaChonViTri = danhSachViTri.map((viTri) => ({
    value: viTri.id,
    label: `${viTri.tenViTri}, ${viTri.tinhThanh}`,
  }));

  return { luaChonViTri, timTenViTri };
}

const taoCotPhong = (timTenViTri) => [
  { title: "Mã", dataIndex: "id" },
  {
    title: "Hình ảnh",
    dataIndex: "hinhAnh",
    render: (hinhAnh, phong) => (
      <img className="admin__hinh" src={hinhAnh} alt={phong.tenPhong} onError={doiHinhMacDinh} />
    ),
  },
  { title: "Tên phòng", dataIndex: "tenPhong" },
  { title: "Vị trí", dataIndex: "maViTri", render: (maViTri) => timTenViTri(maViTri) },
  { title: "Khách tối đa", dataIndex: "khach" },
  { title: "Giá / đêm", dataIndex: "giaTien", render: (giaTien) => `$${giaTien}` },
];

export default function QuanLyPhong() {
  const { modal } = App.useApp();
  const { danhSach, dangTai, taiLai, timKiem, phanTrang } = useDanhSachPhanTrang(layPhongPhanTrang);
  const bieuMau = useModalBieuMau();
  const thucHien = useThaoTacAdmin(taiLai);
  const { luaChonViTri, timTenViTri } = useTenVaLuaChonViTri();
  const handleLuu = (giaTri) =>
    luuBanGhi(bieuMau, thucHien, { them: themPhong, capNhat: capNhatPhong, tenDoiTuong: "phòng" }, giaTri);

  const xemChiTiet = (phong) =>
    modal.info({
      title: phong.tenPhong,
      width: 640,
      content: <ChiTietPhong phong={phong} tenViTri={timTenViTri(phong.maViTri)} />,
    });

  const cotThaoTac = {
    title: "Thao tác",
    key: "thaoTac",
    render: (_, phong) => (
      <NutThaoTac
        tenDoiTuong="phòng"
        onXem={() => xemChiTiet(phong)}
        onSua={() => bieuMau.moSua(phong)}
        onTaiAnh={(file) => thucHien(() => uploadHinhPhong(phong.id, file), "Đã cập nhật hình ảnh")}
        onXoa={() => thucHien(() => xoaPhong(phong.id), "Đã xóa phòng")}
      />
    ),
  };

  return (
    <>
      <DauTrangQuanLy
        tieuDe="Quản lý thông tin phòng"
        chuNutThem="Thêm phòng"
        onThem={bieuMau.moThem}
        goiYTimKiem="Nhập tên phòng"
        onTimKiem={timKiem}
      />

      <Table
        rowKey="id"
        columns={[...taoCotPhong(timTenViTri), cotThaoTac]}
        dataSource={danhSach}
        loading={dangTai}
        scroll={{ x: "max-content" }}
        pagination={phanTrang}
      />

      <ModalBieuMau
        tieuDe={bieuMau.banGhiDangSua ? "Cập nhật phòng" : "Thêm phòng"}
        bieuMau={bieuMau}
        width={720}
        initialValues={PHONG_MOI}
        onLuu={handleLuu}
      >
        <TruongPhong luaChonViTri={luaChonViTri} />
      </ModalBieuMau>
    </>
  );
}
