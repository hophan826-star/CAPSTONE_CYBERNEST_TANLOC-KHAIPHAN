import { Link } from "react-router-dom";
import { HomeOutlined } from "@ant-design/icons";
import "./Logo.css";

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="CyberNest - về trang chủ">
      <span className="logo__icon">
        <HomeOutlined />
      </span>
      <span className="logo__chu">CyberNest</span>
    </Link>
  );
}
