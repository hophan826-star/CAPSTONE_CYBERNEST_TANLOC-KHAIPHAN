import { Form, Modal } from "antd";

export default function ModalBieuMau({ tieuDe, bieuMau, width, initialValues, onLuu, children }) {
  return (
    <Modal
      title={tieuDe}
      open={bieuMau.dangMo}
      okText="Lưu"
      cancelText="Hủy"
      width={width}
      forceRender
      onOk={() => bieuMau.form.submit()}
      onCancel={bieuMau.dong}
    >
      <Form form={bieuMau.form} layout="vertical" initialValues={initialValues} onFinish={onLuu}>
        {children}
      </Form>
    </Modal>
  );
}
