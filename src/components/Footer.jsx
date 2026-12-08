import { Link } from "react-router-dom";
import { FacebookFilled, GlobalOutlined, InstagramOutlined, TwitterOutlined } from "@ant-design/icons";
import "./Footer.css";

const NHOM_LIEN_KET = [
  {
    tieuDe: "Giới thiệu",
    danhSach: ["Cách CyberNest hoạt động", "Trang tin tức", "Nhà đầu tư", "Cơ hội nghề nghiệp"],
  },
  {
    tieuDe: "Cộng đồng",
    danhSach: ["Sự đa dạng và cảm giác thân thuộc", "Tiện nghi cho người khuyết tật", "Lượt giới thiệu của khách"],
  },
  {
    tieuDe: "Đón tiếp khách",
    danhSach: ["Cho thuê nhà", "Tổ chức trải nghiệm", "Đón tiếp khách có trách nhiệm", "Trung tâm tài nguyên"],
  },
  {
    tieuDe: "Hỗ trợ",
    danhSach: ["Trung tâm trợ giúp", "Các tùy chọn hủy", "Hỗ trợ khu dân cư", "Tin cậy và an toàn"],
  },
];

// Các mục đã có trang riêng thì dẫn tới trang đó, còn lại chỉ hiển thị chữ
const DUONG_DAN_LIEN_KET = {
  "Trung tâm trợ giúp": "/hoi-dap",
};

const NAM_HIEN_TAI = new Date().getFullYear();

export default function Footer() {
  return (
    <footer id="lien-he" className="footer">
      <div className="container">
        <div className="footer__grid">
          {NHOM_LIEN_KET.map((nhom) => (
            <div key={nhom.tieuDe}>
              <h4 className="footer__title">{nhom.tieuDe}</h4>
              <ul className="footer__list">
                {nhom.danhSach.map((muc) => (
                  <li key={muc}>{DUONG_DAN_LIEN_KET[muc] ? <Link to={DUONG_DAN_LIEN_KET[muc]}>{muc}</Link> : muc}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <p>© {NAM_HIEN_TAI} CyberNest · TanLoc & KhaiPhan · Quyền riêng tư · Điều khoản</p>
          <div className="footer__social">
            <span>
              <GlobalOutlined /> Tiếng Việt (VN)
            </span>
            <FacebookFilled />
            <TwitterOutlined />
            <InstagramOutlined />
          </div>
        </div>
      </div>
    </footer>
  );
}
