import React, { useState, useMemo } from 'react';
import { 
  Search, Download, RotateCcw, ChevronLeft, ChevronRight, Calendar as CalendarIcon,
  Info, Check, Sparkles, Filter, FileSpreadsheet
} from 'lucide-react';
import { Employee, ShiftCode } from '../types';
import { SHIFT_LABELS, calculateRowStats } from '../data/mockData';
import { getAllDaysInMonth, AVAILABLE_MONTHS, getDayDetails } from '../utils/calendarUtils';

interface TimesheetTabProps {
  employees: Employee[];
  shifts: Record<string, Record<number, ShiftCode>>;
  onUpdateShift: (employeeId: string, day: number, newShift: ShiftCode) => void;
  onResetToOriginal: () => void;
  onOpenGoogleSheetsSync?: () => void;
  currentYear?: number;
  currentMonth?: number;
  onMonthChange?: (year: number, month: number) => void;
}

export const TimesheetTab: React.FC<TimesheetTabProps> = ({
  employees,
  shifts,
  onUpdateShift,
  onResetToOriginal,
  onOpenGoogleSheetsSync,
  currentYear = 2026,
  currentMonth = 9,
  onMonthChange,
}) => {
  const [selectedRole, setSelectedRole] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingCell, setEditingCell] = useState<{ 
    empId: string; 
    empName: string; 
    day: number; 
    dayName: string;
    isSunday: boolean;
    currentShift: ShiftCode 
  } | null>(null);

  // Dynamic days in the currently selected month
  const monthDays = useMemo(() => {
    return getAllDaysInMonth(currentYear, currentMonth);
  }, [currentYear, currentMonth]);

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

  // Filtered employees
  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => {
      const matchRole = selectedRole === 'ALL' || emp.roleCode === selectedRole;
      const matchSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          emp.code.toLowerCase().includes(searchQuery.toLowerCase());
      return matchRole && matchSearch;
    });
  }, [employees, selectedRole, searchQuery]);

  // Compute stats for all 28 employees for the current month
  const rowStats = useMemo(() => {
    const map: Record<string, ReturnType<typeof calculateRowStats>> = {};
    employees.forEach(emp => {
      const empShifts = shifts[emp.id] || {};
      map[emp.id] = calculateRowStats(emp.roleCode, empShifts);
    });
    return map;
  }, [employees, shifts]);

  // Compute daily column aggregates (B1+T1, B2+T2, K1+K2+K3, Duy tu)
  const dailyAggregates = useMemo(() => {
    const b1_t1: Record<number, number> = {};
    const b2_t2: Record<number, number> = {};
    const k_shifts: Record<number, number> = {};
    const duy_tu: Record<number, number> = {};

    monthDays.forEach(({ day }) => {
      let countB1T1 = 0;
      let countB2T2 = 0;
      let countK = 0;
      let countDT = 0;

      employees.forEach(emp => {
        const s = shifts[emp.id]?.[day];
        if (s === 'B1' || s === 'T1') countB1T1++;
        if (s === 'B2' || s === 'T2') countB2T2++;
        if (s === 'K1' || s === 'K2' || s === 'K3') countK++;
        if (s === '1' && ['CT', 'CP', 'DT'].includes(emp.roleCode)) countDT++;
      });

      b1_t1[day] = countB1T1;
      b2_t2[day] = countB2T2;
      k_shifts[day] = countK;
      duy_tu[day] = countDT;
    });

    return { b1_t1, b2_t2, k_shifts, duy_tu };
  }, [employees, shifts, monthDays]);

  // Grand totals of all rows
  const grandTotal = useMemo(() => {
    let dt = 0, td = 0, dn = 0, tc = 0, k3 = 0, lePhep = 0, cheDo = 0, tong = 0;
    employees.forEach(emp => {
      const s = rowStats[emp.id];
      if (s) {
        dt += s.congDT;
        td += s.congTD;
        dn += s.congDN;
        tc += s.congTC;
        k3 += s.congK3;
        lePhep += s.congLePhep;
        cheDo += s.congCheDo;
        tong += s.tongCong;
      }
    });
    return { dt, td, dn, tc, k3, lePhep, cheDo, tong };
  }, [employees, rowStats]);

  // Count number of Sundays in selected month
  const sundayCount = useMemo(() => {
    return monthDays.filter(d => d.isSunday).length;
  }, [monthDays]);

  // Export CSV
  const handleExportCSV = () => {
    const monthStr = String(currentMonth).padStart(2, '0');
    let csv = `TT,Họ và Tên,CĐ,${monthDays.map(d => `${d.day < 10 ? '0' + d.day : d.day} (${d.dayName}${d.isSunday ? '-CN' : ''})`).join(',')},DT,TĐ,Gác ĐN,TC,Công K3,Lễ P H Ô,TH NS TT,TỔNG\n`;
    
    employees.forEach((emp, index) => {
      const s = rowStats[emp.id];
      const daysStr = monthDays.map(d => shifts[emp.id]?.[d.day] || '-').join(',');
      csv += `${index + 1},"${emp.name}",${emp.roleCode},${daysStr},${s.congDT},${s.congTD},${s.congDN},${s.congTC},${s.congK3},${s.congLePhep},${s.congCheDo},${s.tongCong}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Bang_Cong_Cung_Long_Dai_Thang_${monthStr}_${currentYear}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formattedMonthLabel = `Tháng ${String(currentMonth).padStart(2, '0')}/${currentYear}`;

  return (
    <div className="space-y-4 pb-20">
      {/* Month Navigation & Multi-Month Switcher Banner */}
      <div className="bg-white border border-slate-200/90 rounded-3xl p-4 sm:p-5 shadow-sm space-y-3.5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Month Title & Prev/Next */}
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

            {/* Sunday Alert Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-red-50 text-red-700 border border-red-200 text-xs font-bold shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse"></span>
              <span>Chủ Nhật màu đỏ ({sundayCount} ngày CN)</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2.5 flex-wrap self-end md:self-auto">
            {onOpenGoogleSheetsSync && (
              <button
                onClick={onOpenGoogleSheetsSync}
                className="px-4 py-2 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
                title="Đồng bộ trực tiếp với Google Sheets"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                <span>Đồng Bộ Google Sheets</span>
              </button>
            )}
            <button
              onClick={onResetToOriginal}
              className="px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition"
              title="Khôi phục dữ liệu gốc"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Khôi phục
            </button>
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-slate-900/20 transition"
            >
              <Download className="w-3.5 h-3.5" /> Xuất Excel / CSV
            </button>
          </div>
        </div>

        {/* Quick Month Selector Carousel */}
        <div className="pt-1 border-t border-slate-100">
          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center justify-between">
            <span>Chọn nhanh tháng làm việc / Các tháng tiếp theo:</span>
            <span className="text-slate-400 font-normal">{monthDays.length} ngày trong tháng</span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {AVAILABLE_MONTHS.map(m => {
              const isSelected = m.year === currentYear && m.month === currentMonth;
              return (
                <button
                  key={`${m.year}-${m.month}`}
                  onClick={() => onMonthChange && onMonthChange(m.year, m.month)}
                  className={`px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition border ${
                    isSelected
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200/80'
                  }`}
                >
                  {m.label}
                  {m.isCurrent && (
                    <span className={`ml-1.5 text-[10px] px-1.5 py-0.5 rounded-md ${isSelected ? 'bg-blue-700 text-blue-100' : 'bg-slate-200 text-slate-600'}`}>
                      Hiện tại
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top Bento KPI Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white border border-slate-200 p-4 sm:p-5 rounded-3xl shadow-sm flex flex-col justify-between">
          <div className="text-slate-500 text-xs font-bold uppercase tracking-wider">Tổng Ngày Công</div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 font-mono my-1">{grandTotal.tong}</div>
          <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <span>✓ 28 CBCNV Cung Long Đại</span>
          </div>
        </div>

        <div className="bg-blue-600 text-white p-4 sm:p-5 rounded-3xl shadow-md shadow-blue-500/10 flex flex-col justify-between">
          <div className="text-blue-100 text-xs font-bold uppercase tracking-wider">Phụ Cấp Ca 3 (K3)</div>
          <div className="text-2xl sm:text-3xl font-black font-mono my-1">{grandTotal.k3} Ca</div>
          <div className="text-[11px] text-blue-100 font-medium">+30% lương ca đêm</div>
        </div>

        <div className="bg-emerald-50 border border-emerald-200 text-emerald-950 p-4 sm:p-5 rounded-3xl shadow-sm flex flex-col justify-between">
          <div className="text-emerald-700 text-xs font-bold uppercase tracking-wider">Gác Đường Ngang</div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-900 font-mono my-1">{grandTotal.dn} Ca</div>
          <div className="text-[11px] text-emerald-700 font-medium">12 CBCNV gác chắn 24/7</div>
        </div>

        <div className="bg-slate-900 text-white p-4 sm:p-5 rounded-3xl shadow-xl flex flex-col justify-between">
          <div className="text-slate-400 text-xs font-bold uppercase tracking-wider">Duy Tu & Tuần Cầu</div>
          <div className="text-2xl sm:text-3xl font-black text-white font-mono my-1">{grandTotal.dt + grandTotal.tc} Công</div>
          <div className="text-[11px] text-slate-400 font-medium">Bảo trì hạ tầng ray & cầu</div>
        </div>
      </div>

      {/* Filter bar & Search */}
      <div className="bg-white border border-slate-200/90 rounded-3xl p-4 sm:p-5 space-y-3 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên hoặc mã chức danh..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-2xl pl-10 pr-3.5 py-2.5 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {[
              { id: 'ALL', label: 'Tất cả (28)' },
              { id: 'CT', label: 'Chỉ huy (2)' },
              { id: 'DT', label: 'Duy tu (7)' },
              { id: 'TĐ', label: 'Tuần đường (4)' },
              { id: 'ĐN', label: 'Gác chắn (12)' },
              { id: 'TC', label: 'Tuần cầu (3)' },
            ].map(r => (
              <button
                key={r.id}
                onClick={() => setSelectedRole(r.id)}
                className={`px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition ${
                  selectedRole === r.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/80'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Sheet Table Bento Container */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto max-h-[620px] scrollbar-thin">
          <table className="w-full text-xs text-left border-collapse">
            {/* Table Header */}
            <thead className="bg-slate-900 text-slate-200 sticky top-0 z-20 shadow-md">
              <tr className="border-b border-slate-800">
                <th className="p-2.5 text-center w-9 sticky left-0 z-30 bg-slate-900 border-r border-slate-800 font-bold">TT</th>
                <th className="p-2.5 min-w-[155px] sticky left-9 z-30 bg-slate-900 border-r border-slate-800 font-bold">Họ Và Tên</th>
                <th className="p-2.5 text-center min-w-[44px] sticky left-[194px] z-30 bg-slate-900 border-r border-slate-800 font-bold">CĐ</th>
                
                {/* Dynamic Month Days Headers with Sundays in RED */}
                {monthDays.map(d => {
                  return (
                    <th
                      key={d.day}
                      className={`p-1.5 text-center min-w-[34px] border-r font-mono text-[11px] transition-colors ${
                        d.isSunday 
                          ? 'bg-red-600 text-white border-red-700 font-black shadow-inner ring-1 ring-red-500' 
                          : 'border-slate-800 text-slate-200'
                      }`}
                    >
                      <div className="font-black text-xs">{d.day < 10 ? `0${d.day}` : d.day}</div>
                      <div className={`text-[10px] font-bold ${d.isSunday ? 'text-red-100 uppercase' : 'text-slate-400 font-sans'}`}>
                        {d.dayName}
                      </div>
                    </th>
                  );
                })}

                {/* Summary Computed Columns */}
                <th className="p-2.5 text-center min-w-[38px] bg-slate-900 text-sky-400 font-bold border-r border-slate-800" title="Công Duy tu">DT</th>
                <th className="p-2.5 text-center min-w-[38px] bg-slate-900 text-amber-400 font-bold border-r border-slate-800" title="Công Tuần đường">TĐ</th>
                <th className="p-2.5 text-center min-w-[46px] bg-slate-900 text-emerald-400 font-bold border-r border-slate-800" title="Gác Đường Ngang">Gác ĐN</th>
                <th className="p-2.5 text-center min-w-[38px] bg-slate-900 text-purple-400 font-bold border-r border-slate-800" title="Tuần Cầu">TC</th>
                <th className="p-2.5 text-center min-w-[42px] bg-slate-900 text-red-400 font-bold border-r border-slate-800" title="Công Ca 3 (Đêm)">K3</th>
                <th className="p-2.5 text-center min-w-[46px] bg-slate-900 text-yellow-300 font-bold border-r border-slate-800" title="Nghỉ Lễ, Phép, Ô, H">Lễ, P</th>
                <th className="p-2.5 text-center min-w-[46px] bg-slate-900 text-pink-400 font-bold border-r border-slate-800" title="Thai Sản, Tập Huấn">TH, NS</th>
                <th className="p-2.5 text-center min-w-[48px] bg-blue-600 text-white font-black" title="Tổng ngày công">TỔNG</th>
              </tr>
            </thead>

            {/* Table Rows (Employees) */}
            <tbody className="divide-y divide-slate-100 font-mono text-slate-800">
              {filteredEmployees.map((emp) => {
                const stats = rowStats[emp.id] || { congDT:0, congTD:0, congDN:0, congTC:0, congK3:0, congLePhep:0, congCheDo:0, tongCong:0 };
                const empShifts = shifts[emp.id] || {};

                return (
                  <tr key={emp.id} className="hover:bg-blue-50/60 transition group">
                    <td className="p-2 text-center text-slate-500 sticky left-0 z-10 bg-white group-hover:bg-blue-50/60 border-r border-slate-200 text-[11px] font-bold">
                      {employees.findIndex(e => e.id === emp.id) + 1}
                    </td>
                    <td className="p-2 font-sans font-bold text-slate-900 sticky left-9 z-10 bg-white group-hover:bg-blue-50/60 border-r border-slate-200 whitespace-nowrap text-xs">
                      {emp.name}
                    </td>
                    <td className="p-2 text-center font-bold sticky left-[194px] z-10 bg-white group-hover:bg-blue-50/60 border-r border-slate-200 text-[11px]">
                      <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                        emp.roleCode === 'CT' || emp.roleCode === 'CP' ? 'bg-blue-100 text-blue-800' :
                        emp.roleCode === 'DT' ? 'bg-sky-100 text-sky-800' :
                        emp.roleCode === 'TĐ' ? 'bg-amber-100 text-amber-800' :
                        emp.roleCode === 'ĐN' ? 'bg-emerald-100 text-emerald-800' :
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {emp.roleCode}
                      </span>
                    </td>

                    {/* Days in Month: Sundays Highlighted with Red Background */}
                    {monthDays.map(d => {
                      const shift = empShifts[d.day] || 'OFF';
                      const label = SHIFT_LABELS[shift];

                      return (
                        <td
                          key={d.day}
                          onClick={() => setEditingCell({ 
                            empId: emp.id, 
                            empName: emp.name, 
                            day: d.day, 
                            dayName: d.dayName,
                            isSunday: d.isSunday,
                            currentShift: shift 
                          })}
                          className={`p-1 text-center cursor-pointer border-r transition ${
                            d.isSunday 
                              ? 'bg-rose-50/90 hover:bg-rose-100/90 border-r-rose-200 text-rose-900 font-bold' 
                              : 'border-slate-100 hover:bg-blue-100'
                          }`}
                          title={`Ngày ${d.day} (${d.dayName}): ${label?.name || shift} (Nhấn để đổi ca)`}
                        >
                          <span className={`inline-block min-w-[20px] px-1 py-0.5 rounded text-[11px] font-black ${
                            d.isSunday && shift === 'OFF' 
                              ? 'text-rose-500 font-bold' 
                              : (label?.color || 'text-slate-400')
                          }`}>
                            {shift === 'OFF' ? '-' : shift}
                          </span>
                        </td>
                      );
                    })}

                    {/* Summary Columns */}
                    <td className="p-2 text-center font-bold text-sky-700 bg-sky-50/50 border-r border-slate-200">{stats.congDT || ''}</td>
                    <td className="p-2 text-center font-bold text-amber-700 bg-amber-50/50 border-r border-slate-200">{stats.congTD || ''}</td>
                    <td className="p-2 text-center font-bold text-emerald-700 bg-emerald-50/50 border-r border-slate-200">{stats.congDN || ''}</td>
                    <td className="p-2 text-center font-bold text-purple-700 bg-purple-50/50 border-r border-slate-200">{stats.congTC || ''}</td>
                    <td className="p-2 text-center font-bold text-red-700 bg-red-50/50 border-r border-slate-200">{stats.congK3 || ''}</td>
                    <td className="p-2 text-center font-bold text-yellow-700 bg-yellow-50/50 border-r border-slate-200">{stats.congLePhep || ''}</td>
                    <td className="p-2 text-center font-bold text-pink-700 bg-pink-50/50 border-r border-slate-200">{stats.congCheDo || ''}</td>
                    <td className="p-2 text-center font-black text-white bg-blue-600">{stats.tongCong}</td>
                  </tr>
                );
              })}
            </tbody>

            {/* Daily Safety Sums (B1+T1, B2+T2, K1+K2+K3, Duy tu) */}
            <tfoot className="bg-slate-900 text-slate-200 font-mono text-xs border-t-2 border-slate-700 sticky bottom-0 z-20">
              {/* Row B1+T1 */}
              <tr className="border-b border-slate-800">
                <td colSpan={3} className="p-2.5 font-sans font-bold text-emerald-400 sticky left-0 bg-slate-900 z-30 border-r border-slate-800">
                  B1 + T1 (Ca Ngày)
                </td>
                {monthDays.map(d => {
                  const count = dailyAggregates.b1_t1[d.day] || 0;
                  const isOk = count === 5;
                  return (
                    <td
                      key={d.day}
                      className={`p-1 text-center font-bold border-r ${
                        d.isSunday 
                          ? (isOk ? 'bg-red-950/80 text-emerald-300 border-red-900' : 'bg-red-900 text-white font-black')
                          : (isOk ? 'text-emerald-400 border-slate-800' : 'bg-red-950 text-red-300 font-black border-slate-800')
                      }`}
                    >
                      {count}
                    </td>
                  );
                })}
                <td colSpan={7} className="p-1.5 text-center text-slate-400 bg-slate-950 border-r border-slate-800">Chuẩn: 5/ngày</td>
                <td className="p-1.5 text-center font-bold text-emerald-400 bg-slate-950">{monthDays.length * 5}</td>
              </tr>

              {/* Row B2+T2 */}
              <tr className="border-b border-slate-800">
                <td colSpan={3} className="p-2.5 font-sans font-bold text-indigo-400 sticky left-0 bg-slate-900 z-30 border-r border-slate-800">
                  B2 + T2 (Ca Đêm)
                </td>
                {monthDays.map(d => {
                  const count = dailyAggregates.b2_t2[d.day] || 0;
                  const isOk = count === 5;
                  return (
                    <td
                      key={d.day}
                      className={`p-1 text-center font-bold border-r ${
                        d.isSunday 
                          ? (isOk ? 'bg-red-950/80 text-indigo-300 border-red-900' : 'bg-red-900 text-white font-black')
                          : (isOk ? 'text-indigo-400 border-slate-800' : 'bg-red-950 text-red-300 font-black border-slate-800')
                      }`}
                    >
                      {count}
                    </td>
                  );
                })}
                <td colSpan={7} className="p-1.5 text-center text-slate-400 bg-slate-950 border-r border-slate-800">Chuẩn: 5/ngày</td>
                <td className="p-1.5 text-center font-bold text-indigo-400 bg-slate-950">{monthDays.length * 5}</td>
              </tr>

              {/* Row K1+K2+K3 */}
              <tr className="border-b border-slate-800">
                <td colSpan={3} className="p-2.5 font-sans font-bold text-amber-400 sticky left-0 bg-slate-900 z-30 border-r border-slate-800">
                  K1 + K2 + K3 (Tuần đường)
                </td>
                {monthDays.map(d => {
                  const count = dailyAggregates.k_shifts[d.day] || 0;
                  const isOk = count === 3;
                  return (
                    <td
                      key={d.day}
                      className={`p-1 text-center font-bold border-r ${
                        d.isSunday 
                          ? (isOk ? 'bg-red-950/80 text-amber-300 border-red-900' : 'bg-red-900 text-white font-black')
                          : (isOk ? 'text-amber-400 border-slate-800' : 'bg-red-950 text-red-300 font-black border-slate-800')
                      }`}
                    >
                      {count}
                    </td>
                  );
                })}
                <td colSpan={7} className="p-1.5 text-center text-slate-400 bg-slate-950 border-r border-slate-800">Chuẩn: 3/ngày</td>
                <td className="p-1.5 text-center font-bold text-amber-400 bg-slate-950">{monthDays.length * 3}</td>
              </tr>

              {/* Row TỔNG CÔNG DUY TU */}
              <tr className="border-b-2 border-slate-700 bg-slate-950">
                <td colSpan={3} className="p-2.5 font-sans font-bold text-sky-400 sticky left-0 bg-slate-900 z-30 border-r border-slate-800">
                  TỔNG CÔNG DUY TU
                </td>
                {monthDays.map(d => {
                  const count = dailyAggregates.duy_tu[d.day] || 0;
                  return (
                    <td 
                      key={d.day} 
                      className={`p-1 text-center font-bold text-sky-400 border-r ${d.isSunday ? 'bg-red-950/50 border-red-900' : 'border-slate-800'}`}
                    >
                      {count}
                    </td>
                  );
                })}
                <td colSpan={7} className="p-1.5 text-center text-slate-400 bg-slate-950 border-r border-slate-800">Tổng ngày công</td>
                <td className="p-1.5 text-center font-bold text-sky-400 bg-slate-950">{grandTotal.dt}</td>
              </tr>

              {/* GRAND SUMMARY ROW */}
              <tr className="bg-slate-950 text-white font-bold text-xs">
                <td colSpan={3} className="p-3 text-center font-sans uppercase tracking-wider sticky left-0 bg-slate-950 z-30 border-r border-slate-800">
                  TỔNG TOÀN CUNG
                </td>
                <td colSpan={monthDays.length} className="p-2.5 text-center text-slate-300 font-sans border-r border-slate-800">
                  Tổng hợp số công 28 CBCNV {formattedMonthLabel}
                </td>
                <td className="p-2.5 text-center text-sky-300 border-r border-slate-800">{grandTotal.dt}</td>
                <td className="p-2.5 text-center text-amber-300 border-r border-slate-800">{grandTotal.td}</td>
                <td className="p-2.5 text-center text-emerald-300 border-r border-slate-800">{grandTotal.dn}</td>
                <td className="p-2.5 text-center text-purple-300 border-r border-slate-800">{grandTotal.tc}</td>
                <td className="p-2.5 text-center text-red-300 border-r border-slate-800">{grandTotal.k3}</td>
                <td className="p-2.5 text-center text-yellow-300 border-r border-slate-800">{grandTotal.lePhep}</td>
                <td className="p-2.5 text-center text-pink-300 border-r border-slate-800">{grandTotal.cheDo}</td>
                <td className="p-2.5 text-center text-emerald-400 font-black text-sm">{grandTotal.tong}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Edit Shift Bento Modal */}
      {editingCell && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white border border-slate-200 w-full max-w-sm rounded-3xl p-6 space-y-4 shadow-2xl">
            <div>
              <h3 className="font-black text-slate-900 text-base tracking-tight">Chỉnh Sửa Ca Chấm Công</h3>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                {editingCell.empName} • Ngày {editingCell.day}/{String(currentMonth).padStart(2, '0')}/{currentYear}
                <span className={`ml-1 font-bold ${editingCell.isSunday ? 'text-red-600 font-black' : 'text-slate-700'}`}>
                  ({editingCell.dayName}{editingCell.isSunday ? ' - Chủ Nhật' : ''})
                </span>
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {(['1', 'K1', 'K2', 'K3', 'B1', 'B2', 'T1', 'T2', 'L', 'P', 'NS', 'Ô', 'H', 'TH', 'OFF'] as ShiftCode[]).map(s => {
                const isSelected = editingCell.currentShift === s;
                const info = SHIFT_LABELS[s];
                return (
                  <button
                    key={s}
                    onClick={() => {
                      onUpdateShift(editingCell.empId, editingCell.day, s);
                      setEditingCell(null);
                    }}
                    className={`p-2.5 rounded-2xl text-xs font-mono font-bold transition flex flex-col items-center justify-center border ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className={isSelected ? 'text-white' : (info?.color || 'text-slate-900')}>{s}</span>
                    <span className={`text-[9px] font-sans truncate max-w-full font-medium ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>
                      {info?.name.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setEditingCell(null)}
              className="w-full py-3 rounded-2xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold transition"
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
