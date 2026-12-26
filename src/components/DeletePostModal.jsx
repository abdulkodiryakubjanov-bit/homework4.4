import React from 'react';
import { Button, Modal } from 'antd';

function DeletePostModal({ post, onCancel, onConfirm }) {
  return (
    <Modal
      open={Boolean(post)}
      title="Удалить пост?"
      onCancel={onCancel}
      footer={[
        <Button key="cancel" onClick={onCancel}>
          Отмена
        </Button>,
        <Button key="delete" type="primary" danger onClick={onConfirm}>
          Удалить
        </Button>,
      ]}
      centered
      destroyOnHidden
    >
      <p className="modal-copy">
        Пост «{post?.title}» будет удалён без возможности восстановления.
      </p>
    </Modal>
  );
}

export default DeletePostModal;
