import { Employee, MonthlyTimesheetRow, ShiftCode, ShiftSwapRequest, LeaveRequest, CheckInLog } from '../types';

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'emp-01',
    code: 'LD-001',
    name: 'Nguyễn Anh Thành',
    roleCode: 'CT',
    roleTitle: 'Cung trưởng',
    department: 'Chỉ huy Cung',
    phone: '0912.345.601',
    birthYear: 1980,
    safetyCertExpiry: '2027-12-31',
    workLocation: 'Cung Long Đại (Trụ sở)',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 4.8,
  },
  {
    id: 'emp-02',
    code: 'LD-002',
    name: 'Trần Văn Trường',
    roleCode: 'CP',
    roleTitle: 'Cung phó',
    department: 'Chỉ huy Cung',
    phone: '0912.345.602',
    birthYear: 1983,
    safetyCertExpiry: '2027-08-15',
    workLocation: 'Cung Long Đại (Hiện trường)',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 4.2,
  },
  {
    id: 'emp-03',
    code: 'LD-003',
    name: 'Lê Duy Khánh',
    roleCode: 'DT',
    roleTitle: 'Công nhân Duy tu',
    department: 'Tổ Duy tu',
    phone: '0912.345.603',
    birthYear: 1988,
    safetyCertExpiry: '2026-11-20',
    workLocation: 'Khu gian Long Đại - Hiền Sĩ',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.5,
  },
  {
    id: 'emp-04',
    code: 'LD-004',
    name: 'Đỗ Quốc Hưng',
    roleCode: 'DT',
    roleTitle: 'Công nhân Duy tu',
    department: 'Tổ Duy tu',
    phone: '0912.345.604',
    birthYear: 1991,
    safetyCertExpiry: '2027-03-10',
    workLocation: 'Khu gian Long Đại - Hiền Sĩ',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.3,
  },
  {
    id: 'emp-05',
    code: 'LD-005',
    name: 'Hà Văn Hợp',
    roleCode: 'DT',
    roleTitle: 'Công nhân Duy tu',
    department: 'Tổ Duy tu',
    phone: '0912.345.605',
    birthYear: 1986,
    safetyCertExpiry: '2026-09-30',
    workLocation: 'Khu gian Long Đại - Hiền Sĩ',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.6,
  },
  {
    id: 'emp-06',
    code: 'LD-006',
    name: 'Nguyễn Văn Thắng',
    roleCode: 'DT',
    roleTitle: 'Công nhân Duy tu',
    department: 'Tổ Duy tu',
    phone: '0912.345.606',
    birthYear: 1993,
    safetyCertExpiry: '2027-05-18',
    workLocation: 'Khu gian Long Đại - Hiền Sĩ',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.1,
  },
  {
    id: 'emp-07',
    code: 'LD-007',
    name: 'Trần Văn Tuấn',
    roleCode: 'DT',
    roleTitle: 'Công nhân Duy tu',
    department: 'Tổ Duy tu',
    phone: '0912.345.607',
    birthYear: 1989,
    safetyCertExpiry: '2026-10-12',
    workLocation: 'Khu gian Long Đại - Hiền Sĩ',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.4,
  },
  {
    id: 'emp-08',
    code: 'LD-008',
    name: 'Nguyễn An',
    roleCode: 'DT',
    roleTitle: 'Công nhân Duy tu',
    department: 'Tổ Duy tu',
    phone: '0912.345.608',
    birthYear: 1994,
    safetyCertExpiry: '2027-01-25',
    workLocation: 'Khu gian Long Đại - Hiền Sĩ',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.0,
  },
  {
    id: 'emp-09',
    code: 'LD-009',
    name: 'Trương Hoàng Việt',
    roleCode: 'DT',
    roleTitle: 'Công nhân Duy tu',
    department: 'Tổ Duy tu',
    phone: '0912.345.609',
    birthYear: 1990,
    safetyCertExpiry: '2027-06-30',
    workLocation: 'Khu gian Long Đại - Hiền Sĩ',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.3,
  },
  {
    id: 'emp-10',
    code: 'LD-010',
    name: 'Võ Văn Dũng',
    roleCode: 'TĐ',
    roleTitle: 'Nhân viên Tuần đường',
    department: 'Tổ Tuần đường',
    phone: '0912.345.610',
    birthYear: 1985,
    safetyCertExpiry: '2027-09-12',
    workLocation: 'Tuyến tuần Km625 - Km635',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.8,
  },
  {
    id: 'emp-11',
    code: 'LD-011',
    name: 'Phan Văn Hùng',
    roleCode: 'TĐ',
    roleTitle: 'Nhân viên Tuần đường',
    department: 'Tổ Tuần đường',
    phone: '0912.345.611',
    birthYear: 1987,
    safetyCertExpiry: '2026-12-05',
    workLocation: 'Tuyến tuần Km625 - Km635',
    avatar: 'https://images.unsplash.com/photo-1528892952291-009c663ce843?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.7,
  },
  {
    id: 'emp-12',
    code: 'LD-012',
    name: 'Trương Đình Tùng',
    roleCode: 'TĐ',
    roleTitle: 'Nhân viên Tuần đường',
    department: 'Tổ Tuần đường',
    phone: '0912.345.612',
    birthYear: 1992,
    safetyCertExpiry: '2027-04-18',
    workLocation: 'Tuyến tuần Km625 - Km635',
    avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.4,
  },
  {
    id: 'emp-13',
    code: 'LD-013',
    name: 'Nguyễn Xuân Thản',
    roleCode: 'TĐ',
    roleTitle: 'Nhân viên Tuần đường',
    department: 'Tổ Tuần đường',
    phone: '0912.345.613',
    birthYear: 1984,
    safetyCertExpiry: '2027-11-10',
    workLocation: 'Tuyến tuần Km625 - Km635',
    avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.9,
  },
  {
    id: 'emp-14',
    code: 'LD-014',
    name: 'Đào Kim Yến',
    roleCode: 'ĐN',
    roleTitle: 'Nhân viên Gác đường ngang',
    department: 'Tổ Gác chắn',
    phone: '0912.345.614',
    birthYear: 1990,
    safetyCertExpiry: '2027-07-22',
    workLocation: 'Gác chắn Km628+300',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.5,
  },
  {
    id: 'emp-15',
    code: 'LD-015',
    name: 'Hà Xuân Thành',
    roleCode: 'ĐN',
    roleTitle: 'Nhân viên Gác đường ngang',
    department: 'Tổ Gác chắn',
    phone: '0912.345.615',
    birthYear: 1989,
    safetyCertExpiry: '2026-10-18',
    workLocation: 'Gác chắn Km628+300',
    avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.6,
  },
  {
    id: 'emp-16',
    code: 'LD-016',
    name: 'Võ Tiến Sự',
    roleCode: 'ĐN',
    roleTitle: 'Nhân viên Gác đường ngang',
    department: 'Tổ Gác chắn',
    phone: '0912.345.616',
    birthYear: 1988,
    safetyCertExpiry: '2027-02-14',
    workLocation: 'Gác chắn Km630+150',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.7,
  },
  {
    id: 'emp-17',
    code: 'LD-017',
    name: 'Bế Thị Lan Hương',
    roleCode: 'ĐN',
    roleTitle: 'Nhân viên Gác đường ngang',
    department: 'Tổ Gác chắn',
    phone: '0912.345.617',
    birthYear: 1993,
    safetyCertExpiry: '2027-08-30',
    workLocation: 'Gác chắn Km630+150',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.2,
  },
  {
    id: 'emp-18',
    code: 'LD-018',
    name: 'Nguyễn Thị Bích Thảo',
    roleCode: 'ĐN',
    roleTitle: 'Nhân viên Gác đường ngang',
    department: 'Tổ Gác chắn',
    phone: '0912.345.618',
    birthYear: 1995,
    safetyCertExpiry: '2027-05-10',
    workLocation: 'Gác chắn Km628+300',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.0,
  },
  {
    id: 'emp-19',
    code: 'LD-019',
    name: 'Trương Thanh Bình',
    roleCode: 'ĐN',
    roleTitle: 'Nhân viên Gác đường ngang',
    department: 'Tổ Gác chắn',
    phone: '0912.345.619',
    birthYear: 1986,
    safetyCertExpiry: '2026-11-15',
    workLocation: 'Gác chắn Km632+800',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.8,
  },
  {
    id: 'emp-20',
    code: 'LD-020',
    name: 'Lương Thị Lệ Thủy',
    roleCode: 'ĐN',
    roleTitle: 'Nhân viên Gác đường ngang',
    department: 'Tổ Gác chắn',
    phone: '0912.345.620',
    birthYear: 1991,
    safetyCertExpiry: '2027-03-28',
    workLocation: 'Gác chắn Km632+800',
    avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.4,
  },
  {
    id: 'emp-21',
    code: 'LD-021',
    name: 'Nguyễn Văn Hùng',
    roleCode: 'ĐN',
    roleTitle: 'Nhân viên Gác đường ngang',
    department: 'Tổ Gác chắn',
    phone: '0912.345.621',
    birthYear: 1987,
    safetyCertExpiry: '2027-09-05',
    workLocation: 'Gác chắn Km628+300',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.7,
  },
  {
    id: 'emp-22',
    code: 'LD-022',
    name: 'Phan Thị Thảo',
    roleCode: 'ĐN',
    roleTitle: 'Nhân viên Gác đường ngang',
    department: 'Tổ Gác chắn',
    phone: '0912.345.622',
    birthYear: 1996,
    safetyCertExpiry: '2028-01-01',
    workLocation: 'Nghỉ chế độ Thai sản (NS)',
    avatar: 'https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'maternity',
    salaryGrade: 2.8,
  },
  {
    id: 'emp-23',
    code: 'LD-023',
    name: 'Lê Hữu Thành',
    roleCode: 'ĐN',
    roleTitle: 'Nhân viên Gác đường ngang',
    department: 'Tổ Gác chắn',
    phone: '0912.345.623',
    birthYear: 1985,
    safetyCertExpiry: '2026-12-30',
    workLocation: 'Gác chắn Km630+150',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.8,
  },
  {
    id: 'emp-24',
    code: 'LD-024',
    name: 'Lê Văn Thình',
    roleCode: 'ĐN',
    roleTitle: 'Nhân viên Gác đường ngang',
    department: 'Tổ Gác chắn',
    phone: '0912.345.624',
    birthYear: 1984,
    safetyCertExpiry: '2027-06-15',
    workLocation: 'Gác chắn Km632+800',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.9,
  },
  {
    id: 'emp-25',
    code: 'LD-025',
    name: 'Võ Quang Tuấn',
    roleCode: 'ĐN',
    roleTitle: 'Nhân viên Gác đường ngang',
    department: 'Tổ Gác chắn',
    phone: '0912.345.625',
    birthYear: 1992,
    safetyCertExpiry: '2027-10-20',
    workLocation: 'Gác chắn Km628+300',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.3,
  },
  {
    id: 'emp-26',
    code: 'LD-026',
    name: 'Lê Văn Quý',
    roleCode: 'TC',
    roleTitle: 'Nhân viên Tuần cầu',
    department: 'Tổ Tuần cầu',
    phone: '0912.345.626',
    birthYear: 1983,
    safetyCertExpiry: '2027-04-10',
    workLocation: 'Cầu Long Đại Km629+500',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 4.0,
  },
  {
    id: 'emp-27',
    code: 'LD-027',
    name: 'Nguyễn Minh Thuận',
    roleCode: 'TC',
    roleTitle: 'Nhân viên Tuần cầu',
    department: 'Tổ Tuần cầu',
    phone: '0912.345.627',
    birthYear: 1988,
    safetyCertExpiry: '2026-11-08',
    workLocation: 'Cầu Long Đại Km629+500',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.6,
  },
  {
    id: 'emp-28',
    code: 'LD-028',
    name: 'Nguyễn Quang Tuấn',
    roleCode: 'TC',
    roleTitle: 'Nhân viên Tuần cầu',
    department: 'Tổ Tuần cầu',
    phone: '0912.345.628',
    birthYear: 1993,
    safetyCertExpiry: '2027-07-15',
    workLocation: 'Cầu Long Đại Km629+500',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=160&h=160&q=80',
    status: 'active',
    salaryGrade: 3.2,
  },
];

