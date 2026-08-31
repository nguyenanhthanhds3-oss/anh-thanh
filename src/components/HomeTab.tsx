import React, { useState, useEffect } from 'react';
import { 
  MapPin, Shield, Clock, Users, ArrowRightLeft, Calendar, 
  CheckCircle2, AlertTriangle, AlertCircle, Phone, ChevronRight,
  Sparkles, Radio, Zap, ExternalLink, RefreshCw, FileSpreadsheet
} from 'lucide-react';
import { Employee, ShiftCode, CheckInLog, RoleCode } from '../types';
import { SHIFT_LABELS } from '../data/mockData';
import { LiveDutyTracker } from './LiveDutyTracker';
import { checkEmployeeDutyStatus } from '../utils/dutyScheduleUtils';

interface HomeTabProps {
  currentEmployee: Employee;
  employees: Employee[];
  shifts?: Record<string, Record<number, ShiftCode>>;
  onSelectEmployee?: (emp: Employee) => void;
  onOpenGpsModal: () => void;
  onOpenSwapModal: () => void;
  onOpenGoogleSheetsSync?: () => void;
  onNavigateToTab: (tab: string) => void;
  todayShift: ShiftCode;
  onQuickCheckIn: (shift: ShiftCode) => void;
  checkInLogs: CheckInLog[];
  currentYear?: number;
  currentMonth?: number;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  currentEmployee,
  employees,
  shifts = {},
  onSelectEmployee,
  onOpenGpsModal,
  onOpenSwapModal,
  onOpenGoogleSheetsSync,
  onNavigateToTab,
  todayShift,
  onQuickCheckIn,
  checkInLogs,
  currentYear = 2026,
  currentMonth = 9,
}) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const lastCheckin = checkInLogs[checkInLogs.length - 1];

  // Check current employee's duty status based on exact time
  const currentDuty = checkEmployeeDutyStatus(todayShift, time.getHours(), time.getMinutes());

  return (
    <div className="space-y-5 pb-20 md:pb-6">
      {/* Bento Grid Top Section */}
      <div className="space-y-4 md:space-y-0 md:grid md:grid-cols-4 md:gap-4">
        {/* Bento 1: Hero Persona & GPS Checkin (Col 1-2 on desktop) */}
        <div className="md:col-span-2 bg-slate-900 border border-slate-800 text-white p-5 sm:p-6 rounded-3xl shadow-xl flex flex-col justify-between relative overflow-hidden">
          {/* Background glow decoration */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>

          <div>
            {/* Realtime Live Pulse */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[11px] font-bold text-emerald-400 tracking-wider uppercase">Trực Ban Tuyến Long Đại 24/7</span>
              </div>
              <span className="font-mono text-xs font-semibold text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-xl border border-slate-700">
                {time.toLocaleTimeString('vi-VN')}
              </span>
            </div>

            {/* User Profile Overview */}
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-3.5">
                <div className="relative">
                  <img
                    src={currentEmployee.avatar}
                    alt={currentEmployee.name}
                    className="w-14 h-14 rounded-2xl object-cover border-2 border-blue-500/50 shadow-md shrink-0"
                  />
                  {currentDuty.isOnDuty && (
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-slate-900 rounded-full"></span>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-black text-white text-base sm:text-lg tracking-tight">{currentEmployee.name}</h2>
                    <span className="px-2.5 py-0.5 rounded-lg bg-amber-500/20 text-amber-300 font-mono text-xs font-bold border border-amber-500/30">
                      {currentEmployee.roleCode}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 font-medium mt-0.5">{currentEmployee.roleTitle} • {currentEmployee.department}</p>
                  <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                    <span>{currentEmployee.workLocation}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onNavigateToTab('staff')}
                className="px-3 py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-blue-400 hover:text-blue-300 text-xs font-bold border border-slate-700/80 transition flex items-center gap-1.5 shrink-0"
                title="Đến mục Danh bạ để sửa hồ sơ"
              >
                <span>Sửa hồ sơ</span>
              </button>
            </div>

            {/* Today Shift Pill Tile with Live Status Indicator */}
            <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-mono font-black text-base border shadow-inner ${SHIFT_LABELS[todayShift]?.bg} ${SHIFT_LABELS[todayShift]?.color}`}>
                  {todayShift}
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Ca trực ngày 1/{currentMonth}: {SHIFT_LABELS[todayShift]?.name}</div>
                  <div className="text-xs font-bold text-slate-200 mt-0.5">{SHIFT_LABELS[todayShift]?.desc}</div>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block mb-0.5">Khung giờ hiện tại</span>
                {currentDuty.isOnDuty ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                    Đang Lên Ban
                  </span>
                ) : currentDuty.statusBadge === 'lunch_break' ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-bold">
                    Nghỉ Trưa (10h30-13h30)
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 text-slate-400 border border-slate-700 text-[11px] font-bold">
                    Xuống Ban Nghỉ
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Primary Action Button: GPS Check-in */}
          <div className="space-y-2 mt-2">
            <button
              onClick={onOpenGpsModal}
              className="w-full py-3.5 px-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 active:scale-[0.99] transition"
            >
              <MapPin className="w-4 h-4" />
              CHẤM CÔNG GPS VÀO CA TRỰC
            </button>

            {lastCheckin && (
              <div className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Check-in gần nhất lúc <strong>{lastCheckin.timestamp.split(' ')[1] || '07:05'}</strong> tại {lastCheckin.locationName}</span>
              </div>
            )}
          </div>
        </div>

        {/* Bento 2: Attendance Rate Metric Card (Col 3 on desktop) */}
        <div className="md:col-span-1 bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between text-slate-800">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tổng Quân Số Cung</p>
              <h3 className="text-3xl font-black text-slate-900 mt-1">28 / 28</h3>
            </div>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-xl">
              100% Đầy Đủ
            </span>
          </div>

          {/* Mini Sparkline Bar Chart */}
          <div className="space-y-2 my-3">
            <div className="flex justify-between text-[11px] text-slate-500 font-medium">
              <span>Đảm bảo an toàn</span>
              <span className="font-bold text-emerald-600">Đạt Tiêu Chuẩn</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-[100%] rounded-full"></div>
            </div>
          </div>

          <div className="flex gap-1 h-8 items-end pt-1">
            <div className="flex-1 bg-blue-100 h-[60%] rounded-t-md"></div>
            <div className="flex-1 bg-blue-100 h-[75%] rounded-t-md"></div>
            <div className="flex-1 bg-blue-100 h-[80%] rounded-t-md"></div>
            <div className="flex-1 bg-blue-100 h-[70%] rounded-t-md"></div>
            <div className="flex-1 bg-blue-600 h-[100%] rounded-t-md"></div>
            <div className="flex-1 bg-blue-100 h-[85%] rounded-t-md"></div>
            <div className="flex-1 bg-blue-100 h-[90%] rounded-t-md"></div>
          </div>
        </div>

        {/* Bento 3: Quick Navigation Grid (Col 4 on desktop) */}
        <div className="md:col-span-1 bg-white p-4 sm:p-5 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Lối Tắt Phân Hệ</h3>
            <span className="text-[10px] text-slate-400 font-medium">4 Mục</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onNavigateToTab('timesheet')}
              className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-slate-50 border border-slate-200 hover:bg-blue-50 hover:border-blue-200 transition active:scale-95 text-center group"
            >
              <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-1 group-hover:bg-blue-600 group-hover:text-white transition">
                <Calendar className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-slate-700">Bảng Công</span>
            </button>

            {onOpenGoogleSheetsSync ? (
              <button
                onClick={onOpenGoogleSheetsSync}
                className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 hover:bg-emerald-100 transition active:scale-95 text-center group"
                title="Đồng bộ trực tiếp với Google Sheets"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-1 shadow-sm group-hover:scale-105 transition">
                  <FileSpreadsheet className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-emerald-900">Google Sheet</span>
              </button>
            ) : (
              <button
                onClick={onOpenSwapModal}
                className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-slate-50 border border-slate-200 hover:bg-amber-50 hover:border-amber-200 transition active:scale-95 text-center group"
              >
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center mb-1 group-hover:bg-amber-500 group-hover:text-white transition">
                  <ArrowRightLeft className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-slate-700">Đổi Ca</span>
              </button>
            )}

            <button
              onClick={() => onNavigateToTab('scheduler')}
              className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-slate-50 border border-slate-200 hover:bg-emerald-50 hover:border-emerald-200 transition active:scale-95 text-center group"
            >
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-1 group-hover:bg-emerald-600 group-hover:text-white transition">
                <Radio className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-slate-700">Lập Lịch</span>
            </button>

            <button
              onClick={() => onNavigateToTab('staff')}
              className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-slate-50 border border-slate-200 hover:bg-purple-50 hover:border-purple-200 transition active:scale-95 text-center group"
            >
              <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-1 group-hover:bg-purple-600 group-hover:text-white transition">
                <Users className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-slate-700">Danh Bạ</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Feature: Live Duty Real-time & Hour Simulator Tracker */}
      <LiveDutyTracker
        employees={employees}
        shifts={shifts}
        selectedDay={1}
        currentYear={currentYear}
        currentMonth={currentMonth}
        onSelectEmployee={onSelectEmployee}
      />
    </div>
  );
};
