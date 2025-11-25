import { useAppointments } from '../../hooks/useAppointments';

export default function DoctorsPage() {
  const { appointments } = useAppointments();

  const doctorMap = new Map<string, any>();
  appointments.forEach(app => {
    const key = app.doctor_name;
    if (!doctorMap.has(key)) {
      doctorMap.set(key, {
        name: app.doctor_name,
        specialty: app.specialty,
        appointments: 1,
        revenue: app.amount,
      });
    } else {
      const doc = doctorMap.get(key)!;
      doc.appointments++;
      doc.revenue += app.amount;
    }
  });

  const doctors = Array.from(doctorMap.values());

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold">Quản Lý Bác Sĩ</h3>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow">
          <i className="fas fa-plus mr-2"></i>Thêm Bác Sĩ
        </button>
      </div>

      {doctors.length === 0 ? (
        <p className="text-center py-12 text-gray-500">Chưa có bác sĩ nào</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map(doctor => (
            <div key={doctor.name} className="p-6 border-2 rounded-xl hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl font-bold text-blue-600">
                  {doctor.name.split(' ').pop()?.[0]}
                </div>
                <div>
                  <h4 className="font-bold text-lg">{doctor.name}</h4>
                  <p className="text-sm text-gray-600">{doctor.specialty}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Lượt Khám:</span>
                  <span className="font-bold">{doctor.appointments}</span>
                </div>
                <div className="flex justify-between">
                  <span>Doanh Thu:</span>
                  <span className="font-bold text-green-600">
                    {doctor.revenue.toLocaleString('vi-VN')}đ
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}