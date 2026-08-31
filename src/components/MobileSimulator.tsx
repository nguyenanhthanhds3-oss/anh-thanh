import React from 'react';
import { 
  Wifi, Battery, Signal, Home, Calendar, Users, 
  ArrowRightLeft, BarChart3, Smartphone, Monitor, BookOpen, 
  UserCheck, Shield, Sparkles, RefreshCw, CalendarDays, FileSpreadsheet
} from 'lucide-react';
import { Employee, ShiftCode } from '../types';
import { AVAILABLE_MONTHS } from '../utils/calendarUtils';

interface MobileSimulatorProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  currentEmployee: Employee;
  allEmployees: Employee[];
  onSelectEmployee: (emp: Employee) => void;
  children: React.ReactNode;
  isMobileDeviceFrame: boolean;
  onToggleDeviceFrame: () => void;
  onOpenAnalysis: () => void;
  onOpenGoogleSheetsSync?: () => void;
  currentYear?: number;
  currentMonth?: number;
  onMonthChange?: (year: number, month: number) => void;
}

export const MobileSimulator: React.FC<MobileSimulatorProps> = ({
  activeTab,
  onTabChange,
  currentEmployee,
  allEmployees,
  onSelectEmployee,
  children,
  isMobileDeviceFrame,
  onToggleDeviceFrame,
  onOpenAnalysis,
  onOpenGoogleSheetsSync,
  currentYear = 2026,
  currentMonth = 9,
  onMonthChange,
}) => {
  const currentTime = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  const formattedMonthLabel = `Tháng ${String(currentMonth).padStart(2, '0')}/${currentYear}`;

  const navItems = [
    { id: 'home', label: 'Trang Chủ', icon: Home },
    { id: 'timesheet', label: 'Bảng Công', icon: Calendar },
    { id: 'scheduler', label: 'Lập Lịch', icon: Sparkles },
    { id: 'requests', label: 'Đơn Từ', icon: ArrowRightLeft },
    { id: 'staff', label: 'Danh Bạ', icon: Users },
    { id: 'reports', label: 'Báo Cáo', icon: BarChart3 },
  ];

  return (
    <div className="w-full flex flex-col items-center justify-center min-h-screen p-2 sm:p-5 bg-slate-100 text-slate-800 antialiased font-sans">
      {/* Top Bento Header Control Bar */}
      <header className="w-full max-w-6xl mb-5 bg-white border border-slate-200/90 rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3.5 w-full sm:w-auto">
          <div className="w-11 h-11 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-black text-xl shadow-md shadow-blue-500/20 shrink-0">
            R
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="font-black text-slate-900 text-base sm:text-lg tracking-tight">RailHR • Cung Long Đại</h1>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold text-xs border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Hệ thống trực tuyến</span>
              </div>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Bảng điều khiển nhân sự & chấm công ngành đường sắt • {formattedMonthLabel}
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 flex-wrap justify-end w-full sm:w-auto">
          {/* Month Quick Select */}
          {onMonthChange && (
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-2 rounded-2xl text-xs shadow-inner">
              <CalendarDays className="w-4 h-4 text-blue-600" />
              <select
                value={`${currentYear}-${currentMonth}`}
                onChange={(e) => {
                  const [y, m] = e.target.value.split('-').map(Number);
                  onMonthChange(y, m);
                }}
                className="bg-transparent text-slate-900 font-bold focus:outline-none cursor-pointer text-xs"
              >
                {AVAILABLE_MONTHS.map(m => (
                  <option key={`${m.year}-${m.month}`} value={`${m.year}-${m.month}`} className="bg-white text-slate-900">
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* User Persona Switcher */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-2 rounded-2xl text-xs shadow-inner">
            <UserCheck className="w-4 h-4 text-blue-600" />
            <span className="text-slate-500 font-medium hidden sm:inline">Nhân sự:</span>
            <select
              value={currentEmployee.id}
              onChange={(e) => {
                const found = allEmployees.find(emp => emp.id === e.target.value);
                if (found) onSelectEmployee(found);
              }}
              className="bg-transparent text-slate-900 font-bold focus:outline-none cursor-pointer text-xs"
            >
              {allEmployees.map(emp => (
                <option key={emp.id} value={emp.id} className="bg-white text-slate-900">
                  {emp.name} ({emp.roleCode} - {emp.roleTitle})
                </option>
              ))}
            </select>
          </div>

          {/* Google Sheets Sync Trigger */}
          {onOpenGoogleSheetsSync && (
            <button
              onClick={onOpenGoogleSheetsSync}
              className="px-3.5 py-2 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold text-xs flex items-center gap-1.5 shadow-sm transition"
              title="Mở bảng điều khiển đồng bộ Google Sheets"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
              <span className="hidden sm:inline">Google Sheets</span>
              <span className="sm:hidden">Sheet</span>
            </button>
          )}

          {/* Switch to Analysis Doc */}
          <button
            onClick={onOpenAnalysis}
            className={`px-4 py-2 rounded-2xl font-bold text-xs flex items-center gap-2 transition border shadow-sm ${
              activeTab === 'analysis'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <BookOpen className="w-4 h-4 text-amber-500" />
            <span className="hidden sm:inline">Tài Liệu</span> Nghiệp Vụ
          </button>

          {/* Toggle Device Frame / Full Desktop */}
          <button
            onClick={onToggleDeviceFrame}
            className="px-3.5 py-2 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 shadow-sm transition"
            title="Chuyển đổi giao diện Điện thoại / Bento Grid Màn hình rộng"
          >
            {isMobileDeviceFrame ? (
              <>
                <Monitor className="w-4 h-4 text-blue-600" />
                <span className="hidden md:inline">Bento Toàn Cảnh</span>
              </>
            ) : (
              <>
                <Smartphone className="w-4 h-4 text-emerald-600" />
                <span className="hidden md:inline">Khung Di Động</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Container: Mobile Frame vs Wide Bento Workspace */}
      {isMobileDeviceFrame && activeTab !== 'analysis' ? (
        /* Mobile Device Frame Mockup */
        <div className="w-full max-w-[420px] bg-slate-900 rounded-[48px] p-3.5 shadow-2xl ring-1 ring-slate-800/80 border-4 border-slate-800 flex flex-col relative overflow-hidden transition-all duration-300">
          {/* Speaker & Camera Notch */}
          <div className="w-full flex justify-center items-center pt-2 pb-1 z-20">
            <div className="w-24 h-4 bg-slate-950 rounded-full flex items-center justify-center space-x-2">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-800/80"></div>
              <div className="w-2 h-2 rounded-full bg-slate-900"></div>
            </div>
          </div>

          {/* iOS / Android Status Bar */}
          <div className="flex justify-between items-center px-6 py-1 text-slate-400 text-[11px] font-bold z-20">
            <span>{currentTime}</span>
            <div className="flex items-center space-x-1.5">
              <Signal className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* App Body in Phone Screen */}
          <div className="flex-1 bg-slate-100 rounded-[36px] overflow-y-auto max-h-[720px] p-4 text-slate-900 scrollbar-none relative">
            {children}
          </div>

          {/* Bottom Floating App Navigation Bar */}
          <nav className="mt-2 bg-slate-950/90 backdrop-blur-md rounded-3xl p-1.5 flex justify-around items-center border border-slate-800 z-20 shadow-lg">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all duration-200 ${
                    isActive
                      ? 'text-white bg-blue-600 shadow-md shadow-blue-600/30'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-[10px] font-semibold mt-0.5">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Home indicator bar */}
          <div className="w-full flex justify-center py-2">
            <div className="w-28 h-1 bg-slate-700 rounded-full"></div>
          </div>
        </div>
      ) : (
        /* Wide Desktop Bento Workspace */
        <div className="w-full max-w-6xl bg-slate-50 border border-slate-200/90 rounded-3xl p-5 sm:p-7 shadow-sm">
          {/* Navigation Bar inside Desktop Bento Mode */}
          {activeTab !== 'analysis' && (
            <div className="flex items-center justify-between gap-3 mb-6 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
              <div className="flex items-center gap-1.5">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => onTabChange(item.id)}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="text-xs text-slate-500 font-medium px-3 hidden lg:block">
                Cung Cầu Đường Long Đại • Công ty CP Đường Sắt Quảng Bình
              </div>
            </div>
          )}

          {/* Content */}
          {children}
        </div>
      )}
    </div>
  );
};
