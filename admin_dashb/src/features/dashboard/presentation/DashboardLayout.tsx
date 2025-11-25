// src/features/dashboard/presentation/DashboardLayout.tsx
import React, { useState, useEffect, ReactNode } from 'react';

interface DashboardLayoutProps {
  children?: React.ReactNode;
}


import Sidebar from './components/Sidebar';
import Toast from './components/Toast';
import AppointmentModal from './components/Modal/AppointmentModal';

// ==== IMPORT CÁC PAGE Ở ĐÂY ====
import OverviewPage from './pages/OverviewPage';
import UsersPage from './pages/UsersPage';
import DoctorsPage from './pages/DoctorsPage';
import AppointmentsPage from './pages/AppointmentsPage';
import RevenuePage from './pages/RevenuePage';
import AnalyticsPage from './pages/AnalyticsPage';

interface DashboardLayoutProps {
  children?: ReactNode; // giữ lại để linh hoạt, nhưng thực tế không dùng
}

export default function DashboardLayout() {
  const [activeSection, setActiveSection] = useState('overview');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Theme động – elementSdk
  useEffect(() => {
    if (window.elementSdk) {
      window.elementSdk.init({
        defaultConfig: { sidebar_color: '#2563eb', primary_action_color: '#3b82f6' },
        onConfigChange: (config: any) => {
          document.documentElement.style.setProperty('--primary', config.primary_action_color || '#3b82f6');
          document.documentElement.style.setProperty('--sidebar', config.sidebar_color || '#2563eb');
        },
      });
    }
  }, []);

  // Hàm render page theo activeSection (chuẩn React, không dùng style inline)
  const renderPage = () => {
    switch (activeSection) {
      case 'overview':
        return <OverviewPage />;
      case 'users':
        return <UsersPage />;
      case 'doctors':
        return <DoctorsPage />;
      case 'appointments':
        return <AppointmentsPage />;
      case 'revenue':
        return <RevenuePage />;
      case 'analytics':
        return <AnalyticsPage />;
      default:
        return <OverviewPage />;
    }
  };

  return (
    <>
      <div className="flex min-h-screen bg-gray-50">
        {/* Sidebar */}
        <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />

        {/* Main content */}
        <div className="flex-1 flex flex-col">
          <header className="bg-white shadow-sm p-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold">Chào mừng quay trở lại!</h2>
                <p className="text-gray-600">
                  {new Date().toLocaleDateString('vi-VN', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>

              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow flex items-center gap-2"
              >
                <i className="fas fa-plus"></i>
                Đặt Lịch Mới
              </button>
            </div>
          </header>

          <main className="flex-1 p-6">{renderPage()}</main>
        </div>
      </div>

      {/* Modal & Toast */}
      <AppointmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={() => showToast('Đặt lịch thành công!', 'success')}
      />
      {toast && <Toast message={toast.message} type={toast.type} />}
    </>
  );
}