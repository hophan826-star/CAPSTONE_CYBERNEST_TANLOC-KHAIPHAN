import { Button, Collapse } from "antd";
import { MailOutlined } from "@ant-design/icons";
import { LIEN_HE } from "../utils/constants";
import { DANH_SACH_CAU_HOI } from "../utils/cauHoiThuongGap";
import "./HoiDap.css";

const MUC_CAU_HOI = DANH_SACH_CAU_HOI.map((cauHoi) => ({
  key: cauHoi.key,
  label: cauHoi.cauHoi,
  children: <p className="hoi-dap__tra-loi">{cauHoi.traLoi}</p>,
}));

export default function HoiDap() {
  return (
    <div className="container hoi-dap">
      <h1 className="hoi-dap__tieu-de">Câu hỏi thường gặp</h1>
      <p className="hoi-dap__phu">Những điều khách thường hỏi khi đặt phòng trên CyberNest.</p>
      <Collapse accordion size="large" expandIconPosition="end" items={MUC_CAU_HOI} />

      <section className="hoi-dap__lien-he">
        <h2 className="hoi-dap__lien-he-tieu-de">Chưa tìm thấy câu trả lời?</h2>
        <p className="hoi-dap__phu">Hãy liên hệ, chúng tôi sẽ phản hồi sớm nhất có thể.</p>
        <div className="hoi-dap__nut-lien-he">
          <Button
            type="primary"
            size="large"
            icon={<MailOutlined />}
            href={`https://mail.google.com/mail/?view=cm&to=${LIEN_HE.email}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {LIEN_HE.email}
          </Button>
        </div>
      </section>
    </div>
  );
}
