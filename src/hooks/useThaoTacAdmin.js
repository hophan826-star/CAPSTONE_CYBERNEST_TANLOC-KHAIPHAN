import { App } from "antd";
import { layThongBaoLoi } from "../utils/helpers";

// gọi API → báo kết quả → tải lại bảng; trả true nếu thành công
export function useThaoTacAdmin(taiLai) {
  const { message } = App.useApp();

  return async (goiApi, thongBaoThanhCong) => {
    try {
      await goiApi();
      message.success(thongBaoThanhCong);
      taiLai();
      return true;
    } catch (error) {
      message.error(layThongBaoLoi(error));
      return false;
    }
  };
}

// đang sửa bản ghi nào thì gọi cập nhật, không thì thêm mới
export async function luuBanGhi(bieuMau, thucHien, { them, capNhat, tenDoiTuong }, giaTri) {
  const banGhi = bieuMau.banGhiDangSua;
  const thanhCong = banGhi
    ? await thucHien(() => capNhat(banGhi.id, { ...giaTri, id: banGhi.id }), `Đã cập nhật ${tenDoiTuong}`)
    : await thucHien(() => them({ ...giaTri, id: 0 }), `Đã thêm ${tenDoiTuong}`);
  if (thanhCong) {
    bieuMau.dong();
  }
}
