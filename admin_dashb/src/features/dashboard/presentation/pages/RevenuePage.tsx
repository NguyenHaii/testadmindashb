import { useAppointments } from '../../hooks/useAppointments';

export default function RevenuePage() {
  const { appointments } = useAppointments();

  const today = new Date().toISOString().split('T')[0];
  const thisMonth = new Date().getMonth();
  const thisYear = new Date().getFullYear();

  const daily = appointments
    .filter(a => a.appointment_date === today)
    .reduce((s, a) => s + a.amount, 0);

  const monthly = appointments
    .filter(a => new Date(a.appointment_date).getMonth() === thisMonth && new Date(a.appointment_date).getFullYear() === thisYear)
    .reduce((s, a) => s + a.amount, 0);

  const yearly = appointments
    .filter(a => new Date(a.appointment_date).getFullYear() === thisYear)
    .reduce((s, a) => s + a.amount, 0);

  const recentTransactions = appointments
    .filter(a => a.amount > 0)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 10);

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-2xl font-bold mb-6">Báo Cáo Doanh Thu</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg">
            <p className="mb-2 opacity-90">Hôm Nay</p>
            <h4 className="text-3xl font-bold">{daily.toLocaleString('vi-VN')}đ</h4>
          </div>
          <div className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg">
            <p className="mb-2 opacity-90">Tháng Này</p>
            <h4 className="text-3xl font-bold">{monthly.toLocaleString('vi-VN')}đ</h4>
          </div>
          <div className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg">
            <p className="mb-2 opacity-90">Năm Nay</p>
            <h4 className="text-3xl font-bold">{yearly.toLocaleString('vi-VN')}đ</h4>
          </div>
        </div>

        <div className="mt-8">
          <h4 className="text-xl font-bold mb-4">Giao Dịch Gần Đây</h4>
          {recentTransactions.length === 0 ? (
            <p className="text-center py-8 text-gray-500">Chưa có giao dịch</p>
          ) : (
            <div className="space-y-3">
              {recentTransactions.map(t => (
                <div key={t.id} className="flex justify-between items-center p-4 border rounded-lg hover:bg-gray-50">
                  <div>
                    <p className="font-semibold">{t.patient_name}</p>
                    <p className="text-sm text-gray-600">{t.doctor_name} - {t.specialty}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">{t.amount.toLocaleString('vi-VN')}đ</p>
                    <p className="text-sm text-gray-600">{new Date(t.appointment_date).toLocaleDateString('vi-VN')}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}