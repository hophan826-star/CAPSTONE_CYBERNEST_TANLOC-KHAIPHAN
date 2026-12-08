import { Form, Input } from "antd";

const TRUONG_BAT_BUOC = [
  { name: "tenViTri", label: "Tên vị trí" },
  { name: "tinhThanh", label: "Tỉnh thành" },
  { name: "quocGia", label: "Quốc gia" },
];

export default function TruongViTri() {
  return (
    <>
      {TRUONG_BAT_BUOC.map((truong) => (
        <Form.Item
          key={truong.name}
          label={truong.label}
          name={truong.name}
          rules={[{ required: true, whitespace: true, message: `Vui lòng nhập ${truong.label.toLowerCase()}` }]}
        >
          <Input />
        </Form.Item>
      ))}
      <Form.Item label="Link hình ảnh (có thể tải ảnh lên sau bằng nút Ảnh)" name="hinhAnh">
        <Input />
      </Form.Item>
    </>
  );
}
