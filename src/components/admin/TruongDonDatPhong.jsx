import { Col, DatePicker, Form, InputNumber, Row } from "antd";
import { DINH_DANG_NGAY } from "../../utils/constants";

export default function TruongDonDatPhong() {
  return (
    <Row gutter={16}>
      <Col xs={24} sm={12}>
        <Form.Item label="Mã phòng" name="maPhong" rules={[{ required: true, message: "Vui lòng nhập mã phòng" }]}>
          <InputNumber className="w-full" min={1} precision={0} />
        </Form.Item>
      </Col>
      <Col xs={24} sm={12}>
        <Form.Item
          label="Mã người dùng"
          name="maNguoiDung"
          rules={[{ required: true, message: "Vui lòng nhập mã người dùng" }]}
        >
          <InputNumber className="w-full" min={1} precision={0} />
        </Form.Item>
      </Col>
      <Col xs={24} sm={12}>
        <Form.Item label="Ngày đến" name="ngayDen" rules={[{ required: true, message: "Vui lòng chọn ngày đến" }]}>
          <DatePicker className="w-full" format={DINH_DANG_NGAY} />
        </Form.Item>
      </Col>
      <Col xs={24} sm={12}>
        <Form.Item label="Ngày đi" name="ngayDi" rules={[{ required: true, message: "Vui lòng chọn ngày đi" }]}>
          <DatePicker className="w-full" format={DINH_DANG_NGAY} />
        </Form.Item>
      </Col>
      <Col xs={24} sm={12}>
        <Form.Item label="Số khách" name="soLuongKhach" rules={[{ required: true, message: "Vui lòng nhập số khách" }]}>
          <InputNumber className="w-full" min={1} precision={0} />
        </Form.Item>
      </Col>
    </Row>
  );
}
