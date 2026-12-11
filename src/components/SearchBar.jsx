import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { App, DatePicker, InputNumber, Select } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { useDanhSachViTri } from "../hooks/useDanhSachViTri";
import { useSearchStore } from "../store/useSearchStore";
import { DINH_DANG_NGAY, HINH_DIEM_DEN } from "../utils/constants";
import { boDau, doiHinhMacDinh, gomViTriTheoTinh, laViTriHopLe } from "../utils/helpers";
import "./SearchBar.css";

const khoaNgayDaQua = (ngay) => ngay.isBefore(dayjs(), "day");

const locViTri = (tuKhoa, luaChon) => boDau(luaChon.label).includes(boDau(tuKhoa.trim()));

function ChuNoiBat({ chu, tuKhoa }) {
  const tuKhoaGon = tuKhoa.trim();
  // tìm trên chuỗi đã bỏ dấu rồi cắt theo vị trí đó trên chuỗi gốc (boDau không đổi độ dài)
  const batDau = tuKhoaGon ? boDau(chu).indexOf(boDau(tuKhoaGon)) : -1;
  if (batDau < 0) {
    return chu;
  }
  const ketThuc = batDau + tuKhoaGon.length;
  return (
    <>
      {chu.slice(0, batDau)}
      <mark>{chu.slice(batDau, ketThuc)}</mark>
      {chu.slice(ketThuc)}
    </>
  );
}

function DongViTri({ viTri, tuKhoa }) {
  return (
    <div className="dong-vi-tri">
      <img
        className="dong-vi-tri__anh"
        src={HINH_DIEM_DEN[viTri.id] || viTri.hinhAnh}
        alt=""
        loading="lazy"
        onError={doiHinhMacDinh}
      />
      <p className="dong-vi-tri__ten">
        <ChuNoiBat chu={viTri.tinhThanh} tuKhoa={tuKhoa} />
      </p>
    </div>
  );
}

function OTimKiem({ id, nhan, bienThe, children }) {
  return (
    <div className={`search-bar__o search-bar__o--${bienThe}`}>
      <label htmlFor={id}>{nhan}</label>
      {children}
    </div>
  );
}

// ô chỉ hiện tên tỉnh; mỗi tỉnh đại diện bằng vị trí đầu tiên của nó trên API
function OChonDiaDiem({ maViTri, onChange }) {
  const danhSachViTri = useDanhSachViTri().filter(laViTriHopLe);
  const luaChonTinh = gomViTriTheoTinh(danhSachViTri).map((viTri) => ({
    value: viTri.tinhThanh,
    label: viTri.tinhThanh,
    viTri,
  }));
  const tinhDangChon = danhSachViTri.find((viTri) => viTri.id === maViTri)?.tinhThanh;
  const [tuKhoa, setTuKhoa] = useState("");

  return (
    <OTimKiem id="timDiaDiem" nhan="Địa điểm" bienThe="dia-diem">
      <Select
        id="timDiaDiem"
        showSearch
        virtual={false}
        variant="borderless"
        placeholder="Bạn muốn đi đâu?"
        notFoundContent="Không tìm thấy địa điểm. Thử gõ tên khác."
        classNames={{ popup: { root: "search-bar__danh-sach" } }}
        options={luaChonTinh}
        optionRender={(luaChon) => <DongViTri viTri={luaChon.data.viTri} tuKhoa={tuKhoa} />}
        filterOption={locViTri}
        onSearch={setTuKhoa}
        onOpenChange={(dangMo) => !dangMo && setTuKhoa("")}
        value={tinhDangChon}
        onChange={(tinh) => onChange(luaChonTinh.find((luaChon) => luaChon.value === tinh).viTri.id)}
      />
    </OTimKiem>
  );
}

export default function SearchBar({ maViTriBanDau }) {
  const navigate = useNavigate();
  const { message } = App.useApp();
  const timKiemDaLuu = useSearchStore();
  const [maViTri, setMaViTri] = useState(maViTriBanDau);
  const [khoangNgay, setKhoangNgay] = useState(timKiemDaLuu.khoangNgay);
  const [soKhach, setSoKhach] = useState(timKiemDaLuu.soKhach);

  const handleTimKiem = () => {
    if (!maViTri) {
      message.warning("Vui lòng chọn địa điểm bạn muốn đến");
      return;
    }
    timKiemDaLuu.luuTimKiem(khoangNgay, soKhach);
    navigate(`/rooms/${maViTri}`);
  };

  return (
    <div className="search-bar">
      <OChonDiaDiem maViTri={maViTri} onChange={setMaViTri} />
      <OTimKiem id="timNgay" nhan="Nhận phòng – Trả phòng" bienThe="ngay">
        <DatePicker.RangePicker
          id="timNgay"
          variant="borderless"
          format={DINH_DANG_NGAY}
          placeholder={["Ngày đến", "Ngày đi"]}
          disabledDate={khoaNgayDaQua}
          value={khoangNgay}
          onChange={setKhoangNgay}
        />
      </OTimKiem>
      <OTimKiem id="timKhach" nhan="Khách" bienThe="khach">
        <InputNumber
          id="timKhach"
          variant="borderless"
          min={1}
          max={16}
          value={soKhach}
          onChange={(so) => setSoKhach(so || 1)}
        />
      </OTimKiem>
      <button type="button" className="nut-3d search-bar__nut" onClick={handleTimKiem}>
        Tìm phòng <ArrowRightOutlined />
      </button>
    </div>
  );
}
