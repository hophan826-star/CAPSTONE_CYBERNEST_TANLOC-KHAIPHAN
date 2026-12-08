import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App as AntdApp, ConfigProvider } from "antd";
import viVN from "antd/locale/vi_VN";
import dayjs from "dayjs";
import "dayjs/locale/vi";
import "antd/dist/reset.css";
import "./index.css";
import App from "./App";

dayjs.locale("vi");

// Màu chủ đạo phải trùng với --mau-chinh trong index.css
const MAU_CHINH = "#1e493b";

const THEME = {
  token: {
    colorPrimary: MAU_CHINH,
    colorLink: MAU_CHINH,
    colorText: "#203730",
    colorBgLayout: "#f1f4ec",
    controlItemBgHover: "#eef4e6",
    fontFamily: "'Be Vietnam Pro', sans-serif",
    borderRadius: 10,
  },
  components: {
    Dropdown: { controlItemBgHover: MAU_CHINH },
  },
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ConfigProvider locale={viVN} theme={THEME}>
      <AntdApp>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </AntdApp>
    </ConfigProvider>
  </React.StrictMode>,
);
