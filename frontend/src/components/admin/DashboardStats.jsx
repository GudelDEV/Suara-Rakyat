import { Pie } from '@ant-design/plots';

export default function DashboardStats() {
  const data = [
    { status: 'Pending', value: 5 },
    { status: 'Sudah diberikan tanggapan', value: 3 },
    { status: 'Belum direspons', value: 2 },
  ];

  const config = {
    appendPadding: 10,
    data,
    angleField: 'value',
    colorField: 'status',
    radius: 0.8,
    label: { type: 'outer', content: '{name} {percentage}' },
    interactions: [{ type: 'element-active' }],
    color: ['#f59e0b', '#10b981', '#ef4444'],
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Statistik Laporan</h2>
      <div className="bg-white p-6 rounded-xl shadow-md">
        <Pie {...config} />
      </div>
    </div>
  );
}
