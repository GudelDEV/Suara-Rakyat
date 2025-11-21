import { Avatar, Typography } from 'antd';
import { UserOutlined } from '@ant-design/icons';

const { Text } = Typography;

export default function CustomComment({ author, avatar, content, datetime }) {
  return (
    <div className="flex gap-3 mb-5">
      <Avatar
        icon={<UserOutlined />}
        src={avatar}
        size={40}
      />

      <div className="flex flex-col">
        <Text strong>{author}</Text>
        <Text className="text-gray-600">{content}</Text>
        <Text
          type="secondary"
          className="text-xs mt-1"
        >
          {datetime}
        </Text>
      </div>
    </div>
  );
}
