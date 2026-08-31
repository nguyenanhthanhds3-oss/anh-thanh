import { Employee, ShiftCode } from '../types';
import { INITIAL_SHIFTS_RAW } from '../data/mockData';

export interface MonthOption {
  year: number;
  month: number; // 1-12
  label: string; // e.g. "Tháng 09/2026"
  isCurrent?: boolean;
}

export const AVAILABLE_MONTHS: MonthOption[] = [
  { year: 2026, month: 9, label: 'Tháng 09/2026', isCurrent: true },
  { year: 2026, month: 10, label: 'Tháng 10/2026' },
  { year: 2026, month: 11, label: 'Tháng 11/2026' },
  { year: 2026, month: 12, label: 'Tháng 12/2026' },
  { year: 2027, month: 1, label: 'Tháng 01/2027' },
  { year: 2027, month: 2, label: 'Tháng 02/2027' },
  { year: 2027, month: 3, label: 'Tháng 03/2027' },
  { year: 2027, month: 4, label: 'Tháng 04/2027' },
  { year: 2027, month: 5, label: 'Tháng 05/2027' },
  { year: 2027, month: 6, label: 'Tháng 06/2027' },
];

/**
 * Returns total days in a given year and month (1-12)
 */
export function getDaysCountInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

/**
 * Returns day details including whether it is Sunday (Chủ Nhật)
 */
export function getDayDetails(year: number, month: number, day: number) {
  const date = new Date(year, month - 1, day);
  const dayOfWeek = date.getDay(); // 0 is Sunday, 1 is Monday, ... 6 is Saturday
  const isSunday = dayOfWeek === 0;
  
  const dayNameMap = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const dayFullNameMap = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

  return {
    day,
    dayOfWeek,
    dayName: dayNameMap[dayOfWeek],
    dayFullName: dayFullNameMap[dayOfWeek],
    isSunday,
    dateString: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
    displayDate: `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`,
  };
}

/**
 * Generates an array of all days in the given month with Sunday detection
 */
export function getAllDaysInMonth(year: number, month: number) {
  const count = getDaysCountInMonth(year, month);
  return Array.from({ length: count }, (_, i) => getDayDetails(year, month, i + 1));
}

/**
 * Generates an authentic railway schedule for all 28 staff for a given month
 */
export function generateScheduleForMonth(
  year: number,
  month: number,
  employees: Employee[]
): Record<string, Record<number, ShiftCode>> {
  // If September 2026, return the exact historical data
  if (year === 2026 && month === 9) {
    return INITIAL_SHIFTS_RAW;
  }

  const daysCount = getDaysCountInMonth(year, month);
  const shifts: Record<string, Record<number, ShiftCode>> = {};

  employees.forEach((emp, empIdx) => {
    shifts[emp.id] = {};

    for (let day = 1; day <= daysCount; day++) {
      const { isSunday, dayOfWeek } = getDayDetails(year, month, day);

      // 1. Duy Tu & Lãnh Đạo Cung (CT, CP, DT: 9 nhân sự)
      if (['CT', 'CP', 'DT'].includes(emp.roleCode)) {
        // Special national holidays in Vietnam
        const isNewYearJan1 = month === 1 && day === 1;
        const isLunarNewYear = month === 2 && (day >= 6 && day <= 10);
        const isHungKings = month === 4 && day === 16;
        const isReunification = month === 4 && day === 30;
        const isLaborDay = month === 5 && day === 1;
        const isNationalDay = month === 9 && (day === 1 || day === 2);

        if (isNewYearJan1 || isLunarNewYear || isHungKings || isReunification || isLaborDay || isNationalDay) {
          shifts[emp.id][day] = 'L';
        } else if (isSunday) {
          // Sunday off for administrative & track maintenance staff
          shifts[emp.id][day] = 'OFF';
        } else {
          // Monday to Saturday: regular maintenance shift (1)
          // Occasional 1 employee covers a patrol or bridge shift if needed
          if (emp.roleCode === 'DT' && emp.id === 'emp-03' && day === 15) {
            shifts[emp.id][day] = 'K1';
          } else if (emp.roleCode === 'DT' && emp.id === 'emp-04' && day === 20) {
            shifts[emp.id][day] = 'T2';
          } else {
            shifts[emp.id][day] = '1';
          }
        }
      }

      // 2. Tuần Đường (TĐ: 4 nhân sự emp-10, emp-11, emp-12, emp-13)
      // 3 ca 4 kíp (K1: 06h-14h, K2: 14h-22h, K3: 22h-06h đêm, OFF)
      else if (emp.roleCode === 'TĐ') {
        const tdIndex = ['emp-10', 'emp-11', 'emp-12', 'emp-13'].indexOf(emp.id);
        const pattern: ShiftCode[] = ['K1', 'K2', 'K3', 'OFF'];
        // Offset so each day has exactly one K1, one K2, one K3
        const shiftIndex = (day + (tdIndex >= 0 ? tdIndex : empIdx) * 3) % 4;
        shifts[emp.id][day] = pattern[shiftIndex];
      }

      // 3. Gác Đường Ngang (ĐN: 12 nhân sự emp-14 -> emp-25)
      // 2 ca 12h (B1: ngày 06h-18h, B2: đêm 18h-06h, OFF, OFF)
      else if (emp.roleCode === 'ĐN') {
        if (emp.id === 'emp-22') {
          // Employee on maternity leave
          shifts[emp.id][day] = 'NS';
        } else {
          const dnList = [
            'emp-14', 'emp-15', 'emp-16', 'emp-17', 'emp-18', 'emp-19',
            'emp-20', 'emp-21', 'emp-23', 'emp-24', 'emp-25'
          ];
          const dnIndex = dnList.indexOf(emp.id);
          const pattern: ShiftCode[] = ['B1', 'B2', 'OFF', 'OFF'];
          const offset = dnIndex >= 0 ? dnIndex : empIdx;
          const shiftIndex = (day + offset) % 4;
          shifts[emp.id][day] = pattern[shiftIndex];
        }
      }

      // 4. Tuần Cầu (TC: 3 nhân sự emp-26, emp-27, emp-28)
      // 2 ca 12h (T1: ngày 06h-18h, T2: đêm 18h-06h, OFF)
      else if (emp.roleCode === 'TC') {
        const tcIndex = ['emp-26', 'emp-27', 'emp-28'].indexOf(emp.id);
        const pattern: ShiftCode[] = ['T1', 'T2', 'OFF'];
        const offset = tcIndex >= 0 ? tcIndex : empIdx;
        const shiftIndex = (day + offset) % 3;
        shifts[emp.id][day] = pattern[shiftIndex];
      }
    }
  });

  return shifts;
}
