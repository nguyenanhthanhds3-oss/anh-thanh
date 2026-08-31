import { ShiftCode } from '../types';

export interface ShiftTimeConfig {
  code: ShiftCode;
  name: string;
  short: string;
  timeRange: string;
  color: string;
  bg: string;
  border: string;
  category: 'duytu' | 'gacchan' | 'tuanduong' | 'tuancau' | 'nghi';
}

export const SHIFT_SCHEDULE_CONFIGS: Record<ShiftCode, {
  name: string;
  timeDescription: string;
  timeSlots: Array<{ startHour: number; startMin: number; endHour: number; endMin: number; label: string }>;
  isOvernight?: boolean;
}> = {
  '1': {
    name: 'Duy tu ngày (Công 1)',
    timeDescription: 'Sáng: 06h00-10h30 | Chiều: 13h30-17h00',
    timeSlots: [
      { startHour: 6, startMin: 0, endHour: 10, endMin: 30, label: 'Ca sáng (06h00 - 10h30)' },
      { startHour: 13, startMin: 30, endHour: 17, endMin: 0, label: 'Ca chiều (13h30 - 17h00)' },
    ],
  },
  'B1': {
    name: 'Gác chắn Ngày (B1)',
    timeDescription: '06h00 - 18h00 (12h ban ngày)',
    timeSlots: [
      { startHour: 6, startMin: 0, endHour: 18, endMin: 0, label: 'Ca ngày (06h00 - 18h00)' },
    ],
  },
  'T1': {
    name: 'Tuần cầu Ngày (T1)',
    timeDescription: '06h00 - 18h00 (12h ban ngày)',
    timeSlots: [
      { startHour: 6, startMin: 0, endHour: 18, endMin: 0, label: 'Ca ngày (06h00 - 18h00)' },
    ],
  },
  'B2': {
    name: 'Gác chắn Đêm (B2)',
    timeDescription: '18h01 - 05h59 (12h ban đêm)',
    timeSlots: [
      { startHour: 18, startMin: 1, endHour: 5, endMin: 59, label: 'Ca đêm (18h01 - 05h59 hôm sau)' },
    ],
    isOvernight: true,
  },
  'T2': {
    name: 'Tuần cầu Đêm (T2)',
    timeDescription: '18h01 - 05h59 (12h ban đêm)',
    timeSlots: [
      { startHour: 18, startMin: 1, endHour: 5, endMin: 59, label: 'Ca đêm (18h01 - 05h59 hôm sau)' },
    ],
    isOvernight: true,
  },
  'K1': {
    name: 'Tuần đường Ca 1 (K1)',
    timeDescription: '05h20 - 13h00 (Ca sáng)',
    timeSlots: [
      { startHour: 5, startMin: 20, endHour: 13, endMin: 0, label: 'Ca 1 (05h20 - 13h00)' },
    ],
  },
  'K2': {
    name: 'Tuần đường Ca 2 (K2)',
    timeDescription: '13h20 - 21h00 (Ca chiều)',
    timeSlots: [
      { startHour: 13, startMin: 20, endHour: 21, endMin: 0, label: 'Ca 2 (13h20 - 21h00)' },
    ],
  },
  'K3': {
    name: 'Tuần đường Ca 3 (K3 - Đêm)',
    timeDescription: '21h20 - 05h00 (Ca đêm + Phụ cấp ca 3)',
    timeSlots: [
      { startHour: 21, startMin: 20, endHour: 5, endMin: 0, label: 'Ca 3 (21h20 - 05h00 hôm sau)' },
    ],
    isOvernight: true,
  },
  'L': { name: 'Nghỉ Lễ / Tết', timeDescription: 'Nghỉ Lễ Quốc Khánh', timeSlots: [] },
  'P': { name: 'Nghỉ Phép Năm', timeDescription: 'Nghỉ phép chế độ', timeSlots: [] },
  'NS': { name: 'Nghỉ Thai Sản', timeDescription: 'Nghỉ theo chế độ BHXH', timeSlots: [] },
  'Ô': { name: 'Nghỉ Ốm', timeDescription: 'Nghỉ ốm có chỉ định y tế', timeSlots: [] },
  'H': { name: 'Nghỉ Họp / Việc Riêng', timeDescription: 'Nghỉ họp / giải quyết việc riêng', timeSlots: [] },
  'TH': { name: 'Tập Huấn', timeDescription: 'Học nghiệp vụ an toàn', timeSlots: [] },
  'OFF': { name: 'Nghỉ Giãn Ca', timeDescription: 'Nghỉ bù luân phiên', timeSlots: [] },
};

