import { Checkbox, Col, Form, Input, InputNumber, Row, Select } from "antd";
import { DANH_SACH_TIEN_NGHI } from "../../utils/constants";

const TRUONG_SO_LUONG = [
  { name: "khach", label: "Số khách" },
  { name: "phongNgu", label: "Phòng ngủ" },
  { name: "giuong", label: "Giường" },
  { name: "phongTam", label: "Phòng tắm" },
];

function TruongTienNghi() {
  return (
    <>
      <p className="admin__nhan">Tiện nghi</p>
      <Row>
        {DANH_SACH_TIEN_NGHI.map((tienNghi) => (
          <Col key={tienNghi.key} xs={12} sm={8}>
            <Form.Item name={tienNghi.key} valuePropName="checked" className="admin__tien-nghi">
              <Checkbox>{tienNghi.ten}</Checkbox>
            </Form.Item>
          </Col>
        ))}
      </Row>
    </>
  );
}

export default function TruongPhong({ luaChonViTri }) {
  return (
    <>
      <Form.Item
        label="Tên phòng"
        name="tenPhong"
        rules={[{ required: true, whitespace: true, message: "Vui lòng nhập tên phòng" }]}
      >
        <Input />
      </Form.Item>

      <Row gutter={16}>
        <Col xs={24} sm={12}>
          <Form.Item label="Vị trí" name="maViTri" rules={[{ required: true, message: "Vui lòng chọn vị trí" }]}>
            <Select showSearch optionFilterProp="label" placeholder="Chọn vị trí" options={luaChonViTri} />
          </Form.Item>
        </Col>
        <Col xs={24} sm={12}>
          <Form.Item label="Giá mỗi đêm ($)" name="giaTien" rules={[{ required: true, message: "Vui lòng nhập giá" }]}>
            <InputNumber className="w-full" min={1} />
          </Form.Item>
        </Col>

        {TRUONG_SO_LUONG.map((truong) => (
          <Col key={truong.name} xs={12} sm={6}>
            <Form.Item
              label={truong.label}
              name={truong.name}
              rules={[{ required: true, message: "Vui lòng nhập số" }]}
            >
              <InputNumber className="w-full" min={0} />
            </Form.Item>
          </Col>
        ))}
      </Row>

      <Form.Item label="Mô tả" name="moTa">
        <Input.TextArea rows={3} />
      </Form.Item>

      <Form.Item label="Link hình ảnh (có thể tải ảnh lên sau bằng nút Ảnh)" name="hinhAnh">
        <Input />
      </Form.Item>

      <TruongTienNghi />
    </>
  );
}