// Exact shift matrix from the document "BẢNG CÔNG THÁNG CUNG CẦU ĐƯỜNG LONG ĐẠI - THÁNG 9 NĂM 2026"
export const INITIAL_SHIFTS_RAW: Record<string, Record<number, ShiftCode>> = {
  'emp-01': { // Nguyễn Anh Thành (CT)
    1:'L', 2:'L', 3:'1', 4:'1', 5:'1', 6:'OFF', 7:'1', 8:'1', 9:'1', 10:'1', 11:'1', 12:'1', 13:'OFF',
    14:'1', 15:'1', 16:'1', 17:'1', 18:'1', 19:'1', 20:'OFF', 21:'1', 22:'1', 23:'1', 24:'1', 25:'1', 26:'1', 27:'OFF', 28:'1', 29:'1', 30:'1'
  },
  'emp-02': { // Trần Văn Trường (CP)
    1:'L', 2:'L', 3:'1', 4:'1', 5:'1', 6:'OFF', 7:'1', 8:'1', 9:'1', 10:'1', 11:'1', 12:'1', 13:'OFF',
    14:'1', 15:'1', 16:'1', 17:'1', 18:'1', 19:'1', 20:'OFF', 21:'1', 22:'1', 23:'1', 24:'1', 25:'1', 26:'1', 27:'OFF', 28:'1', 29:'1', 30:'1'
  },
  'emp-03': { // Lê Duy Khánh (DT) - 1 K1 on day 17
    1:'L', 2:'L', 3:'1', 4:'1', 5:'1', 6:'OFF', 7:'1', 8:'1', 9:'1', 10:'1', 11:'1', 12:'1', 13:'OFF',
    14:'1', 15:'1', 16:'1', 17:'K1', 18:'1', 19:'1', 20:'OFF', 21:'1', 22:'1', 23:'1', 24:'1', 25:'1', 26:'1', 27:'OFF', 28:'1', 29:'1', 30:'1'
  },
  'emp-04': { // Đỗ Quốc Hưng (DT) - 1 T2 on day 22
    1:'L', 2:'L', 3:'1', 4:'1', 5:'1', 6:'OFF', 7:'1', 8:'1', 9:'1', 10:'1', 11:'1', 12:'1', 13:'OFF',
    14:'1', 15:'1', 16:'1', 17:'1', 18:'1', 19:'1', 20:'OFF', 21:'1', 22:'T2', 23:'1', 24:'1', 25:'1', 26:'1', 27:'OFF', 28:'1', 29:'1', 30:'1'
  },
  'emp-05': { // Hà Văn Hợp (DT)
    1:'L', 2:'L', 3:'1', 4:'1', 5:'1', 6:'OFF', 7:'1', 8:'1', 9:'1', 10:'1', 11:'1', 12:'1', 13:'OFF',
    14:'1', 15:'1', 16:'1', 17:'1', 18:'1', 19:'1', 20:'OFF', 21:'1', 22:'1', 23:'1', 24:'1', 25:'1', 26:'1', 27:'OFF', 28:'1', 29:'1', 30:'1'
  },
  'emp-06': { // Nguyễn Văn Thắng (DT)
    1:'L', 2:'L', 3:'1', 4:'1', 5:'1', 6:'OFF', 7:'1', 8:'1', 9:'1', 10:'1', 11:'1', 12:'1', 13:'OFF',
    14:'1', 15:'1', 16:'1', 17:'1', 18:'1', 19:'1', 20:'OFF', 21:'1', 22:'1', 23:'1', 24:'1', 25:'1', 26:'1', 27:'OFF', 28:'1', 29:'1', 30:'1'
  },
  'emp-07': { // Trần Văn Tuấn (DT)
    1:'L', 2:'L', 3:'1', 4:'1', 5:'1', 6:'OFF', 7:'1', 8:'1', 9:'1', 10:'1', 11:'1', 12:'1', 13:'OFF',
    14:'1', 15:'1', 16:'1', 17:'1', 18:'1', 19:'1', 20:'OFF', 21:'1', 22:'1', 23:'1', 24:'1', 25:'1', 26:'1', 27:'OFF', 28:'1', 29:'1', 30:'1'
  },
  'emp-08': { // Nguyễn An (DT) - K1 on day 15, T1 on day 25
    1:'L', 2:'L', 3:'1', 4:'1', 5:'1', 6:'OFF', 7:'1', 8:'1', 9:'1', 10:'1', 11:'1', 12:'1', 13:'OFF',
    14:'1', 15:'K1', 16:'1', 17:'1', 18:'1', 19:'1', 20:'OFF', 21:'1', 22:'1', 23:'1', 24:'1', 25:'T1', 26:'1', 27:'OFF', 28:'1', 29:'1', 30:'1'
  },
  'emp-09': { // Trương Hoàng Việt (DT)
    1:'L', 2:'L', 3:'1', 4:'1', 5:'1', 6:'OFF', 7:'1', 8:'1', 9:'1', 10:'1', 11:'1', 12:'1', 13:'OFF',
    14:'1', 15:'1', 16:'1', 17:'1', 18:'1', 19:'1', 20:'OFF', 21:'1', 22:'1', 23:'1', 24:'1', 25:'1', 26:'1', 27:'OFF', 28:'1', 29:'1', 30:'1'
  },
  'emp-10': { // Võ Văn Dũng (TĐ)
    1:'K3', 2:'K1', 3:'K1', 4:'K2', 5:'K2', 6:'K3', 7:'K3', 8:'OFF', 9:'K1', 10:'K2', 11:'K2', 12:'K3', 13:'K3',
    14:'OFF', 15:'K1', 16:'K1', 17:'K2', 18:'K2', 19:'K3', 20:'K3', 21:'OFF', 22:'K1', 23:'K2', 24:'K3', 25:'OFF', 26:'K1', 27:'K2', 28:'K3', 29:'OFF', 30:'OFF'
  },
  'emp-11': { // Phan Văn Hùng (TĐ) - Has P P P P P P on days 15..20
    1:'K1', 2:'K2', 3:'K2', 4:'K3', 5:'K3', 6:'OFF', 7:'K1', 8:'K1', 9:'K2', 10:'K3', 11:'K3', 12:'OFF', 13:'OFF',
    14:'OFF', 15:'P', 16:'P', 17:'P', 18:'P', 19:'P', 20:'P', 21:'K3', 22:'K1', 23:'K2', 24:'K3', 25:'K1', 26:'K2', 27:'K3', 28:'K1', 29:'OFF', 30:'OFF'
  },
  'emp-12': { // Trương Đình Tùng (TĐ)
    1:'K1', 2:'K2', 3:'T1', 4:'K3', 5:'T2', 6:'K1', 7:'T1', 8:'K2', 9:'T2', 10:'K1', 11:'K1', 12:'K1', 13:'K2',
    14:'K2', 15:'K3', 16:'K3', 17:'K3', 18:'K1', 19:'K2', 20:'K3', 21:'K1', 22:'K2', 23:'K3', 24:'K1', 25:'K2', 26:'K3', 27:'K1', 28:'K2', 29:'OFF', 30:'OFF'
  },
  'emp-13': { // Nguyễn Xuân Thản (TĐ)
    1:'K2', 2:'K3', 3:'K3', 4:'K1', 5:'K1', 6:'K2', 7:'K2', 8:'K3', 9:'K3', 10:'K1', 11:'K2', 12:'K2', 13:'K3',
    14:'K3', 15:'K1', 16:'K1', 17:'K1', 18:'K2', 19:'K3', 20:'K1', 21:'K2', 22:'K3', 23:'K1', 24:'K2', 25:'K3', 26:'K1', 27:'K2', 28:'K3', 29:'OFF', 30:'OFF'
  },
  'emp-14': { // Đào Kim Yến (ĐN)
    1:'B1', 2:'B2', 3:'B2', 4:'OFF', 5:'B1', 6:'B1', 7:'B2', 8:'B2', 9:'OFF', 10:'B1', 11:'B1', 12:'B2', 13:'B2',
    14:'OFF', 15:'B1', 16:'B2', 17:'B2', 18:'OFF', 19:'B1', 20:'B1', 21:'B2', 22:'B2', 23:'OFF', 24:'B1', 25:'B1', 26:'B2', 27:'B2', 28:'OFF', 29:'B1', 30:'OFF'
  },
  'emp-15': { // Hà Xuân Thành (ĐN)
    1:'B1', 2:'B1', 3:'B2', 4:'B2', 5:'OFF', 6:'B1', 7:'B1', 8:'B2', 9:'B2', 10:'OFF', 11:'B1', 12:'B1', 13:'B2',
    14:'B2', 15:'OFF', 16:'B1', 17:'B1', 18:'B2', 19:'OFF', 20:'B1', 21:'B1', 22:'B2', 23:'B2', 24:'OFF', 25:'B1', 26:'B1', 27:'B2', 28:'B2', 29:'OFF', 30:'OFF'
  },
  'emp-16': { // Võ Tiến Sự (ĐN)
    1:'B2', 2:'B2', 3:'OFF', 4:'B1', 5:'B1', 6:'B2', 7:'B2', 8:'OFF', 9:'B1', 10:'B1', 11:'B2', 12:'B2', 13:'OFF',
    14:'B1', 15:'B1', 16:'B2', 17:'OFF', 18:'B1', 19:'B1', 20:'B2', 21:'B2', 22:'OFF', 23:'B1', 24:'B1', 25:'B2', 26:'B2', 27:'OFF', 28:'B1', 29:'B1', 30:'OFF'
  },
  'emp-17': { // Bế Thị Lan Hương (ĐN)
    1:'B2', 2:'B1', 3:'B1', 4:'B2', 5:'B2', 6:'OFF', 7:'B1', 8:'B1', 9:'B2', 10:'B2', 11:'OFF', 12:'B1', 13:'B1',
    14:'B2', 15:'B2', 16:'OFF', 17:'B1', 18:'B2', 19:'B2', 20:'OFF', 21:'B1', 22:'B1', 23:'B2', 24:'B2', 25:'OFF', 26:'B1', 27:'B1', 28:'B2', 29:'OFF', 30:'OFF'
  },
  'emp-18': { // Nguyễn Thị Bích Thảo (ĐN) - Has P on days 7..14
    1:'B1', 2:'B1', 3:'B2', 4:'B2', 5:'B1', 6:'OFF', 7:'P', 8:'P', 9:'P', 10:'P', 11:'P', 12:'P', 13:'P',
    14:'P', 15:'B1', 16:'B2', 17:'B1', 18:'B1', 19:'B1', 20:'B2', 21:'B2', 22:'OFF', 23:'B1', 24:'B1', 25:'B2', 26:'B2', 27:'OFF', 28:'OFF', 29:'OFF', 30:'OFF'
  },
  'emp-19': { // Trương Thanh Bình (ĐN)
    1:'B2', 2:'OFF', 3:'B1', 4:'B2', 5:'OFF', 6:'B1', 7:'B1', 8:'B2', 9:'B2', 10:'OFF', 11:'B1', 12:'B1', 13:'B2',
    14:'B2', 15:'OFF', 16:'B1', 17:'B1', 18:'B2', 19:'B2', 20:'OFF', 21:'B1', 22:'B2', 23:'B1', 24:'B2', 25:'B1', 26:'B2', 27:'B1', 28:'OFF', 29:'OFF', 30:'OFF'
  },
  'emp-20': { // Lương Thị Lệ Thủy (ĐN)
    1:'B1', 2:'B2', 3:'OFF', 4:'B1', 5:'B2', 6:'B2', 7:'OFF', 8:'B1', 9:'B1', 10:'B2', 11:'B2', 12:'OFF', 13:'B1',
    14:'B1', 15:'B2', 16:'B2', 17:'OFF', 18:'B1', 19:'B2', 20:'B2', 21:'OFF', 22:'B1', 23:'B2', 24:'B1', 25:'B2', 26:'B1', 27:'B2', 28:'OFF', 29:'OFF', 30:'OFF'
  },
  'emp-21': { // Nguyễn Văn Hùng (ĐN)
    1:'B1', 2:'B2', 3:'OFF', 4:'B1', 5:'B2', 6:'B1', 7:'B2', 8:'B2', 9:'OFF', 10:'B1', 11:'B1', 12:'B2', 13:'B2',
    14:'OFF', 15:'B1', 16:'B1', 17:'B2', 18:'B2', 19:'B2', 20:'OFF', 21:'B1', 22:'B2', 23:'B1', 24:'B2', 25:'B1', 26:'B2', 27:'OFF', 28:'OFF', 29:'OFF', 30:'OFF'
  },
  'emp-22': { // Phan Thị Thảo (ĐN - NS full 30 days)
    1:'NS', 2:'NS', 3:'NS', 4:'NS', 5:'NS', 6:'NS', 7:'NS', 8:'NS', 9:'NS', 10:'NS', 11:'NS', 12:'NS', 13:'NS',
    14:'NS', 15:'NS', 16:'NS', 17:'NS', 18:'NS', 19:'NS', 20:'NS', 21:'NS', 22:'NS', 23:'NS', 24:'NS', 25:'NS', 26:'NS', 27:'NS', 28:'NS', 29:'NS', 30:'NS'
  },
  'emp-23': { // Lê Hữu Thành (ĐN)
    1:'OFF', 2:'B1', 3:'B2', 4:'OFF', 5:'B1', 6:'B1', 7:'B1', 8:'B2', 9:'B2', 10:'OFF', 11:'B1', 12:'B1', 13:'B2',
    14:'B2', 15:'OFF', 16:'B1', 17:'B1', 18:'B2', 19:'B2', 20:'OFF', 21:'B2', 22:'B1', 23:'B2', 24:'B1', 25:'B2', 26:'B1', 27:'B2', 28:'OFF', 29:'OFF', 30:'OFF'
  },
  'emp-24': { // Lê Văn Thình (ĐN)
    1:'B2', 2:'OFF', 3:'B1', 4:'B2', 5:'B1', 6:'B2', 7:'B2', 8:'OFF', 9:'B1', 10:'B1', 11:'B2', 12:'B2', 13:'OFF',
    14:'B1', 15:'B1', 16:'B2', 17:'B2', 18:'OFF', 19:'B1', 20:'B1', 21:'B2', 22:'B1', 23:'B2', 24:'B1', 25:'B2', 26:'B1', 27:'OFF', 28:'OFF', 29:'OFF', 30:'OFF'
  },
  'emp-25': { // Võ Quang Tuấn (ĐN)
    1:'B1', 2:'B2', 3:'OFF', 4:'B1', 5:'B2', 6:'B2', 7:'OFF', 8:'B1', 9:'B1', 10:'B2', 11:'B2', 12:'OFF', 13:'B1',
    14:'B1', 15:'B2', 16:'B2', 17:'OFF', 18:'B1', 19:'B1', 20:'B1', 21:'B1', 22:'B2', 23:'B1', 24:'B2', 25:'B1', 26:'B2', 27:'OFF', 28:'OFF', 29:'OFF', 30:'OFF'
  },
  'emp-26': { // Lê Văn Quý (TC) - P P P P P P on days 17..22
    1:'T1', 2:'T2', 3:'T2', 4:'T1', 5:'T1', 6:'T2', 7:'T2', 8:'T1', 9:'T1', 10:'T2', 11:'T2', 12:'T1', 13:'T1',
    14:'T2', 15:'T1', 16:'OFF', 17:'P', 18:'P', 19:'P', 20:'P', 21:'P', 22:'P', 23:'T2', 24:'T1', 25:'T2', 26:'OFF', 27:'OFF', 28:'OFF', 29:'OFF', 30:'OFF'
  },
  'emp-27': { // Nguyễn Minh Thuận (TC)
    1:'T1', 2:'T2', 3:'T1', 4:'T1', 5:'T2', 6:'T2', 7:'T1', 8:'T1', 9:'T2', 10:'T2', 11:'T1', 12:'T2', 13:'T2',
    14:'T1', 15:'T2', 16:'T2', 17:'T1', 18:'T1', 19:'T2', 20:'T2', 21:'T1', 22:'T2', 23:'OFF', 24:'OFF', 25:'OFF', 26:'OFF', 27:'OFF', 28:'OFF', 29:'OFF', 30:'OFF'
  },
  'emp-28': { // Nguyễn Quang Tuấn (TC) - P on days 3..10
    1:'T2', 2:'OFF', 3:'P', 4:'P', 5:'P', 6:'P', 7:'P', 8:'P', 9:'P', 10:'P', 11:'P', 12:'T1', 13:'T1',
    14:'T2', 15:'T1', 16:'T2', 17:'T1', 18:'T1', 19:'T2', 20:'T2', 21:'T1', 22:'T1', 23:'T2', 24:'T1', 25:'OFF', 26:'OFF', 27:'OFF', 28:'OFF', 29:'OFF', 30:'OFF'
  }
};

