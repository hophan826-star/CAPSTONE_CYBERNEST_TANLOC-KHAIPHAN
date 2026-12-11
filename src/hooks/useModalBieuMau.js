import { useState } from "react";
import { Form } from "antd";

// banGhiDangSua = null nghĩa là đang thêm mới
export function useModalBieuMau() {
  const [form] = Form.useForm();
  const [dangMo, setDangMo] = useState(false);
  const [banGhiDangSua, setBanGhiDangSua] = useState(null);

  const moThem = () => {
    setBanGhiDangSua(null);
    form.resetFields();
    setDangMo(true);
  };

  // giaTriForm dùng khi dữ liệu form khác bản gốc (vd ngày phải đổi sang dayjs)
  const moSua = (banGhi, giaTriForm = banGhi) => {
    setBanGhiDangSua(banGhi);
    form.setFieldsValue(giaTriForm);
    setDangMo(true);
  };

  const dong = () => setDangMo(false);

  return { form, dangMo, banGhiDangSua, moThem, moSua, dong };
}
