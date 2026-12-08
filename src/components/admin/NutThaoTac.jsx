import { Button, Popconfirm, Space, Upload } from "antd";
import { DeleteOutlined, EditOutlined, EyeOutlined, PictureOutlined } from "@ant-design/icons";

export default function NutThaoTac({ tenDoiTuong, onXem, onSua, onTaiAnh, onXoa }) {
  return (
    <Space>
      {onXem && (
        <Button size="small" icon={<EyeOutlined />} onClick={onXem}>
          Xem
        </Button>
      )}
      <Button size="small" icon={<EditOutlined />} onClick={onSua}>
        Sửa
      </Button>
      {onTaiAnh && (
        // beforeUpload trả về false để antd không tự gửi file, mình tự gọi API upload
        <Upload
          accept="image/*"
          showUploadList={false}
          beforeUpload={(file) => {
            onTaiAnh(file);
            return false;
          }}
        >
          <Button size="small" icon={<PictureOutlined />}>
            Ảnh
          </Button>
        </Upload>
      )}
      <Popconfirm title={`Xóa ${tenDoiTuong} này?`} okText="Xóa" cancelText="Hủy" onConfirm={onXoa}>
        <Button size="small" danger icon={<DeleteOutlined />}>
          Xóa
        </Button>
      </Popconfirm>
    </Space>
  );
}
