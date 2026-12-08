import { Table } from "antd";
import DauTrangQuanLy from "../../components/admin/DauTrangQuanLy";
import ModalBieuMau from "../../components/admin/ModalBieuMau";
import NutThaoTac from "../../components/admin/NutThaoTac";
import TruongViTri from "../../components/admin/TruongViTri";
import { useDanhSachPhanTrang } from "../../hooks/useDanhSachPhanTrang";
import { useModalBieuMau } from "../../hooks/useModalBieuMau";
import { luuBanGhi, useThaoTacAdmin } from "../../hooks/useThaoTacAdmin";
import { capNhatViTri, layViTriPhanTrang, themViTri, uploadHinhViTri, xoaViTri } from "../../services/viTriService";
import { doiHinhMacDinh } from "../../utils/helpers";

const COT_VI_TRI = [
  { title: "Mã", dataIndex: "id" },
  {
    title: "Hình ảnh",
    dataIndex: "hinhAnh",
    render: (hinhAnh, viTri) => (
      <img className="admin__hinh" src={hinhAnh} alt={viTri.tenViTri} onError={doiHinhMacDinh} />
    ),
  },
  { title: "Tên vị trí", dataIndex: "tenViTri" },
  { title: "Tỉnh thành", dataIndex: "tinhThanh" },
  { title: "Quốc gia", dataIndex: "quocGia" },
];

export default function QuanLyViTri() {
  const { danhSach, dangTai, taiLai, timKiem, phanTrang } = useDanhSachPhanTrang(layViTriPhanTrang);
  const bieuMau = useModalBieuMau();
  const thucHien = useThaoTacAdmin(taiLai);
  const handleLuu = (giaTri) =>
    luuBanGhi(bieuMau, thucHien, { them: themViTri, capNhat: capNhatViTri, tenDoiTuong: "vị trí" }, giaTri);

  const cotThaoTac = {
    title: "Thao tác",
    key: "thaoTac",
    render: (_, viTri) => (
      <NutThaoTac
        tenDoiTuong="vị trí"
        onSua={() => bieuMau.moSua(viTri)}
        onTaiAnh={(file) => thucHien(() => uploadHinhViTri(viTri.id, file), "Đã cập nhật hình ảnh")}
        onXoa={() => thucHien(() => xoaViTri(viTri.id), "Đã xóa vị trí")}
      />
    ),
  };

  return (
    <>
      <DauTrangQuanLy
        tieuDe="Quản lý thông tin vị trí"
        chuNutThem="Thêm vị trí"
        onThem={bieuMau.moThem}
        goiYTimKiem="Nhập tên vị trí"
        onTimKiem={timKiem}
      />

      <Table
        rowKey="id"
        columns={[...COT_VI_TRI, cotThaoTac]}
        dataSource={danhSach}
        loading={dangTai}
        scroll={{ x: "max-content" }}
        pagination={phanTrang}
      />

      <ModalBieuMau
        tieuDe={bieuMau.banGhiDangSua ? "Cập nhật vị trí" : "Thêm vị trí"}
        bieuMau={bieuMau}
        onLuu={handleLuu}
      >
        <TruongViTri />
      </ModalBieuMau>
    </>
  );
}
