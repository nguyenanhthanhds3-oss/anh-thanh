import React, { useMemo } from 'react';
import { 
  BarChart3, TrendingUp, DollarSign, Moon, Sun, Shield, 
  Award, FileSpreadsheet, Download, CheckCircle, PieChart,
  Calendar as CalendarIcon, ChevronLeft, ChevronRight
} from 'lucide-react';
import { Employee, ShiftCode } from '../types';
import { calculateRowStats } from '../data/mockData';
import { AVAILABLE_MONTHS } from '../utils/calendarUtils';

interface ReportsTabProps {
  employees: Employee[];
  shifts: Record<string, Record<number, ShiftCode>>;
  currentYear?: number;
  currentMonth?: number;
  onMonthChange?: (year: number, month: number) => void;
}

export const ReportsTab: React.FC<ReportsTabProps> = ({ 
  employees, 
  shifts,
  currentYear = 2026,
  currentMonth = 9,
  onMonthChange,
}) => {
  // Aggregate stats
  const stats = useMemo(() => {
    let totalK3Shifts = 0;
    let totalDuyTuShifts = 0;
    let totalGacChanShifts = 0;
    let totalTuanCauShifts = 0;
    let totalTuanDuongShifts = 0;
    let totalLePhep = 0;
    let totalWorkDays = 0;

    employees.forEach(emp => {
      const row = calculateRowStats(emp.roleCode, shifts[emp.id] || {});
      totalK3Shifts += row.congK3;
      totalDuyTuShifts += row.congDT;
      totalGacChanShifts += row.congDN;
      totalTuanCauShifts += row.congTC;
      totalTuanDuongShifts += row.congTD;
      totalLePhep += row.congLePhep;
      totalWorkDays += row.tongCong;
    });

    return {
      totalK3Shifts,
      totalDuyTuShifts,
      totalGacChanShifts,
      totalTuanCauShifts,
      totalTuanDuongShifts,
      totalLePhep,
      totalWorkDays,
    };
  }, [employees, shifts]);

  // Top workers with highest night shift allowance K3
  const topK3Workers = useMemo(() => {
    return employees
      .map(emp => {
        const row = calculateRowStats(emp.roleCode, shifts[emp.id] || {});
        return {
          employee: emp,
          k3Count: row.congK3,
          totalWork: row.tongCong,
          estimatedK3Allowance: row.congK3 * 185000, // 185,000 VND / ca đêm K3
        };
      })
      .filter(w => w.k3Count > 0)
      .sort((a, b) => b.k3Count - a.k3Count);
  }, [employees, shifts]);

  const formattedMonthLabel = `Tháng ${String(currentMonth).padStart(2, '0')}/${currentYear}`;

  // Month navigation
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

  return (
    <div className="space-y-4 pb-20">
      {/* Month Switcher Header */}
      <div className="bg-white border border-slate-200/90 rounded-3xl p-4 sm:p-5 space-y-3 shadow-sm">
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
            <div className="text-xs text-slate-500 font-medium hidden sm:block">
              Báo cáo tổng hợp số liệu chấm công & phụ cấp
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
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

      {/* Bento Header */}
      <div className="bg-white border border-slate-200 rounded-3xl p-5 space-y-1 shadow-sm">
        <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2 tracking-tight">
          <BarChart3 className="w-5 h-5 text-indigo-600" />
          Báo Cáo Phân Tích Giờ Công & Phụ Cấp Ca 3 (K3) {formattedMonthLabel}
        </h2>
        <p className="text-xs text-slate-500 font-medium">
          Tổng hợp tự động dữ liệu chấm công & tính phụ cấp lương {formattedMonthLabel} của Cung Cầu Đường Long Đại.
        </p>
      </div>

      {/* Bento Metric Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">
            <span>Tổng Ngày Công</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black font-mono text-emerald-600">{stats.totalWorkDays}</div>
          <div className="text-[11px] text-slate-400 font-medium mt-1">28 cán bộ công nhân</div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">
            <span>Ca Đêm K3</span>
            <Moon className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-black font-mono text-rose-600">{stats.totalK3Shifts} <span className="text-sm font-sans font-bold">Ca</span></div>
          <div className="text-[11px] text-slate-400 font-medium mt-1">Phụ cấp ca 3 (30%)</div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">
            <span>Gác Đường Ngang</span>
            <Shield className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black font-mono text-blue-600">{stats.totalGacChanShifts} <span className="text-sm font-sans font-bold">Ca</span></div>
          <div className="text-[11px] text-slate-400 font-medium mt-1">12h / Ca ngày đêm</div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">
            <span>Công Duy Tu</span>
            <Sun className="w-4 h-4 text-sky-500" />
          </div>
          <div className="text-2xl font-black font-mono text-sky-600">{stats.totalDuyTuShifts} <span className="text-sm font-sans font-bold">Công</span></div>
          <div className="text-[11px] text-slate-400 font-medium mt-1">Bảo dưỡng định kỳ</div>
        </div>
      </div>

      {/* Top Night Shift Allowance (K3) Bento Container */}
      <div className="bg-white border border-slate-200 rounded-3xl p-5 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="font-black text-slate-900 text-sm flex items-center gap-2 tracking-tight">
            <Moon className="w-4 h-4 text-amber-500" />
            Tổng Hợp Phụ Cấp Ca 3 (K3) - Tuần Tuyến & Thế Ca
          </h3>
          <span className="text-xs font-mono text-amber-800 font-bold bg-amber-50 border border-amber-200 px-3 py-1 rounded-xl">
            Tổng: {stats.totalK3Shifts * 185000 >= 1000000 ? `${((stats.totalK3Shifts * 185000)/1000000).toFixed(2)} Tr VNĐ` : ''}
          </span>
        </div>

        <div className="space-y-2.5">
          {topK3Workers.map(({ employee, k3Count, totalWork, estimatedK3Allowance }) => (
            <div
              key={employee.id}
              className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-slate-100/80 transition text-xs"
            >
              <div className="flex items-center gap-3">
                <img
                  src={employee.avatar}
                  alt={employee.name}
                  className="w-10 h-10 rounded-xl object-cover border border-slate-200 shadow-sm"
                />
                <div>
                  <div className="font-bold text-slate-900 flex items-center gap-1.5 text-sm">
                    {employee.name}
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-amber-100 text-amber-800 font-bold">
                      {employee.roleCode}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 font-medium">{employee.roleTitle}</div>
                </div>
              </div>

              <div className="text-right">
                <div className="font-mono font-black text-rose-600 text-sm">{k3Count} Ca K3</div>
                <div className="font-mono font-bold text-emerald-700 text-[11px] mt-0.5 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  +{estimatedK3Allowance.toLocaleString('vi-VN')} đ
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Standard Form Print Notice Bento Tile */}
      <div className="bg-slate-900 border border-slate-800 text-white rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="font-black text-sm text-white">Mẫu Bảng Chấm Công Chuẩn Đường Sắt Việt Nam</div>
          <div className="text-xs text-slate-300 font-medium mt-0.5">Đã đồng bộ công thức bảng công Cung Cầu Đường Long Đại {formattedMonthLabel}.</div>
        </div>
        <button
          onClick={() => window.print()}
          className="px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition active:scale-95 shrink-0"
        >
          In / Xuất Bảng Công PDF
        </button>
      </div>
    </div>
  );
};
