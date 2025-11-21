import { Card, List } from 'antd';
import CustomComment from './CustomComment';

export default function DetailComments({ comments }) {
  return (
    <Card
      title="Komentar Warga"
      className="shadow-sm rounded-xl mt-8"
    >
      <List
        dataSource={comments}
        renderItem={(komen) => (
          <CustomComment
            author={komen.userName}
            content={komen.text}
            datetime={komen.tanggal}
          />
        )}
      />
    </Card>
  );
}
