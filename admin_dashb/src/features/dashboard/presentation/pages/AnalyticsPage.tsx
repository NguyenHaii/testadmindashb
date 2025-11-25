export default function AnalyticsPage() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="text-2xl font-bold mb-6">Phân Tích Nền Tảng</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 border-2 rounded-lg">
          <h4 className="text-xl font-bold mb-4">Thiết Bị Truy Cập</h4>
          <div className="space-y-6">
            {[
              { name: 'Mobile', percent: 62, color: 'bg-blue-600' },
              { name: 'Desktop', percent: 28, color: 'bg-green-600' },
              { name: 'Tablet', percent: 10, color: 'bg-yellow-500' },
            ].map(device => (
              <div key={device.name}>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold">{device.name}</span>
                  <span className="font-bold">{device.percent}%</span>
                </div>
                <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div className={`${device.color} h-full rounded-full transition-all`} style={{ width: `${device.percent}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border-2 rounded-lg">
          <h4 className="text-xl font-bold mb-4">Tỷ Lệ Chuyển Đổi</h4>
          <div className="space-y-6">
            {[
              { label: 'Đăng Ký → Đặt Lịch', percent: 68 },
              { label: 'Đặt Lịch → Xác Nhận', percent: 85 },
              { label: 'Xác Nhận → Hoàn Thành', percent: 92 },
            ].map(item => (
              <div key={item.label}>
                <div className="flex justify-between mb-2">
                  <span>{item.label}</span>
                  <span className="font-bold">{item.percent}%</span>
                </div>
                <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div className="bg-blue-600 h-full rounded-full transition-all" style={{ width: `${item.percent}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}