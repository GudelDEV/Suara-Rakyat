import { Card, List, Avatar, Divider, Row, Col, Image, Button, Typography } from 'antd';
import { UserOutlined, FileTextOutlined } from '@ant-design/icons';

export default function DetailResponseCard({ responses }) {
  return (
    <Card
      title="Tanggapan Admin"
      className="shadow-sm rounded-xl flex flex-col h-full"
      bodyStyle={{ display: 'flex', flexDirection: 'column', height: '100%' }}
    >
      <div className="flex-1">
        <List
          itemLayout="vertical"
          dataSource={responses}
          renderItem={(item, index) => (
            <List.Item key={index}>
              <List.Item.Meta
                avatar={<Avatar icon={<UserOutlined />} />}
                title={<strong>{item.adminName}</strong>}
                description={item.tanggal}
              />

              <div
                className="mt-1"
                dangerouslySetInnerHTML={{ __html: item.text }}
              />

              {item.images?.length > 0 && (
                <>
                  <Divider />
                  <Image.PreviewGroup>
                    <Row gutter={[8, 8]}>
                      {item.images.map((img, i) => (
                        <Col
                          span={8}
                          key={i}
                        >
                          <Image
                            src={img}
                            className="rounded-md"
                          />
                        </Col>
                      ))}
                    </Row>
                  </Image.PreviewGroup>
                </>
              )}

              {item.file && (
                <>
                  <Divider />
                  <Button
                    type="default"
                    icon={<FileTextOutlined />}
                    className="w-full justify-start"
                  >
                    {item.file}
                  </Button>
                </>
              )}
            </List.Item>
          )}
        />
      </div>
    </Card>
  );
}