export const SHIFT_LABELS: Record<ShiftCode, { name: string; short: string; color: string; bg: string; desc: string }> = {
  '1': { name: 'Duy tu ngày', short: '1', color: 'text-sky-400', bg: 'bg-sky-500/20 border-sky-500/30', desc: 'Sáng: 06h00-10h30 | Chiều: 13h30-17h00' },
  'K1': { name: 'Tuần đường Ca 1', short: 'K1', color: 'text-amber-300', bg: 'bg-amber-500/20 border-amber-500/30', desc: 'Ca sáng (05h20 - 13h00)' },
  'K2': { name: 'Tuần đường Ca 2', short: 'K2', color: 'text-orange-400', bg: 'bg-orange-500/20 border-orange-500/30', desc: 'Ca chiều (13h20 - 21h00)' },
  'K3': { name: 'Tuần đường Ca 3', short: 'K3', color: 'text-red-400', bg: 'bg-red-500/20 border-red-500/30', desc: 'Ca đêm (21h20 - 05h00) + Phụ cấp ca 3' },
  'B1': { name: 'Gác chắn Ca 1', short: 'B1', color: 'text-emerald-400', bg: 'bg-emerald-500/20 border-emerald-500/30', desc: 'Trực gác chắn ngày (06h00 - 18h00)' },
  'B2': { name: 'Gác chắn Ca 2', short: 'B2', color: 'text-indigo-400', bg: 'bg-indigo-500/20 border-indigo-500/30', desc: 'Trực gác chắn đêm (18h01 - 05h59)' },
  'T1': { name: 'Tuần cầu Ca 1', short: 'T1', color: 'text-cyan-400', bg: 'bg-cyan-500/20 border-cyan-500/30', desc: 'Tuần cầu ngày (06h00 - 18h00)' },
  'T2': { name: 'Tuần cầu Ca 2', short: 'T2', color: 'text-purple-400', bg: 'bg-purple-500/20 border-purple-500/30', desc: 'Tuần cầu đêm (18h01 - 05h59)' },
  'L': { name: 'Nghỉ Lễ / Tết', short: 'L', color: 'text-rose-400', bg: 'bg-rose-500/20 border-rose-500/30', desc: 'Nghỉ Lễ Quốc khánh hưởng lương' },
  'P': { name: 'Nghỉ phép năm', short: 'P', color: 'text-yellow-400', bg: 'bg-yellow-500/20 border-yellow-500/30', desc: 'Nghỉ phép năm theo quy định' },
  'NS': { name: 'Nghỉ thai sản', short: 'NS', color: 'text-pink-400', bg: 'bg-pink-500/20 border-pink-500/30', desc: 'Nghỉ chế độ thai sản theo BHXH' },
  'Ô': { name: 'Nghỉ ốm', short: 'Ô', color: 'text-zinc-400', bg: 'bg-zinc-500/20 border-zinc-500/30', desc: 'Nghỉ ốm đau có xác nhận y tế' },
  'H': { name: 'Nghỉ việc riêng / họp', short: 'H', color: 'text-blue-300', bg: 'bg-blue-500/20 border-blue-500/30', desc: 'Nghỉ việc riêng / hội nghị' },
  'TH': { name: 'Tập huấn nghiệp vụ', short: 'TH', color: 'text-teal-300', bg: 'bg-teal-500/20 border-teal-500/30', desc: 'Học an toàn đường sắt định kỳ' },
  'OFF': { name: 'Nghỉ giãn ca', short: '-', color: 'text-slate-500', bg: 'bg-slate-800/40 border-slate-700/20', desc: 'Nghỉ bù giãn ca theo chu kỳ' },
};

