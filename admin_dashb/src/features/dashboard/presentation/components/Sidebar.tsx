import { LucideIcon, LayoutDashboard, Users, Stethoscope, Calendar, DollarSign, BarChart3 } from 'lucide-react';

const menuItems = [
  { id: 'overview', label: 'Tổng Quan', icon: LayoutDashboard },
  { id: 'users', label: 'Người Dùng', icon: Users },
  { id: 'doctors', label: 'Bác Sĩ', icon: Stethoscope },
  { id: 'appointments', label: 'Lịch Hẹn', icon: Calendar },
  { id: 'revenue', label: 'Doanh Thu', icon: DollarSign },
  { id: 'analytics', label: 'Phân Tích', icon: BarChart3 },
];

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export default function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  return (
    <aside className="w-64 min-h-screen bg-blue-600 text-white shadow-lg">
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-8">Dashboard Y Tế</h1>
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onSectionChange(item.id)}
                className={`sidebar-link ${activeSection === item.id ? 'active' : ''}`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}