/**
 * Checks whether an employee with a given shift code is ON DUTY (Lên ban) at a specific time (hours, minutes)
 */
export function checkEmployeeDutyStatus(shift: ShiftCode, hour: number, minute: number): {
  isOnDuty: boolean;
  statusText: string;
  statusBadge: 'on_duty' | 'off_duty' | 'lunch_break';
  timeSlotDescription: string;
  shiftName: string;
} {
  const currentTotalMinutes = hour * 60 + minute;
  const config = SHIFT_SCHEDULE_CONFIGS[shift];

  if (!config) {
    return {
      isOnDuty: false,
      statusText: 'Xuống ban nghỉ',
      statusBadge: 'off_duty',
      timeSlotDescription: 'Không có ca trực',
      shiftName: shift,
    };
  }

  // 1. Duy Tu (Shift '1'): Sáng 06h00-10h30 (360..630) & Chiều 13h30-17h00 (810..1020)
  if (shift === '1') {
    const isMorning = currentTotalMinutes >= 360 && currentTotalMinutes <= 630; // 06:00 - 10:30
    const isAfternoon = currentTotalMinutes >= 810 && currentTotalMinutes <= 1020; // 13:30 - 17:00
    const isLunchBreak = currentTotalMinutes > 630 && currentTotalMinutes < 810; // 10:31 - 13:29

    if (isMorning) {
      return {
        isOnDuty: true,
        statusText: 'Đang Lên Ban (Ca Sáng Duy Tu)',
        statusBadge: 'on_duty',
        timeSlotDescription: '06h00 - 10h30',
        shiftName: 'Duy tu đường sắt',
      };
    }
    if (isAfternoon) {
      return {
        isOnDuty: true,
        statusText: 'Đang Lên Ban (Ca Chiều Duy Tu)',
        statusBadge: 'on_duty',
        timeSlotDescription: '13h30 - 17h00',
        shiftName: 'Duy tu đường sắt',
      };
    }
    if (isLunchBreak) {
      return {
        isOnDuty: false,
        statusText: 'Xuống ban nghỉ trưa (Giữa 2 ca)',
        statusBadge: 'lunch_break',
        timeSlotDescription: 'Nghỉ trưa (Vào ca chiều lúc 13h30)',
        shiftName: 'Duy tu đường sắt',
      };
    }

    return {
      isOnDuty: false,
      statusText: 'Xuống ban nghỉ',
      statusBadge: 'off_duty',
      timeSlotDescription: 'Ngoài giờ duy tu (06h-10h30 & 13h30-17h)',
      shiftName: 'Duy tu đường sắt',
    };
  }

  // 2. Gác chắn B1 & Tuần cầu T1: 06h00 - 18h00 (360..1080)
  if (shift === 'B1' || shift === 'T1') {
    const isOn = currentTotalMinutes >= 360 && currentTotalMinutes <= 1080;
    if (isOn) {
      return {
        isOnDuty: true,
        statusText: `Đang Lên Ban (${shift === 'B1' ? 'Gác Chắn' : 'Tuần Cầu'} Ngày)`,
        statusBadge: 'on_duty',
        timeSlotDescription: '06h00 - 18h00 (12h Ngày)',
        shiftName: shift === 'B1' ? 'Gác đường ngang B1' : 'Tuần cầu Long Đại T1',
      };
    }
    return {
      isOnDuty: false,
      statusText: 'Xuống ban nghỉ',
      statusBadge: 'off_duty',
      timeSlotDescription: 'Hết ca trực ngày (18h00 giao ca)',
      shiftName: shift === 'B1' ? 'Gác đường ngang B1' : 'Tuần cầu Long Đại T1',
    };
  }

  // 3. Gác chắn B2 & Tuần cầu T2: 18h01 - 05h59 (>=1081 hoặc <= 359)
  if (shift === 'B2' || shift === 'T2') {
    const isOn = currentTotalMinutes >= 1081 || currentTotalMinutes <= 359; // 18:01 to 05:59
    if (isOn) {
      return {
        isOnDuty: true,
        statusText: `Đang Lên Ban (${shift === 'B2' ? 'Gác Chắn' : 'Tuần Cầu'} Đêm)`,
        statusBadge: 'on_duty',
        timeSlotDescription: '18h01 - 05h59 (12h Đêm)',
        shiftName: shift === 'B2' ? 'Gác đường ngang B2' : 'Tuần cầu Long Đại T2',
      };
    }
    return {
      isOnDuty: false,
      statusText: 'Xuống ban nghỉ',
      statusBadge: 'off_duty',
      timeSlotDescription: 'Nghỉ ban ngày (Lên ca lúc 18h01)',
      shiftName: shift === 'B2' ? 'Gác đường ngang B2' : 'Tuần cầu Long Đại T2',
    };
  }

  // 4. Tuần đường K1: 05h20 - 13h00 (320..780)
  if (shift === 'K1') {
    const isOn = currentTotalMinutes >= 320 && currentTotalMinutes <= 780;
    if (isOn) {
      return {
        isOnDuty: true,
        statusText: 'Đang Lên Ban (Tuần Đường Ca 1)',
        statusBadge: 'on_duty',
        timeSlotDescription: '05h20 - 13h00 (Ca sáng)',
        shiftName: 'Tuần đường K1',
      };
    }
    return {
      isOnDuty: false,
      statusText: 'Xuống ban nghỉ',
      statusBadge: 'off_duty',
      timeSlotDescription: 'Ngoài khung giờ 05h20 - 13h00',
      shiftName: 'Tuần đường K1',
    };
  }

  // 5. Tuần đường K2: 13h20 - 21h00 (800..1260)
  if (shift === 'K2') {
    const isOn = currentTotalMinutes >= 800 && currentTotalMinutes <= 1260;
    if (isOn) {
      return {
        isOnDuty: true,
        statusText: 'Đang Lên Ban (Tuần Đường Ca 2)',
        statusBadge: 'on_duty',
        timeSlotDescription: '13h20 - 21h00 (Ca chiều)',
        shiftName: 'Tuần đường K2',
      };
    }
    return {
      isOnDuty: false,
      statusText: 'Xuống ban nghỉ',
      statusBadge: 'off_duty',
      timeSlotDescription: 'Ngoài khung giờ 13h20 - 21h00',
      shiftName: 'Tuần đường K2',
    };
  }

  // 6. Tuần đường K3: 21h20 - 05h00 (>= 1280 hoặc <= 300)
  if (shift === 'K3') {
    const isOn = currentTotalMinutes >= 1280 || currentTotalMinutes <= 300;
    if (isOn) {
      return {
        isOnDuty: true,
        statusText: 'Đang Lên Ban (Tuần Đường Ca 3 - Đêm)',
        statusBadge: 'on_duty',
        timeSlotDescription: '21h20 - 05h00 (Ca đêm)',
        shiftName: 'Tuần đường K3 (+ Phụ cấp ca 3)',
      };
    }
    return {
      isOnDuty: false,
      statusText: 'Xuống ban nghỉ',
      statusBadge: 'off_duty',
      timeSlotDescription: 'Nghỉ ban ngày (Lên ca lúc 21h20)',
      shiftName: 'Tuần đường K3',
    };
  }

  // 7. Các chế độ nghỉ khác (OFF, L, P, NS, Ô, H, TH...)
  return {
    isOnDuty: false,
    statusText: 'Xuống ban nghỉ chế độ',
    statusBadge: 'off_duty',
    timeSlotDescription: config.timeDescription,
    shiftName: config.name,
  };
}

/**
 * Standard preset times for testing shift transitions
 */
export const DUTY_TIME_PRESETS = [
  { label: '07:00 (Sáng)', hour: 7, minute: 0, desc: 'Duy tu (1), B1/T1 ngày, K1 tuần đường sáng' },
  { label: '11:30 (Trưa)', hour: 11, minute: 30, desc: 'Duy tu nghỉ trưa, B1/T1 trực tiếp, K1 chuẩn bị giao ca' },
  { label: '14:00 (Chiều)', hour: 14, minute: 0, desc: 'Duy tu ca chiều (1), B1/T1 trực ngày, K2 tuần đường chiều' },
  { label: '19:30 (Tối)', hour: 19, minute: 30, desc: 'B2/T2 trực đêm (18h01), K2 tuần đường (đến 21h)' },
  { label: '22:30 (Đêm)', hour: 22, minute: 30, desc: 'B2/T2 trực đêm, K3 tuần đường đêm (21h20-05h)' },
  { label: '03:00 (Rạng sáng)', hour: 3, minute: 0, desc: 'B2/T2 trực đêm, K3 tuần đường đêm' },
];