// Calculate monthly stats for an employee row
export function calculateRowStats(roleCode: string, days: Record<number, ShiftCode>): {
  congDT: number;
  congTD: number;
  congDN: number;
  congTC: number;
  congK3: number;
  congLePhep: number;
  congCheDo: number;
  tongCong: number;
} {
  let congDT = 0;
  let congTD = 0;
  let congDN = 0;
  let congTC = 0;
  let congK3 = 0;
  let congLePhep = 0;
  let congCheDo = 0;

  Object.values(days).forEach((shift) => {
    if (shift === '1') {
      congDT += 1;
    } else if (shift === 'K1' || shift === 'K2') {
      congTD += 1;
    } else if (shift === 'K3') {
      congTD += 1;
      congK3 += 1;
    } else if (shift === 'B1' || shift === 'B2') {
      congDN += 1;
    } else if (shift === 'T1' || shift === 'T2') {
      congTC += 1;
    } else if (shift === 'L' || shift === 'P' || shift === 'Ô' || shift === 'H') {
      congLePhep += 1;
    } else if (shift === 'NS' || shift === 'TH') {
      congCheDo += 1;
    }
  });

  // Total count
  const tongCong = congDT + congTD + congDN + congTC + (congLePhep > 0 ? congLePhep : 0) + (congCheDo > 0 ? congCheDo : 0);

  return {
    congDT,
    congTD,
    congDN,
    congTC,
    congK3,
    congLePhep,
    congCheDo,
    tongCong,
  };
}

