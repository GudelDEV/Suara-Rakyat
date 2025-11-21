import { useState } from 'react';
import { Avatar, Button, Input } from 'antd';
import { UserOutlined } from '@ant-design/icons';

const { TextArea } = Input;

export default function DetailAddComment({ onSubmit }) {
  const [value, setValue] = useState('');

  const submit = () => {
    if (!value.trim()) return;
    onSubmit(value);
    setValue('');
  };

  return (
    <div className="flex gap-3 mt-4">
      <Avatar
        icon={<UserOutlined />}
        size={40}
      />

      <div className="flex-1">
        <TextArea
          rows={3}
          placeholder="Tulis komentar..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <Button
          type="primary"
          className="mt-3"
          onClick={submit}
        >
          Kirim Komentar
        </Button>
      </div>
    </div>
  );
}
