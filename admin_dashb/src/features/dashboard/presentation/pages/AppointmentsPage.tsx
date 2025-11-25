import { useAppointments } from '../../hooks/useAppointments';
import Calendar from '../components/Calendar';

export default function AppointmentsPage() {
  const { appointments } = useAppointments();

  const stats = {
    confirmed: appointments.filter(a => a.status === 'confirmed').length,
    pending: appointments.filter(a => a.status === 'pending').length,
    completed: appointments.filter(a => a.status === 'completed').length,
    cancelled: appointments.filter(a => a.status === 'cancelled').length,
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-2xl font-bold mb-6">Danh Sách Lịch Hẹn</h3>
          <div className="space-y-4">
            {appointments.length === 0 ? (
              <p className="text-center py-8 text-gray-500">Chưa có lịch hẹn nào</p>
            ) : (
              appointments.map(app => (
                <div key={app.id} className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">
                      {app.patient_name[0]}
                    </div>
                    <div>
                      <p className="font-semibold">{app.patient_name}</p>
                      <p className="text-sm text-gray-600">{app.doctor_name} - {app.specialty}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{new Date(app.appointment_date).toLocaleDateString('vi-VN')}</p>
                    <p className="text-sm text-gray-600">{app.appointment_time}</p>
                    <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold
                      ${app.status === 'confirmed' ? 'bg-blue-100 text-blue-600' :
                        app.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                        app.status === 'completed' ? 'bg-green-100 text-green-600' :
                        'bg-red-100 text-red-600'}`}>
                      {app.status === 'pending' ? 'Đang Chờ' :
                       app.status === 'confirmed' ? 'Đã Xác Nhận' :
                       app.status === 'completed' ? 'Hoàn Thành' : 'Đã Hủy'}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <Calendar appointments={appointments} />
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-xl font-bold mb-4">Thống Kê</h3>
          <div className="space-y-3">
            {Object.entries(stats).map(([key, value]) => (
              <div key={key} className="flex justify-between">
                <span>{key === 'confirmed' ? 'Đã Xác Nhận' : key === 'pending' ? 'Đang Chờ' : key === 'completed' ? 'Hoàn Thành' : 'Đã Hủy'}</span>
                <span className="font-bold">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}