/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  INITIAL_EMPLOYEES, INITIAL_SHIFTS_RAW, SAMPLE_SWAPS, SAMPLE_LEAVES, 
  calculateRowStats 
} from './data/mockData';
import { Employee, ShiftCode, ShiftSwapRequest, LeaveRequest, CheckInLog } from './types';
import { generateScheduleForMonth, AVAILABLE_MONTHS, getDaysCountInMonth } from './utils/calendarUtils';
import { MobileSimulator } from './components/MobileSimulator';
import { HomeTab } from './components/HomeTab';
import { TimesheetTab } from './components/TimesheetTab';
import { SchedulerTab } from './components/SchedulerTab';
import { StaffTab } from './components/StaffTab';
import { RequestsTab } from './components/RequestsTab';
import { ReportsTab } from './components/ReportsTab';
import { AnalysisDoc } from './components/AnalysisDoc';
import { GpsCheckinModal } from './components/GpsCheckinModal';
import { ShiftSwapModal } from './components/ShiftSwapModal';
import { GoogleSheetsSyncModal } from './components/GoogleSheetsSyncModal';

export default function App() {
  // Load employees from localStorage if available
  const [employees, setEmployees] = useState<Employee[]>(() => {
    try {
      const saved = localStorage.getItem('railhr_employees');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to load employees from storage', e);
    }
    return INITIAL_EMPLOYEES;
  });

  // Save employees to localStorage
  const saveEmployees = (newEmployees: Employee[]) => {
    setEmployees(newEmployees);
    try {
      localStorage.setItem('railhr_employees', JSON.stringify(newEmployees));
    } catch (e) {
      console.error('Failed to save employees to storage', e);
    }
  };

  const handleUpdateEmployee = (updatedEmp: Employee) => {
    const updatedList = employees.map(emp => emp.id === updatedEmp.id ? updatedEmp : emp);
    saveEmployees(updatedList);
    if (currentEmployee.id === updatedEmp.id) {
      setCurrentEmployee(updatedEmp);
    }
  };

  const handleAddEmployee = (newEmp: Employee) => {
    const updatedList = [...employees, newEmp];
    saveEmployees(updatedList);
  };

  const handleDeleteEmployee = (empId: string) => {
    const updatedList = employees.filter(emp => emp.id !== empId);
    saveEmployees(updatedList);
    if (currentEmployee.id === empId && updatedList.length > 0) {
      setCurrentEmployee(updatedList[0]);
    }
  };

  const handleResetEmployees = () => {
    if (confirm('Khôi phục danh sách về 28 nhân sự mặc định của Cung Long Đại?')) {
      saveEmployees(INITIAL_EMPLOYEES);
      const found = INITIAL_EMPLOYEES.find(e => e.id === currentEmployee.id) || INITIAL_EMPLOYEES[0];
      setCurrentEmployee(found);
    }
  };
  
  // Year and Month state (Default to September 2026)
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const [currentMonth, setCurrentMonth] = useState<number>(9);

  // Month-indexed shift dictionary: key is "YYYY-MM"
  const [shiftsByMonth, setShiftsByMonth] = useState<Record<string, Record<string, Record<number, ShiftCode>>>>({
    '2026-09': INITIAL_SHIFTS_RAW,
  });

  const monthKey = `${currentYear}-${String(currentMonth).padStart(2, '0')}`;

  // Current active month's shifts
  const currentShifts = useMemo(() => {
    if (shiftsByMonth[monthKey]) {
      return shiftsByMonth[monthKey];
    }
    // Lazy generate if not yet initialized
    return generateScheduleForMonth(currentYear, currentMonth, employees);
  }, [shiftsByMonth, monthKey, currentYear, currentMonth, employees]);

  const [swapRequests, setSwapRequests] = useState<ShiftSwapRequest[]>(SAMPLE_SWAPS);
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(SAMPLE_LEAVES);
  const [currentEmployee, setCurrentEmployee] = useState<Employee>(INITIAL_EMPLOYEES[0]); // Nguyễn Anh Thành (CT)
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isMobileDeviceFrame, setIsMobileDeviceFrame] = useState<boolean>(true);

  // Modals
  const [isGpsModalOpen, setIsGpsModalOpen] = useState<boolean>(false);
  const [isSwapModalOpen, setIsSwapModalOpen] = useState<boolean>(false);
  const [isGoogleSheetsModalOpen, setIsGoogleSheetsModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleApplySyncedShifts = (newShifts: Record<string, Record<number, ShiftCode>>, message: string) => {
    setShiftsByMonth(prev => ({
      ...prev,
      [monthKey]: newShifts,
    }));
    try {
      localStorage.setItem(`railhr_shifts_${monthKey}`, JSON.stringify(newShifts));
    } catch (e) {
      console.error(e);
    }
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 5000);
  };

  // Recent Checkin Logs
  const [checkInLogs, setCheckInLogs] = useState<CheckInLog[]>([
    {
      id: 'log-01',
      employeeId: 'emp-01',
      employeeName: 'Nguyễn Anh Thành',
      shiftCode: '1',
      timestamp: '2026-09-03 07:05:12',
      locationName: 'Cung Long Đại (Trụ sở)',
      coords: { lat: 17.3824, lng: 106.6341 },
      distanceToPostMeters: 18,
      status: 'on_time',
      deviceInfo: 'Samsung Galaxy A54 (Android 14)',
    },
    {
      id: 'log-02',
      employeeId: 'emp-10',
      employeeName: 'Võ Văn Dũng',
      shiftCode: 'K1',
      timestamp: '2026-09-03 05:52:40',
      locationName: 'Tuyến Tuần Km625 - Km635',
      coords: { lat: 17.3850, lng: 106.6360 },
      distanceToPostMeters: 32,
      status: 'on_time',
      deviceInfo: 'iPhone 13 (iOS 17.5)',
    }
  ]);

  // Today's shift for current employee (Day 3 of currently selected month)
  const todayDayOfMonth = 3;
  const todayShift: ShiftCode = currentShifts[currentEmployee.id]?.[todayDayOfMonth] || '1';

  // Handle month change
  const handleMonthChange = (year: number, month: number) => {
    setCurrentYear(year);
    setCurrentMonth(month);
    const key = `${year}-${String(month).padStart(2, '0')}`;
    if (!shiftsByMonth[key]) {
      const generated = generateScheduleForMonth(year, month, employees);
      setShiftsByMonth(prev => ({
        ...prev,
        [key]: generated,
      }));
    }
  };

  // Shift update handler for currently active month
  const handleUpdateShift = (employeeId: string, day: number, newShift: ShiftCode) => {
    setShiftsByMonth(prev => {
      const activeMonthShifts = prev[monthKey] || generateScheduleForMonth(currentYear, currentMonth, employees);
      return {
        ...prev,
        [monthKey]: {
          ...activeMonthShifts,
          [employeeId]: {
            ...(activeMonthShifts[employeeId] || {}),
            [day]: newShift,
          }
        }
      };
    });
  };

  const handleResetToOriginal = () => {
    const generated = generateScheduleForMonth(currentYear, currentMonth, employees);
    setShiftsByMonth(prev => ({
      ...prev,
      [monthKey]: generated,
    }));
  };

  const handleAutoGenerateSchedule = () => {
    const generated = generateScheduleForMonth(currentYear, currentMonth, employees);
    setShiftsByMonth(prev => ({
      ...prev,
      [monthKey]: generated,
    }));
  };

  const handleSubmitSwap = (req: Omit<ShiftSwapRequest, 'id' | 'createdAt' | 'status'>) => {
    const newReq: ShiftSwapRequest = {
      ...req,
      id: `swap-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
    };
    setSwapRequests(prev => [newReq, ...prev]);
  };

  const handleApproveSwap = (id: string) => {
    const found = swapRequests.find(r => r.id === id);
    if (!found) return;

    // Apply shift swap on the target day if applicable
    const dayNumber = parseInt(found.date.split('-')[2], 10) || 18;
    handleUpdateShift(found.requesterId, dayNumber, found.targetShift);
    handleUpdateShift(found.targetId, dayNumber, found.originalShift);

    setSwapRequests(prev =>
      prev.map(r => r.id === id ? { ...r, status: 'approved' } : r)
    );
  };

  const handleRejectSwap = (id: string) => {
    setSwapRequests(prev =>
      prev.map(r => r.id === id ? { ...r, status: 'rejected' } : r)
    );
  };

  const handleApproveLeave = (id: string) => {
    const found = leaveRequests.find(l => l.id === id);
    if (found) {
      const fromDay = parseInt(found.fromDate.split('-')[2], 10) || 1;
      const toDay = parseInt(found.toDate.split('-')[2], 10) || fromDay + found.daysCount - 1;
      const daysCount = getDaysCountInMonth(currentYear, currentMonth);
      
      for (let d = Math.max(1, fromDay); d <= Math.min(daysCount, toDay); d++) {
        handleUpdateShift(found.employeeId, d, found.type);
      }
    }

    setLeaveRequests(prev =>
      prev.map(l => l.id === id ? { ...l, status: 'approved' } : l)
    );
  };

  const handleRejectLeave = (id: string) => {
    setLeaveRequests(prev =>
      prev.map(l => l.id === id ? { ...l, status: 'rejected' } : l)
    );
  };

  const handleSuccessCheckIn = (postName: string, shift: ShiftCode) => {
    const newLog: CheckInLog = {
      id: `log-${Date.now()}`,
      employeeId: currentEmployee.id,
      employeeName: currentEmployee.name,
      shiftCode: shift,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      locationName: postName,
      coords: { lat: 17.3824, lng: 106.6341 },
      distanceToPostMeters: 24,
      status: 'on_time',
      deviceInfo: 'Smartphone Device',
    };
    setCheckInLogs(prev => [...prev, newLog]);
    handleUpdateShift(currentEmployee.id, todayDayOfMonth, shift);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans relative">
      {/* Toast notification banner */}
      {toastMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-emerald-600 text-white font-bold text-xs sm:text-sm shadow-2xl border border-emerald-400 flex items-center gap-2.5 animate-in fade-in slide-in-from-top-4 duration-300">
          <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span>
          <span>{toastMessage}</span>
        </div>
      )}

      <MobileSimulator
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
        currentEmployee={currentEmployee}
        allEmployees={employees}
        onSelectEmployee={(emp) => setCurrentEmployee(emp)}
        isMobileDeviceFrame={isMobileDeviceFrame}
        onToggleDeviceFrame={() => setIsMobileDeviceFrame(!isMobileDeviceFrame)}
        onOpenAnalysis={() => setActiveTab('analysis')}
        onOpenGoogleSheetsSync={() => setIsGoogleSheetsModalOpen(true)}
        currentYear={currentYear}
        currentMonth={currentMonth}
        onMonthChange={handleMonthChange}
      >
        {activeTab === 'home' && (
          <HomeTab
            currentEmployee={currentEmployee}
            employees={employees}
            shifts={currentShifts}
            onSelectEmployee={(emp) => setCurrentEmployee(emp)}
            onOpenGpsModal={() => setIsGpsModalOpen(true)}
            onOpenSwapModal={() => setIsSwapModalOpen(true)}
            onOpenGoogleSheetsSync={() => setIsGoogleSheetsModalOpen(true)}
            onNavigateToTab={(tab) => setActiveTab(tab)}
            todayShift={todayShift}
            onQuickCheckIn={(shift) => handleSuccessCheckIn('Cung Long Đại', shift)}
            checkInLogs={checkInLogs}
            currentYear={currentYear}
            currentMonth={currentMonth}
          />
        )}

        {activeTab === 'timesheet' && (
          <TimesheetTab
            employees={employees}
            shifts={currentShifts}
            onUpdateShift={handleUpdateShift}
            onResetToOriginal={handleResetToOriginal}
            onOpenGoogleSheetsSync={() => setIsGoogleSheetsModalOpen(true)}
            currentYear={currentYear}
            currentMonth={currentMonth}
            onMonthChange={handleMonthChange}
          />
        )}

        {activeTab === 'scheduler' && (
          <SchedulerTab
            employees={employees}
            shifts={currentShifts}
            onAutoGenerateSchedule={handleAutoGenerateSchedule}
            onNavigateToTab={(tab) => setActiveTab(tab)}
            currentYear={currentYear}
            currentMonth={currentMonth}
            onMonthChange={handleMonthChange}
          />
        )}

        {activeTab === 'staff' && (
          <StaffTab
            employees={employees}
            onSelectEmployee={(emp) => setCurrentEmployee(emp)}
            onUpdateEmployee={handleUpdateEmployee}
            onAddEmployee={handleAddEmployee}
            onDeleteEmployee={handleDeleteEmployee}
            onResetEmployees={handleResetEmployees}
          />
        )}

        {activeTab === 'requests' && (
          <RequestsTab
            swapRequests={swapRequests}
            leaveRequests={leaveRequests}
            onApproveSwap={handleApproveSwap}
            onRejectSwap={handleRejectSwap}
            onApproveLeave={handleApproveLeave}
            onRejectLeave={handleRejectLeave}
            onOpenSwapModal={() => setIsSwapModalOpen(true)}
          />
        )}

        {activeTab === 'reports' && (
          <ReportsTab
            employees={employees}
            shifts={currentShifts}
            currentYear={currentYear}
            currentMonth={currentMonth}
            onMonthChange={handleMonthChange}
          />
        )}

        {activeTab === 'analysis' && (
          <AnalysisDoc />
        )}
      </MobileSimulator>

      {/* GPS Modal */}
      <GpsCheckinModal
        isOpen={isGpsModalOpen}
        onClose={() => setIsGpsModalOpen(false)}
        currentEmployeeName={currentEmployee.name}
        currentRoleCode={currentEmployee.roleCode}
        onSuccessCheckIn={handleSuccessCheckIn}
      />

      {/* Swap Shift Modal */}
      <ShiftSwapModal
        isOpen={isSwapModalOpen}
        onClose={() => setIsSwapModalOpen(false)}
        employees={employees}
        currentEmployee={currentEmployee}
        onSubmitSwap={handleSubmitSwap}
      />

      {/* Google Sheets Synchronization Modal */}
      <GoogleSheetsSyncModal
        isOpen={isGoogleSheetsModalOpen}
        onClose={() => setIsGoogleSheetsModalOpen(false)}
        employees={employees}
        shifts={currentShifts}
        onApplySyncedShifts={handleApplySyncedShifts}
      />
    </div>
  );
}
