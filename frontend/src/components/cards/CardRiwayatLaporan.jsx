import { Card, Avatar, Tag, Button } from "antd";
import {
  ChatBubbleLeftRightIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";

const statusColors = {
  Pending: "orange",
  "Sudah direspons": "green",
  "Belum direspons": "red",
  Diupdate: "blue",
};

export default function CardRiwayatLaporan({ item }) {
  const badgeColor = statusColors[item.status] || "gray";
  console.log(item);

  return (
    <Card
      className="w-full md:w-[48%] lg:w-[32%] rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col relative mb-4"
      bodyStyle={{ padding: 0 }}
    >
      {/* IMAGE */}
      <div className="h-32 w-full overflow-hidden">
        <img
          src={`http://localhost:5000/imageBook/${item.image}`}
          alt={item.judul}
          className="w-full h-full object-cover transform hover:scale-105 transition duration-500"
        />
      </div>

      {/* CONTENT */}
      <div className="px-4 py-3 flex flex-col flex-grow justify-between">
        <div className="flex items-start gap-3 mb-2">
          <Avatar
            size="large"
            className="border bg-gray-200"
            icon={<UserCircleIcon className="w-7 h-7 text-gray-600" />}
          />
          <div>
            <p className="font-semibold text-gray-900 text-sm leading-tight">
              {item.nama}
            </p>
            <p className="text-xs text-gray-500">{item.tanggal}</p>
          </div>

          {/* STATUS TAG */}
          {item.status && (
            <Tag
              color={badgeColor}
              className="absolute top-0 right-0 z-10 text-xs font-semibold px-3 py-1 rounded-full shadow-md"
            >
              {item.status}
            </Tag>
          )}
        </div>

        <h2 className="text-gray-900 font-bold text-sm line-clamp-2">
          {item.judul}
        </h2>
        <p className="text-gray-500 text-xs mt-1 line-clamp-1 italic">
          📍 {item.alamat}
        </p>
        <p className="text-gray-700 text-sm mt-1 line-clamp-2">{item.isi}</p>

        <div className="flex justify-between items-center mt-3">
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <ChatBubbleLeftRightIcon className="w-5 h-5" />
            {item.komentar} komentar
          </div>

          {/* Tombol lihat tanggapan jika status sudah direspons */}
          {item.status === "Sudah diberikan tanggapan" && (
            <Button size="small" type="primary">
              Lihat Tanggapan
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
