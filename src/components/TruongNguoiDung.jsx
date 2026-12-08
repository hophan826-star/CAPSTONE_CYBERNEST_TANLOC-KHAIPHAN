import { Col, DatePicker, Form, Input, Radio, Row } from "antd";
import { DINH_DANG_NGAY } from "../utils/constants";
import { docNgay } from "../utils/helpers";

const LUA_CHON_GIOI_TINH = [
  { label: "Nam", value: true },
  { label: "Nữ", value: false },
];

const TRUONG_NHAP_CHU = [
  {
    name: "name",
    label: "Họ tên",
    rules: [{ required: true, whitespace: true, message: "Vui lòng nhập họ tên" }],
  },
  {
    name: "email",
    label: "Email",
    rules: [
      { required: true, message: "Vui lòng nhập email" },
      { type: "email", message: "Email không hợp lệ" },
    ],
  },
  {
    name: "phone",
    label: "Số điện thoại",
    rules: [
      { required: true, message: "Vui lòng nhập số điện thoại" },
      { pattern: /^0\d{9}$/, message: "Số điện thoại gồm 10 số, bắt đầu bằng 0" },
    ],
  },
];

export default function TruongNguoiDung() {
  return (
    <Row gutter={16}>
      {TRUONG_NHAP_CHU.map((truong) => (
        <Col key={truong.name} xs={24} sm={12}>
          <Form.Item label={truong.label} name={truong.name} rules={truong.rules}>
            <Input />
          </Form.Item>
        </Col>
      ))}

      <Col xs={24} sm={12}>
        {/* Form giữ ngày sinh dạng chuỗi "DD/MM/YYYY" giống API, chỉ đổi sang dayjs khi đưa vào lịch */}
        <Form.Item
          label="Ngày sinh"
          name="birthday"
          rules={[{ required: true, message: "Vui lòng chọn ngày sinh" }]}
          getValueProps={(chuoiNgay) => ({ value: docNgay(chuoiNgay) })}
          normalize={(ngay) => (ngay ? ngay.format(DINH_DANG_NGAY) : "")}
        >
          <DatePicker className="w-full" format={DINH_DANG_NGAY} placeholder="dd/mm/yyyy" />
        </Form.Item>
      </Col>

      <Col span={24}>
        <Form.Item label="Giới tính" name="gender">
          <Radio.Group options={LUA_CHON_GIOI_TINH} />
        </Form.Item>
      </Col>
    </Row>
  );
}
