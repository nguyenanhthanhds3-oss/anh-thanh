export type RoleCode = 'CT' | 'CP' | 'DT' | 'TĐ' | 'ĐN' | 'TC';

export interface Employee {
  id: string;
  code: string;
  name: string;
  roleCode: RoleCode;
  roleTitle: string;
  department: 'Chỉ huy Cung' | 'Tổ Duy tu' | 'Tổ Tuần đường' | 'Tổ Gác chắn' | 'Tổ Tuần cầu';
  phone: string;
  birthYear?: number;
  safetyCertExpiry: string; // Hạn chứng chỉ an toàn chạy tàu
  workLocation: string; // Ví dụ: Cung Long Đại, Gác chắn Km123+450, Cầu Long Đại
  avatar: string;
  status: 'active' | 'leave' | 'maternity' | 'training';
  salaryGrade?: number;
}

export type ShiftCode = 
  | '1'  // Làm ngày hành chính / duy tu 8h
  | 'K1' // Tuần đường ca 1 (06:00 - 14:00)
  | 'K2' // Tuần đường ca 2 (14:00 - 22:00)
  | 'K3' // Tuần đường ca 3 (22:00 - 06:00) - Ca đêm tính phụ cấp K3
  | 'B1' // Gác chắn ca 1 (07:00 - 19:00, 12 tiếng)
  | 'B2' // Gác chắn ca 2 (19:00 - 07:00, 12 tiếng)
  | 'T1' // Tuần cầu ca 1 (07:00 - 19:00)
  | 'T2' // Tuần cầu ca 2 (19:00 - 07:00)
  | 'L'  // Nghỉ Lễ, Tết hưởng nguyên lương
  | 'P'  // Nghỉ phép năm
  | 'NS' // Nghỉ thai sản
  | 'Ô'  // Nghỉ ốm hưởng BHXH
  | 'H'  // Nghỉ việc riêng / hội họp
  | 'TH' // Đi học / Tập huấn nghiệp vụ
  | 'OFF'; // Nghỉ giãn ca quy định

export interface DayShiftRecord {
  day: number;
  shift: ShiftCode;
  note?: string;
  isModified?: boolean;
}

export interface MonthlyTimesheetRow {
  employeeId: string;
  employeeName: string;
  roleCode: RoleCode;
  days: Record<number, ShiftCode>; // 1 -> 30
  // Computed summary columns
  congDT: number;   // Công Duy tu
  congTD: number;   // Công Tuần đường
  congDN: number;   // Công Gác Đường Ngang
  congTC: number;   // Công Tuần Cầu
  congK3: number;   // Công Ca 3 tuần đường (phụ cấp đêm)
  congLePhep: number; // Lễ, P, H, Ô
  congCheDo: number;  // Thai sản NS, tập huấn TH
  tongCong: number;   // Tổng số công thực tế
}

export interface ShiftSwapRequest {
  id: string;
  requesterId: string;
  requesterName: string;
  targetId: string;
  targetName: string;
  date: string;
  originalShift: ShiftCode;
  targetShift: ShiftCode;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  approverComment?: string;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  roleCode: RoleCode;
  type: 'P' | 'Ô' | 'NS' | 'H' | 'TH';
  fromDate: string;
  toDate: string;
  daysCount: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface CheckInLog {
  id: string;
  employeeId: string;
  employeeName: string;
  shiftCode: ShiftCode;
  timestamp: string;
  locationName: string;
  coords: { lat: number; lng: number };
  distanceToPostMeters: number;
  status: 'on_time' | 'late' | 'wrong_location';
  deviceInfo: string;
}

export interface SafetyAlert {
  id: string;
  date: number;
  type: 'warning' | 'error' | 'info';
  message: string;
  category: 'B1_T1' | 'B2_T2' | 'K1_K2_K3' | 'DUY_TU';
}
