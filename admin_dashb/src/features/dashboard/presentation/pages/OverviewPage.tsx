// src/features/dashboard/presentation/pages/OverviewPage.tsx
import { useAppointments } from '../../hooks/useAppointments';
import StatCard from '../components/StatCard';
import Calendar from '../components/Calendar';
import { Users, Stethoscope, CalendarDays, DollarSign } from 'lucide-react';

export default function OverviewPage() {
  const { appointments = [] } = useAppointments(); // ← FIX 1: default empty array

  // Tính toán an toàn 100%
  const uniquePatients = new Set(appointments.map(a => a.patient_name)).size;
  const uniqueDoctors = new Set(appointments.map(a => a.doctor_name)).size;

  const now = new Date();
  const thisMonthAppointments = appointments.filter(a => {
    const appDate = new Date(a.appointment_date);
    return appDate.getMonth() === now.getMonth() && appDate.getFullYear() === now.getFullYear();
  });

  const monthlyRevenue = thisMonthAppointments.reduce((sum, a) => sum + (a.amount || 0), 0);

  return (
    <div>
      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Tổng Người Dùng" value={uniquePatients} icon={<Users />} trend="+12.5%" />
        <StatCard title="Bác Sĩ Hoạt Động" value={uniqueDoctors} icon={<Stethoscope />} trend="+8.2%" />
        <StatCard title="Lịch Hẹn Tháng Này" value={thisMonthAppointments.length} icon={<CalendarDays />} trend="+15.3%" />
        <StatCard 
          title="Doanh Thu Tháng Này" 
          value={`${monthlyRevenue.toLocaleString('vi-VN')}đ`} 
          icon={<DollarSign />} 
          trend="+22.4%" 
          trendColor="text-green-600" 
        />
      </div>

      {/* Biểu đồ + Lịch */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Biểu đồ tăng trưởng */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-xl font-bold mb-4">Tăng Trưởng Người Dùng</h3>
          <div className="h-64 flex items-end justify-between gap-2">
            {[20, 35, 45, 52, 68, 75, 88, 95, 110, 125, 138, 150].map((v, i) => (
              <div
                key={i}
                className="flex-1 bg-blue-600 rounded-t-lg transition-all hover:bg-blue-700"
                style={{ height: `${(v / 150) * 100}%` }}
                title={`${v} người`}
              />
            ))}
          </div>
        </div>

        {/* Lịch – giờ an toàn 100% */}
        <Calendar appointments={appointments} />
      </div>
    </div>
  );
}