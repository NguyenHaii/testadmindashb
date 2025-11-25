import { useAppointments } from '../../hooks/useAppointments';

export default function UsersPage() {
  const { appointments } = useAppointments();

  const userMap = new Map();
  appointments.forEach(app => {
    if (!userMap.has(app.patient_name)) {
      userMap.set(app.patient_name, { name: app.patient_name, count: 1, lastVisit: app.appointment_date });
    } else {
      const user = userMap.get(app.patient_name);
      user.count++;
      if (new Date(app.appointment_date) > new Date(user.lastVisit)) user.lastVisit = app.appointment_date;
    }
  });

  const users = Array.from(userMap.values());

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="text-2xl font-bold mb-6">Quản Lý Người Dùng</h3>
      {users.length === 0 ? (
        <p className="text-center py-8 text-gray-500">Chưa có người dùng</p>
      ) : (
        <table className="w-full">
          <thead className="border-b">
            <tr>
              <th className="text-left p-4">Tên</th>
              <th className="text-left p-4">Lượt Khám</th>
              <th className="text-left p-4">Lần Khám Cuối</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.name} className="border-b hover:bg-gray-50">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">
                      {user.name[0]}
                    </div>
                    <span className="font-semibold">{user.name}</span>
                  </div>
                </td>
                <td className="p-4">{user.count}</td>
                <td className="p-4">{new Date(user.lastVisit).toLocaleDateString('vi-VN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}