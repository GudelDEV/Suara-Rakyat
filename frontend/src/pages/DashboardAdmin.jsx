import { Card, Row, Col } from 'antd';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ChatBubbleLeftRightIcon, CheckCircleIcon, ClockIcon } from '@heroicons/react/24/outline';

// Dummy data untuk chart
const chartData = [
  { name: 'Jan', masuk: 12, tanggapan: 5, pending: 7 },
  { name: 'Feb', masuk: 18, tanggapan: 10, pending: 8 },
  { name: 'Mar', masuk: 20, tanggapan: 15, pending: 5 },
  { name: 'Apr', masuk: 15, tanggapan: 8, pending: 7 },
];

// Dummy data card
const cardData = [
  {
    title: 'Laporan Masuk',
    value: 34,
    icon: <ChatBubbleLeftRightIcon className="w-6 h-6 text-white" />,
    color: 'bg-teal-600',
  },
  {
    title: 'Laporan Ditanggapi',
    value: 18,
    icon: <CheckCircleIcon className="w-6 h-6 text-white" />,
    color: 'bg-green-500',
  },
  {
    title: 'Laporan Pending',
    value: 12,
    icon: <ClockIcon className="w-6 h-6 text-white" />,
    color: 'bg-orange-500',
  },
];

export default function ContentsDashboard() {
  return (
    <div className="space-y-6">
      {/* Cards Ringkasan */}
      <Row gutter={[16, 16]}>
        {cardData.map((card, index) => (
          <Col
            key={index}
            xs={24}
            sm={12}
            md={8}
          >
            <Card className="flex items-center p-4 rounded-xl shadow-md hover:shadow-lg transition">
              <div className={`p-3 rounded-full ${card.color} mr-4`}>{card.icon}</div>
              <div>
                <p className="text-gray-500">{card.title}</p>
                <h2 className="text-2xl font-bold">{card.value}</h2>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Grafik Laporan */}
      <Card
        title="Statistik Laporan Bulanan"
        className="rounded-xl shadow-md"
      >
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="masuk"
                fill="#14b8a6"
                name="Laporan Masuk"
              />
              <Bar
                dataKey="tanggapan"
                fill="#22c55e"
                name="Laporan Ditanggapi"
              />
              <Bar
                dataKey="pending"
                fill="#f97316"
                name="Laporan Pending"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
