import { Descriptions } from "antd";
import { layTienNghi } from "../../utils/helpers";

export default function ChiTietPhong({ phong, tenViTri }) {
  const tienNghi = layTienNghi(phong).map((item) => item.ten);

  return (
    <Descriptions column={1} size="small" bordered>
      <Descriptions.Item label="Mã phòng">{phong.id}</Descriptions.Item>
      <Descriptions.Item label="Vị trí">{tenViTri}</Descriptions.Item>
      <Descriptions.Item label="Giá / đêm">${phong.giaTien}</Descriptions.Item>
      <Descriptions.Item label="Số khách">{phong.khach}</Descriptions.Item>
      <Descriptions.Item label="Phòng ngủ">{phong.phongNgu}</Descriptions.Item>
      <Descriptions.Item label="Giường">{phong.giuong}</Descriptions.Item>
      <Descriptions.Item label="Phòng tắm">{phong.phongTam}</Descriptions.Item>
      <Descriptions.Item label="Tiện nghi">{tienNghi.join(", ")}</Descriptions.Item>
      <Descriptions.Item label="Mô tả">{phong.moTa}</Descriptions.Item>
    </Descriptions>
  );
}
