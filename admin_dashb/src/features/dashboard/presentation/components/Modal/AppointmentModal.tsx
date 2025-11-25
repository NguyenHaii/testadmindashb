import { useState } from 'react';
import { useAppointments } from '../../../hooks/useAppointments';

const doctors = [
  { value: 'BS. Nguyễn Văn A|Nội Khoa', label: 'BS. Nguyễn Văn A - Nội Khoa' },
  { value: 'BS. Trần Thị B|Tim Mạch', label: 'BS. Trần Thị B - Tim Mạch' },
  { value: 'BS. Lê Văn C|Ngoại Khoa', label: 'BS. Lê Văn C - Ngoại Khoa' },
  { value: 'BS. Phạm Thị D|Nhi Khoa', label: 'BS. Phạm Thị D - Nhi Khoa' },
];

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function AppointmentModal({ isOpen, onClose, onSuccess }: AppointmentModalProps) {
  const { createAppointment } = useAppointments();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const [doctorName, specialty] = form.doctor.value.split('|');

    const result = await createAppointment({
      patient_name: form.patient.value,
      doctor_name: doctorName,
      specialty,
      appointment_date: form.date.value,
      appointment_time: form.time.value,
      status: 'pending',
      amount: Math.floor(Math.random() * 500000) + 200000,
      notes: form.notes.value,
    });

    setLoading(false);
    if (result.isOk) {
      onSuccess();
      onClose();
      form.reset();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 max-w-xl w-full max-h-screen overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold">Đặt Lịch Mới</h3>
          <button onClick={onClose} className="text-3xl">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-2 font-semibold">Tên Bệnh Nhân</label>
            <input name="patient" required className="w-full px-4 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block mb-2 font-semibold">Bác Sĩ</label>
            <select name="doctor" required className="w-full px-4 py-2 border rounded-lg">
              <option value="">Chọn bác sĩ</option>
              {doctors.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
            </select>
          </div>
          <div>
            <label className="block mb-2 font-semibold">Ngày Khám</label>
            <input type="date" name="date" required min={new Date().toISOString().split('T')[0]} className="w-full px-4 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block mb-2 font-semibold">Giờ Khám</label>
            <select name="time" required className="w-full px-4 py-2 border rounded-lg">
              <option value="">Chọn giờ</option>
              {['08:00','09:00','10:00','11:00','14:00','15:00','16:00'].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block mb-2 font-semibold">Ghi Chú</label>
            <textarea name="notes" rows={3} className="w-full px-4 py-2 border rounded-lg"></textarea>
          </div>
          <div className="flex gap-4 pt-4">
            <button type="submit" disabled={loading} className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold disabled:opacity-70">
              {loading ? 'Đang đặt...' : 'Đặt Lịch'}
            </button>
            <button type="button" onClick={onClose} className="flex-1 border-2 border-gray-300 py-3 rounded-lg font-semibold">
              Hủy
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}