import React, { useState, useEffect, useMemo } from 'react';
import { 
  Clock, Users, Radio, ShieldCheck, AlertTriangle, 
  Sun, Moon, CheckCircle2, XCircle, Search, Filter, 
  MapPin, Phone, RefreshCw, ChevronDown, ChevronUp, Play, Pause, FastForward
} from 'lucide-react';
import { Employee, ShiftCode } from '../types';
import { SHIFT_LABELS } from '../data/mockData';
import { checkEmployeeDutyStatus, DUTY_TIME_PRESETS, SHIFT_SCHEDULE_CONFIGS } from '../utils/dutyScheduleUtils';

interface LiveDutyTrackerProps {
  employees: Employee[];
  shifts: Record<string, Record<number, ShiftCode>>;
  selectedDay?: number;
  currentYear?: number;
  currentMonth?: number;
  onSelectEmployee?: (emp: Employee) => void;
}

export const LiveDutyTracker: React.FC<LiveDutyTrackerProps> = ({
  employees,
  shifts,
  selectedDay = 1,
  currentYear = 2026,
  currentMonth = 9,
  onSelectEmployee,
}) => {
  // Real-time clock vs simulated time
  const [useRealTime, setUseRealTime] = useState(true);
  const [realTime, setRealTime] = useState(new Date());
  const [simulatedMinutes, setSimulatedMinutes] = useState(8 * 60 + 30); // 08:30 default
  const [filterStatus, setFilterStatus] = useState<'ALL' | 'ON_DUTY' | 'OFF_DUTY'>('ALL');
  const [filterDept, setFilterDept] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showScheduleRules, setShowScheduleRules] = useState(false);

  // Update clock every second if realTime is active
  useEffect(() => {
    if (!useRealTime) return;
    const interval = setInterval(() => {
      setRealTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, [useRealTime]);

  // Current active hour and minute
  const activeHour = useRealTime ? realTime.getHours() : Math.floor(simulatedMinutes / 60);
  const activeMinute = useRealTime ? realTime.getMinutes() : simulatedMinutes % 60;
  const activeTimeStr = `${String(activeHour).padStart(2, '0')}:${String(activeMinute).padStart(2, '0')}`;

  // Evaluate duty for all employees on the selected day
  const analyzedRoster = useMemo(() => {
    return employees.map(emp => {
      const shiftCode = shifts[emp.id]?.[selectedDay] || 'OFF';
      const dutyInfo = checkEmployeeDutyStatus(shiftCode, activeHour, activeMinute);
      const label = SHIFT_LABELS[shiftCode];

      return {
        employee: emp,
        shiftCode,
        label,
        ...dutyInfo,
      };
    });
  }, [employees, shifts, selectedDay, activeHour, activeMinute]);

  // Filtered employees
  const filteredList = useMemo(() => {
    return analyzedRoster.filter(item => {
      const matchStatus = 
        filterStatus === 'ALL' ||
        (filterStatus === 'ON_DUTY' && item.isOnDuty) ||
        (filterStatus === 'OFF_DUTY' && !item.isOnDuty);

      const matchDept = filterDept === 'ALL' || item.employee.department === filterDept;

      const query = searchQuery.toLowerCase().trim();
      const matchSearch = 
        !query ||
        item.employee.name.toLowerCase().includes(query) ||
        item.employee.code.toLowerCase().includes(query) ||
        item.shiftCode.toLowerCase().includes(query) ||
        item.employee.workLocation.toLowerCase().includes(query);

      return matchStatus && matchDept && matchSearch;
    });
  }, [analyzedRoster, filterStatus, filterDept, searchQuery]);

  // Summary counts
  const onDutyCount = analyzedRoster.filter(r => r.isOnDuty).length;
  const offDutyCount = analyzedRoster.filter(r => !r.isOnDuty).length;

  // Breakdown by roles
  const onDutyGacChan = analyzedRoster.filter(r => r.isOnDuty && (r.shiftCode === 'B1' || r.shiftCode === 'B2')).length;
  const onDutyTuanDuong = analyzedRoster.filter(r => r.isOnDuty && ['K1', 'K2', 'K3'].includes(r.shiftCode)).length;
  const onDutyTuanCau = analyzedRoster.filter(r => r.isOnDuty && (r.shiftCode === 'T1' || r.shiftCode === 'T2')).length;
  const onDutyDuyTu = analyzedRoster.filter(r => r.isOnDuty && r.shiftCode === '1').length;

  return (
    <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-6 space-y-5 shadow-sm">
      {/* Tracker Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></div>
            <h2 className="font-black text-slate-900 text-base sm:text-lg tracking-tight">
              Giám Sát Nhân Sự Lên Ban & Xuống Ban Theo Thời Gian Thực
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200">
              Ngày {selectedDay}/{currentMonth}/{currentYear}
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Tự động kiểm tra ca trực, thời gian lên ban và xuống ban nghỉ của từng chức danh đường sắt.
          </p>
        </div>

        {/* Time Mode Controller */}
        <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-2xl border border-slate-200/90 shrink-0">
          <button
            onClick={() => setUseRealTime(true)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              useRealTime
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Giờ Thực Tế ({useRealTime ? realTime.toLocaleTimeString('vi-VN') : 'Hiện tại'})</span>
          </button>

          <button
            onClick={() => setUseRealTime(false)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              !useRealTime
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>Mô Phỏng Giờ ({activeTimeStr})</span>
          </button>
        </div>
      </div>

      {/* Simulated Time Slider Bar & Quick Presets (Shown when simulation is enabled) */}
      {!useRealTime && (
        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <span className="font-bold text-amber-900 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-600" />
              Kéo thanh chọn mốc giờ kiểm tra trạng thái Lên Ban / Xuống Ban:
            </span>
            <span className="font-mono font-black text-amber-950 bg-amber-200 px-3 py-1 rounded-xl text-sm border border-amber-300">
              {activeTimeStr} ({activeHour >= 18 || activeHour < 6 ? '🌙 Ban đêm' : '☀️ Ban ngày'})
            </span>
          </div>

          <input
            type="range"
            min={0}
            max={1439}
            step={5}
            value={simulatedMinutes}
            onChange={(e) => setSimulatedMinutes(Number(e.target.value))}
            className="w-full h-2 bg-amber-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
          />

          {/* Quick Preset Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
            <span className="text-[11px] font-bold text-amber-800 uppercase shrink-0 mr-1">Mốc chuẩn:</span>
            {DUTY_TIME_PRESETS.map((preset) => (
              <button
                key={preset.label}
                onClick={() => setSimulatedMinutes(preset.hour * 60 + preset.minute)}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap transition border ${
                  activeHour === preset.hour && activeMinute === preset.minute
                    ? 'bg-amber-600 text-white border-amber-700 shadow-sm'
                    : 'bg-white text-slate-700 border-amber-200 hover:bg-amber-100'
                }`}
                title={preset.desc}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Roster Live Gauges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Total On Duty */}
        <div 
          onClick={() => setFilterStatus(filterStatus === 'ON_DUTY' ? 'ALL' : 'ON_DUTY')}
          className={`p-4 rounded-2xl border transition cursor-pointer ${
            filterStatus === 'ON_DUTY' 
              ? 'bg-emerald-600 text-white border-emerald-700 shadow-md' 
              : 'bg-emerald-50 text-emerald-950 border-emerald-200 hover:bg-emerald-100/80'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
            <span>Đang Lên Ban</span>
            <CheckCircle2 className={`w-4 h-4 ${filterStatus === 'ON_DUTY' ? 'text-white' : 'text-emerald-600'}`} />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono mt-1">{onDutyCount}</div>
          <div className={`text-[11px] font-medium mt-0.5 ${filterStatus === 'ON_DUTY' ? 'text-emerald-100' : 'text-slate-500'}`}>
            Đang trực tại chốt/tuyến
          </div>
        </div>

        {/* Total Off Duty */}
        <div 
          onClick={() => setFilterStatus(filterStatus === 'OFF_DUTY' ? 'ALL' : 'OFF_DUTY')}
          className={`p-4 rounded-2xl border transition cursor-pointer ${
            filterStatus === 'OFF_DUTY' 
              ? 'bg-slate-800 text-white border-slate-900 shadow-md' 
              : 'bg-slate-50 text-slate-900 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
            <span>Xuống Ban Nghỉ</span>
            <XCircle className={`w-4 h-4 ${filterStatus === 'OFF_DUTY' ? 'text-white' : 'text-slate-500'}`} />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono mt-1">{offDutyCount}</div>
          <div className={`text-[11px] font-medium mt-0.5 ${filterStatus === 'OFF_DUTY' ? 'text-slate-300' : 'text-slate-500'}`}>
            Nghỉ giãn ca / ngoài giờ
          </div>
        </div>

        {/* Gác Chắn & Tuần Cầu Active */}
        <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-950">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
            <span>Gác Chắn & Cầu</span>
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono mt-1 text-indigo-700">
            {onDutyGacChan + onDutyTuanCau} <span className="text-xs font-sans font-bold text-slate-500">Chốt</span>
          </div>
          <div className="text-[11px] text-slate-500 font-medium mt-0.5">
            {activeHour >= 18 || activeHour < 6 ? 'Ca đêm (B2+T2)' : 'Ca ngày (B1+T1)'}
          </div>
        </div>

        {/* Tuần Tuyến & Duy Tu Active */}
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
            <span>Tuần Tuyến / Duy Tu</span>
            <Radio className="w-4 h-4 text-amber-600 animate-pulse" />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono mt-1 text-amber-700">
            {onDutyTuanDuong + onDutyDuyTu} <span className="text-xs font-sans font-bold text-slate-500">Người</span>
          </div>
          <div className="text-[11px] text-slate-500 font-medium mt-0.5">
            {onDutyTuanDuong} tuần ray + {onDutyDuyTu} duy tu
          </div>
        </div>
      </div>

      {/* Collapsible Shift Schedule Rule Matrix */}
      <div className="border border-slate-200 rounded-2xl overflow-hidden">
        <button
          onClick={() => setShowScheduleRules(!showScheduleRules)}
          className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-100 flex items-center justify-between text-xs font-bold text-slate-800 transition"
        >
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-600"></span>
            <span>Bảng Quy Định Khung Giờ Lên Ban & Xuống Ban Của Ngành Đường Sắt</span>
          </span>
          {showScheduleRules ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showScheduleRules && (
          <div className="p-4 bg-white space-y-3 text-xs border-t border-slate-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-sky-50 border border-sky-200">
                <div className="font-bold text-sky-900 flex items-center justify-between">
                  <span>Duy Tu (Ký tự 1)</span>
                  <span className="font-mono bg-sky-200 px-1.5 py-0.5 rounded text-[10px]">1</span>
                </div>
                <div className="mt-1 space-y-0.5 text-[11px] text-sky-950 font-medium">
                  <div>• Sáng: <strong>06h00 - 10h30</strong></div>
                  <div>• Chiều: <strong>13h30 - 17h00</strong></div>
                  <div className="text-slate-500 text-[10px] italic">• Ngoài 2 khung giờ trên: Xuống ban nghỉ.</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="font-bold text-emerald-900 flex items-center justify-between">
                  <span>Gác Chắn & Tuần Cầu Ngày</span>
                  <span className="font-mono bg-emerald-200 px-1.5 py-0.5 rounded text-[10px]">B1, T1</span>
                </div>
                <div className="mt-1 space-y-0.5 text-[11px] text-emerald-950 font-medium">
                  <div>• Thời gian: <strong>06h00 - 18h00</strong> (12h Ngày)</div>
                  <div className="text-slate-500 text-[10px] italic">• Còn lại: Xuống ban nghỉ.</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200">
                <div className="font-bold text-indigo-900 flex items-center justify-between">
                  <span>Gác Chắn & Tuần Cầu Đêm</span>
                  <span className="font-mono bg-indigo-200 px-1.5 py-0.5 rounded text-[10px]">B2, T2</span>
                </div>
                <div className="mt-1 space-y-0.5 text-[11px] text-indigo-950 font-medium">
                  <div>• Thời gian: <strong>18h01 - 05h59</strong> (12h Đêm)</div>
                  <div className="text-slate-500 text-[10px] italic">• Còn lại: Xuống ban nghỉ.</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                <div className="font-bold text-amber-900 flex items-center justify-between">
                  <span>Tuần Đường Ca 1</span>
                  <span className="font-mono bg-amber-200 px-1.5 py-0.5 rounded text-[10px]">K1</span>
                </div>
                <div className="mt-1 space-y-0.5 text-[11px] text-amber-950 font-medium">
                  <div>• Thời gian: <strong>05h20 - 13h00</strong> (Ca sáng)</div>
                  <div className="text-slate-500 text-[10px] italic">• Còn lại: Xuống ban nghỉ.</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-orange-50 border border-orange-200">
                <div className="font-bold text-orange-900 flex items-center justify-between">
                  <span>Tuần Đường Ca 2</span>
                  <span className="font-mono bg-orange-200 px-1.5 py-0.5 rounded text-[10px]">K2</span>
                </div>
                <div className="mt-1 space-y-0.5 text-[11px] text-orange-950 font-medium">
                  <div>• Thời gian: <strong>13h20 - 21h00</strong> (Ca chiều)</div>
                  <div className="text-slate-500 text-[10px] italic">• Còn lại: Xuống ban nghỉ.</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200">
                <div className="font-bold text-rose-900 flex items-center justify-between">
                  <span>Tuần Đường Ca 3 (Đêm)</span>
                  <span className="font-mono bg-rose-200 px-1.5 py-0.5 rounded text-[10px]">K3</span>
                </div>
                <div className="mt-1 space-y-0.5 text-[11px] text-rose-950 font-medium">
                  <div>• Thời gian: <strong>21h20 - 05h00</strong> (Ca đêm + Phụ cấp ca 3)</div>
                  <div className="text-slate-500 text-[10px] italic">• Còn lại: Xuống ban nghỉ.</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between pt-1">
        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
          <button
            onClick={() => setFilterStatus('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              filterStatus === 'ALL'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Tất Cả ({analyzedRoster.length})
          </button>
          <button
            onClick={() => setFilterStatus('ON_DUTY')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1 transition ${
              filterStatus === 'ON_DUTY'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            Đang Lên Ban ({onDutyCount})
          </button>
          <button
            onClick={() => setFilterStatus('OFF_DUTY')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              filterStatus === 'OFF_DUTY'
                ? 'bg-slate-700 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Xuống Ban Nghỉ ({offDutyCount})
          </button>
        </div>

        {/* Search Box */}
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Tìm tên, mã ca (1, B1, K1...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl pl-9 pr-3 py-1.5 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Roster Cards List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-1">
        {filteredList.map((item) => {
          const { employee, shiftCode, isOnDuty, statusText, timeSlotDescription, label, statusBadge } = item;

          return (
            <div
              key={employee.id}
              onClick={() => onSelectEmployee && onSelectEmployee(employee)}
              className={`p-3.5 rounded-2xl border transition flex flex-col justify-between space-y-2.5 cursor-pointer ${
                isOnDuty
                  ? 'bg-emerald-50/50 border-emerald-200/90 hover:bg-emerald-50 hover:border-emerald-300 shadow-sm'
                  : statusBadge === 'lunch_break'
                  ? 'bg-amber-50/40 border-amber-200/80 hover:bg-amber-50'
                  : 'bg-slate-50/70 border-slate-200/80 hover:bg-slate-100/80'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative shrink-0">
                    <img
                      src={employee.avatar}
                      alt={employee.name}
                      className="w-11 h-11 rounded-xl object-cover border border-slate-200 shadow-sm"
                    />
                    {isOnDuty ? (
                      <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></span>
                    ) : (
                      <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-slate-300 border-2 border-white rounded-full"></span>
                    )}
                  </div>

                  <div>
                    <div className="font-bold text-slate-900 text-xs sm:text-sm flex items-center gap-1.5">
                      <span>{employee.name}</span>
                      <span className="text-[10px] font-mono text-slate-500 font-normal">({employee.roleCode})</span>
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">{employee.roleTitle}</div>
                    <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5 truncate max-w-[200px]">
                      <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                      {employee.workLocation}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1">
                  <span className={`px-2.5 py-0.5 rounded-lg text-xs font-mono font-bold border shadow-sm ${label?.bg} ${label?.color}`}>
                    Ca {shiftCode}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 font-semibold">{employee.code}</span>
                </div>
              </div>

              {/* Status Banner */}
              <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between gap-2 text-xs flex-wrap">
                <div className="flex items-center gap-1.5">
                  {isOnDuty ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold text-[11px] shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                      ĐANG LÊN BAN
                    </span>
                  ) : statusBadge === 'lunch_break' ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-[11px]">
                      NGHỈ TRƯA (Duy tu)
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-200 text-slate-700 font-bold text-[11px]">
                      XUỐNG BAN NGHỈ
                    </span>
                  )}
                </div>

                <div className="text-[11px] font-medium text-slate-600 text-right">
                  {timeSlotDescription}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
