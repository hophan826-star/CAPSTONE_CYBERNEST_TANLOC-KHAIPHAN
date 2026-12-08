import { Button, Input } from "antd";
import { PlusOutlined } from "@ant-design/icons";

export default function DauTrangQuanLy({ tieuDe, chuNutThem, onThem, khoaNutThem, goiYTimKiem, onTimKiem }) {
  return (
    <>
      <div className="admin__dau">
        <h1 className="admin__tieu-de">{tieuDe}</h1>
        <Button type="primary" icon={<PlusOutlined />} disabled={khoaNutThem} onClick={onThem}>
          {chuNutThem}
        </Button>
      </div>

      <Input.Search
        className="admin__tim-kiem"
        placeholder={goiYTimKiem}
        allowClear
        enterButton="Tìm"
        onSearch={onTimKiem}
      />
    </>
  );
}