export const SAMPLE_SWAPS: ShiftSwapRequest[] = [
  {
    id: 'swap-01',
    requesterId: 'emp-10',
    requesterName: 'Võ Văn Dũng (TĐ)',
    targetId: 'emp-12',
    targetName: 'Trương Đình Tùng (TĐ)',
    date: '2026-09-18',
    originalShift: 'K2',
    targetShift: 'K1',
    reason: 'Có việc gia đình đột xuất buổi chiều, xin đổi trực ca sáng K1',
    status: 'approved',
    createdAt: '2026-09-16 08:30',
    approverComment: 'Đã duyệt, đảm bảo thời gian nghỉ giữa 2 ca > 12h'
  },
  {
    id: 'swap-02',
    requesterId: 'emp-14',
    requesterName: 'Đào Kim Yến (ĐN)',
    targetId: 'emp-16',
    targetName: 'Võ Tiến Sự (ĐN)',
    date: '2026-09-22',
    originalShift: 'B2',
    targetShift: 'B1',
    reason: 'Đổi ca trực đêm sang trực ngày tại Gác chắn Km628+300',
    status: 'pending',
    createdAt: '2026-09-20 14:15'
  }
];

export const SAMPLE_LEAVES: LeaveRequest[] = [
  {
    id: 'leave-01',
    employeeId: 'emp-11',
    employeeName: 'Phan Văn Hùng',
    roleCode: 'TĐ',
    type: 'P',
    fromDate: '2026-09-15',
    toDate: '2026-09-20',
    daysCount: 6,
    reason: 'Nghỉ phép năm thăm người thân ở xa',
    status: 'approved',
    createdAt: '2026-09-10 09:00'
  },
  {
    id: 'leave-02',
    employeeId: 'emp-22',
    employeeName: 'Phan Thị Thảo',
    roleCode: 'ĐN',
    type: 'NS',
    fromDate: '2026-09-01',
    toDate: '2027-02-28',
    daysCount: 180,
    reason: 'Nghỉ thai sản 6 tháng theo chế độ BHXH',
    status: 'approved',
    createdAt: '2026-08-25 10:00'
  }
];

export const GEOFENCE_POSTS = [
  {
    id: 'post-01',
    name: 'Cung Cầu Đường Long Đại (Trụ sở)',
    lat: 17.3824,
    lng: 106.6341,
    radiusMeters: 150,
    category: 'Trụ sở Cung',
  },
  {
    id: 'post-02',
    name: 'Cầu Đường Sắt Long Đại (Km629+500)',
    lat: 17.3889,
    lng: 106.6392,
    radiusMeters: 250,
    category: 'Chốt Tuần Cầu',
  },
  {
    id: 'post-03',
    name: 'Gác chắn đường ngang Km628+300',
    lat: 17.3791,
    lng: 106.6288,
    radiusMeters: 100,
    category: 'Chốt Gác Đường Ngang',
  },
  {
    id: 'post-04',
    name: 'Gác chắn đường ngang Km630+150',
    lat: 17.3942,
    lng: 106.6450,
    radiusMeters: 100,
    category: 'Chốt Gác Đường Ngang',
  },
  {
    id: 'post-05',
    name: 'Tuyến Tuần Đường Sắt Km625 - Km635',
    lat: 17.3850,
    lng: 106.6360,
    radiusMeters: 5000,
    category: 'Hành Lang Tuần Tuyến',
  }
];
