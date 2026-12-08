import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { FloatButton } from "antd";
import { ArrowUpOutlined } from "@ant-design/icons";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function UserLayout() {
  const { pathname, hash, key } = useLocation();

  // Đường dẫn có #ten-muc thì cuộn tới phần đó, không có thì lên đầu trang
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key]);

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <FloatButton.BackTop type="primary" tooltip="Lên đầu trang" icon={<ArrowUpOutlined />} className="nut-len-dau" />
    </>
  );
}
