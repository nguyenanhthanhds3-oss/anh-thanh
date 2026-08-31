import React, { useState, useMemo } from 'react';
import { 
  Calendar as CalendarIcon, Wand2, ShieldAlert, CheckCircle, 
  AlertTriangle, RefreshCw, Layers, Users, Clock, ArrowRight, Shield,
  ChevronLeft, ChevronRight
} from 'lucide-react';
import { Employee, ShiftCode } from '../types';
import { SHIFT_LABELS } from '../data/mockData';
import { getAllDaysInMonth, AVAILABLE_MONTHS, getDayDetails } from '../utils/calendarUtils';

interface SchedulerTabProps {
  employees: Employee[];
  shifts: Record<string, Record<number, ShiftCode>>;
  onAutoGenerateSchedule: () => void;
  onNavigateToTab: (tab: string) => void;
  currentYear?: number;
  currentMonth?: number;
  onMonthChange?: (year: number, month: number) => void;
}

export const SchedulerTab: React.FC<SchedulerTabProps> = ({
  employees,
  shifts,
  onAutoGenerateSchedule,
  onNavigateToTab,
  currentYear = 2026,
  currentMonth = 9,
  onMonthChange,
}) => {
  const [selectedDay, setSelectedDay] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationSuccess, setGenerationSuccess] = useState(false);

  // Month days with Sunday detection
  const monthDays = useMemo(() => {
    return getAllDaysInMonth(currentYear, currentMonth);
  }, [currentYear, currentMonth]);

  // Ensure selected day is within the range of the current month
  const activeDay = Math.min(selectedDay, monthDays.length);
  const activeDayDetails = getDayDetails(currentYear, currentMonth, activeDay);

  // Navigate to previous month
  const handlePrevMonth = () => {
    let newMonth = currentMonth - 1;
    let newYear = currentYear;
    if (newMonth < 1) {
      newMonth = 12;
      newYear -= 1;
    }
    if (onMonthChange) {
      onMonthChange(newYear, newMonth);
    }
  };

  // Navigate to next month
  const handleNextMonth = () => {
    let newMonth = currentMonth + 1;
    let newYear = currentYear;
    if (newMonth > 12) {
      newMonth = 1;
      newYear += 1;
    }
    if (onMonthChange) {
      onMonthChange(newYear, newMonth);
    }
  };

  // Analyze assignments for activeDay
  const dayAssignments = employees.map(emp => ({
    employee: emp,
    shift: shifts[emp.id]?.[activeDay] || 'OFF',
  }));

  const b1_t1_count = dayAssignments.filter(a => a.shift === 'B1' || a.shift === 'T1').length;
  const b2_t2_count = dayAssignments.filter(a => a.shift === 'B2' || a.shift === 'T2').length;
  const k_count = dayAssignments.filter(a => ['K1', 'K2', 'K3'].includes(a.shift)).length;
  const dt_count = dayAssignments.filter(a => a.shift === '1').length;

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      onAutoGenerateSchedule();
      setIsGenerating(false);
      setGenerationSuccess(true);
      setTimeout(() => setGenerationSuccess(false), 3000);
    }, 1000);
  };

  const formattedMonthLabel = `Tháng ${String(currentMonth).padStart(2, '0')}/${currentYear}`;

  return (
    <div className="space-y-4 pb-20">
      {/* Month Navigator Header */}
      <div className="bg-white border border-slate-200/90 rounded-3xl p-4 sm:p-5 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-slate-100 border border-slate-200/80 rounded-2xl p-1 shadow-inner">
              <button
                onClick={handlePrevMonth}
                className="p-1.5 rounded-xl hover:bg-white text-slate-700 hover:text-blue-600 transition shadow-sm"
                title="Tháng trước"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="px-3 py-1 flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-blue-600" />
                <span className="font-black text-slate-900 text-sm tracking-tight">
                  {formattedMonthLabel}
                </span>
              </div>
              <button
                onClick={handleNextMonth}
                className="p-1.5 rounded-xl hover:bg-white text-slate-700 hover:text-blue-600 transition shadow-sm"
                title="Tháng tiếp theo"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-red-50 text-red-700 border border-red-200 text-xs font-bold shadow-sm">
              <span className="w-2 h-2 rounded-full bg-red-600"></span>
              <span>Chủ Nhật (CN) viền & chữ đỏ</span>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {AVAILABLE_MONTHS.slice(0, 6).map(m => {
              const isSelected = m.year === currentYear && m.month === currentMonth;
              return (
                <button
                  key={`${m.year}-${m.month}`}
                  onClick={() => onMonthChange && onMonthChange(m.year, m.month)}
                  className={`px-3 py-1.5 rounded-2xl text-xs font-bold whitespace-nowrap transition border ${
                    isSelected
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200/80'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Auto-Scheduler AI Bento Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-500/30 flex items-center gap-1.5">
                <Wand2 className="w-3.5 h-3.5 text-amber-400" />
                Thuật Toán Xếp Ca Tự Động 24/7
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-white mt-2 tracking-tight">
              Lập Lịch & Phân Ca Luân Phiên {formattedMonthLabel}
            </h2>
            <p className="text-xs text-slate-300 font-medium mt-1">
              Tự động phân bổ ca 3 ca 4 kíp (K1-K2-K3), 2 ca 12h (B1-B2, T1-T2) đảm bảo 100% định biên an toàn đường sắt.
            </p>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 active:scale-95 transition shrink-0"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" /> Đang tối ưu lịch ca...
              </>
            ) : generationSuccess ? (
              <>
                <CheckCircle className="w-4 h-4" /> Đã xếp ca tối ưu!
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" /> Tự Động Xếp Ca {formattedMonthLabel}
              </>
            )}
          </button>
        </div>
      </div>

      {/* Day Selector Bento Carousel with Sundays Highlighted in RED */}
      <div className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 space-y-3 shadow-sm">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500 font-bold uppercase tracking-wider">
            Chọn ngày kiểm tra ca trực ({formattedMonthLabel}):
          </span>
          <span className={`font-black font-mono px-3 py-1 rounded-xl border ${
            activeDayDetails.isSunday 
              ? 'bg-red-50 text-red-700 border-red-300' 
              : 'bg-blue-50 text-blue-700 border-blue-200'
          }`}>
            {activeDayDetails.dayFullName}, Ngày {activeDayDetails.displayDate}
          </span>
        </div>

        {/* Horizontal Carousel of all days in the month */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {monthDays.map(d => {
            const isSelected = activeDay === d.day;
            return (
              <button
                key={d.day}
                onClick={() => setSelectedDay(d.day)}
                className={`flex flex-col items-center justify-center min-w-[46px] py-2.5 rounded-2xl text-xs font-mono font-bold transition border ${
                  isSelected
                    ? (d.isSunday 
                        ? 'bg-red-600 text-white border-red-700 shadow-md shadow-red-500/30' 
                        : 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20')
                    : (d.isSunday 
                        ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 border-rose-300' 
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border-slate-200/80')
                }`}
                title={`Ngày ${d.day} - ${d.dayFullName}`}
              >
                <span className="text-sm font-black">{d.day < 10 ? `0${d.day}` : d.day}</span>
                <span className={`text-[10px] font-sans font-black ${
                  isSelected 
                    ? (d.isSunday ? 'text-red-100' : 'text-blue-100')
                    : (d.isSunday ? 'text-red-600' : 'text-slate-400')
                }`}>
                  {d.dayName}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Safety Compliance Gauges Bento Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className={`p-5 rounded-3xl border shadow-sm flex flex-col justify-between ${b1_t1_count === 5 ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-rose-50 border-rose-200 text-rose-950'}`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">Gác Chắn Ngày (B1+T1)</span>
            <span className={`text-xs font-black font-mono px-2.5 py-1 rounded-xl ${b1_t1_count === 5 ? 'bg-emerald-200/60 text-emerald-800' : 'bg-rose-200 text-rose-800'}`}>
              {b1_t1_count} / 5 Người
            </span>
          </div>
          <div className="text-sm font-bold mt-3">
            {b1_t1_count === 5 ? '✓ Đủ 5 người trực ngày' : '⚠ Vi phạm định biên ca ngày'}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Đường ngang Km600+700 & Cầu Long Đại</p>
        </div>

        <div className={`p-5 rounded-3xl border shadow-sm flex flex-col justify-between ${b2_t2_count === 5 ? 'bg-indigo-50 border-indigo-200 text-indigo-950' : 'bg-rose-50 border-rose-200 text-rose-950'}`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">Gác Chắn Đêm (B2+T2)</span>
            <span className={`text-xs font-black font-mono px-2.5 py-1 rounded-xl ${b2_t2_count === 5 ? 'bg-indigo-200/60 text-indigo-800' : 'bg-rose-200 text-rose-800'}`}>
              {b2_t2_count} / 5 Người
            </span>
          </div>
          <div className="text-sm font-bold mt-3">
            {b2_t2_count === 5 ? '✓ Đủ 5 người trực đêm' : '⚠ Vi phạm định biên ca đêm'}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Đầy đủ đèn hiệu, biển báo an toàn đêm</p>
        </div>

        <div className={`p-5 rounded-3xl border shadow-sm flex flex-col justify-between ${k_count === 3 ? 'bg-amber-50 border-amber-200 text-amber-950' : 'bg-rose-50 border-rose-200 text-rose-950'}`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">Tuần Tuyến (K1+K2+K3)</span>
            <span className={`text-xs font-black font-mono px-2.5 py-1 rounded-xl ${k_count === 3 ? 'bg-amber-200/60 text-amber-800' : 'bg-rose-200 text-rose-800'}`}>
              {k_count} / 3 Ca
            </span>
          </div>
          <div className="text-sm font-bold mt-3">
            {k_count === 3 ? '✓ Đủ 3 ca khép kín' : '⚠ Thiếu ca tuần tra tuyến'}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Khép kín hành lang 24/7</p>
        </div>
      </div>

      {/* Detailed Roster Bento Container on Selected Day */}
      <div className="bg-white border border-slate-200 rounded-3xl p-5 space-y-4 shadow-sm">
        <h3 className="font-black text-slate-900 text-sm flex items-center justify-between tracking-tight flex-wrap gap-2">
          <span className="flex items-center gap-2">
            <span>Danh Sách Phân Bổ Ca Trực Ngày {activeDayDetails.displayDate}</span>
            {activeDayDetails.isSunday && (
              <span className="px-2 py-0.5 rounded-lg bg-red-100 text-red-700 text-xs font-bold">
                Chủ Nhật
              </span>
            )}
          </span>
          <span className="text-slate-500 font-medium text-xs">Tổng 28 nhân sự</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1">
          {dayAssignments.map(({ employee, shift }) => {
            const label = SHIFT_LABELS[shift];
            return (
              <div
                key={employee.id}
                className={`flex items-center justify-between p-3 rounded-2xl border transition ${
                  activeDayDetails.isSunday && shift === 'OFF'
                    ? 'bg-rose-50/50 border-rose-200/80 hover:bg-rose-50'
                    : 'bg-slate-50 border-slate-200/80 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={employee.avatar}
                    alt={employee.name}
                    className="w-9 h-9 rounded-xl object-cover border border-slate-200 shadow-sm"
                  />
                  <div>
                    <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      {employee.name}
                      <span className="text-[10px] font-mono text-slate-500 font-normal">({employee.roleCode})</span>
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">{employee.roleTitle}</div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-0.5">
                  <span className={`px-3 py-1 rounded-xl text-xs font-mono font-bold border shadow-sm ${label?.bg} ${label?.color}`}>
                    {shift}
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium">
                    {label?.desc}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
