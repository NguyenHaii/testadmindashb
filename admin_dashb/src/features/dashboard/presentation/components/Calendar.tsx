import { Appointment } from '../../domain/entities/Appointment'; // Đúng rồi, giữ nguyên

interface CalendarProps {
  appointments: Appointment[]; // Đúng
}

export default function Calendar({ appointments }: CalendarProps) {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1).getDay(); // Chủ nhật = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const hasAppointment = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return appointments.some(a => a.appointment_date === dateStr);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="text-xl font-bold mb-4">Lịch</h3>
      <div className="text-center font-bold mb-4">
        {today.toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' })}
      </div>
      <div className="grid grid-cols-7 gap-1 text-xs text-center mb-2">
        {['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].map(d => (
          <div key={d}>{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {/* Ô trống trước ngày 1 */}
        {Array.from({ length: firstDay }, (_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {/* Các ngày trong tháng */}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
          const hasApp = hasAppointment(day);

          return (
            <div
              key={day}
              className={`aspect-square flex items-center justify-center rounded-lg text-sm transition-all
                ${isToday ? 'bg-blue-600 text-white font-bold' : ''}
                ${hasApp && !isToday ? 'bg-blue-100 font-bold' : ''}
                ${!isToday && !hasApp ? 'hover:bg-gray-100' : ''}
              `}
            >
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
}