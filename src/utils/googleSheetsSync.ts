import { Employee, ShiftCode } from '../types';

export const DEFAULT_SPREADSHEET_ID = '1TSoqr6J-xOMfuU-iVSZ8mtUrBApAb6tr';
export const DEFAULT_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1TSoqr6J-xOMfuU-iVSZ8mtUrBApAb6tr/edit?usp=sharing&ouid=107708179251253867003&rtpof=true&sd=true';

export interface SyncResult {
  success: boolean;
  message: string;
  syncedCount?: number;
  unmatchedEmployees?: string[];
  rawRowCount?: number;
  timestamp: string;
  source: 'google_api' | 'gviz_csv' | 'direct_tsv';
  newShifts?: Record<string, Record<number, ShiftCode>>;
}

/**
 * Extracts Spreadsheet ID from a standard Google Sheets URL
 */
export function extractSpreadsheetId(urlOrId: string): string {
  if (!urlOrId) return DEFAULT_SPREADSHEET_ID;
  const match = urlOrId.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (match && match[1]) {
    return match[1];
  }
  // If it's already an ID
  if (/^[a-zA-Z0-9-_]{20,}$/.test(urlOrId.trim())) {
    return urlOrId.trim();
  }
  return DEFAULT_SPREADSHEET_ID;
}

/**
 * Standardize shift codes from sheet cell values
 */
export function normalizeShiftCode(raw: string | number | undefined | null): ShiftCode {
  if (raw === undefined || raw === null) return 'OFF';
  const str = String(raw).trim().toUpperCase();
  if (!str || str === '' || str === '-' || str === '0' || str === 'X') return 'OFF';
  if (str === '1' || str === '1.0' || str === 'CÔNG 1' || str === 'DT') return '1';
  if (str === 'B1' || str === 'B 1') return 'B1';
  if (str === 'B2' || str === 'B 2') return 'B2';
  if (str === 'T1' || str === 'T 1') return 'T1';
  if (str === 'T2' || str === 'T 2') return 'T2';
  if (str === 'K1' || str === 'K 1') return 'K1';
  if (str === 'K2' || str === 'K 2') return 'K2';
  if (str === 'K3' || str === 'K 3') return 'K3';
  if (str === 'L' || str === 'LỄ' || str === 'LE') return 'L';
  if (str === 'P' || str === 'PHÉP' || str === 'PHEP') return 'P';
  if (str === 'NS' || str === 'TS' || str === 'THAI SAN') return 'NS';
  if (str === 'Ô' || str === 'O' || str === 'OM' || str === 'ỐM') return 'Ô';
  if (str === 'H' || str === 'HỌP' || str === 'HOP') return 'H';
  if (str === 'TH' || str === 'HOC' || str === 'TẬP HUẤN') return 'TH';
  if (str === 'OFF' || str === 'NGHỈ' || str === 'NGHI' || str === 'N') return 'OFF';

  // Fallback if starts with standard tokens
  if (str.startsWith('B1')) return 'B1';
  if (str.startsWith('B2')) return 'B2';
  if (str.startsWith('T1')) return 'T1';
  if (str.startsWith('T2')) return 'T2';
  if (str.startsWith('K1')) return 'K1';
  if (str.startsWith('K2')) return 'K2';
  if (str.startsWith('K3')) return 'K3';

  return 'OFF';
}

/**
 * Remove Vietnamese accents and trim for fuzzy name matching
 */
export function cleanVietnameseString(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Parses a 2D matrix of sheet data (from CSV, JSON or Google Sheets API)
 * into employee shift schedules.
 */
export function parseSheetGridData(
  grid: string[][],
  employees: Employee[],
  currentShifts: Record<string, Record<number, ShiftCode>>
): {
  newShifts: Record<string, Record<number, ShiftCode>>;
  matchedCount: number;
  unmatched: string[];
} {
  const newShifts: Record<string, Record<number, ShiftCode>> = JSON.parse(JSON.stringify(currentShifts));
  const matchedEmpIds = new Set<string>();
  const unmatched: string[] = [];

  if (!grid || grid.length === 0) {
    return { newShifts, matchedCount: 0, unmatched: ['Trang tính trống không có dữ liệu'] };
  }

  // 1. Locate header row that contains day numbers (1, 2, 3... 30/31) or name columns
  let dayColumnMap: Record<number, number> = {}; // dayNumber (1..31) -> columnIndex
  let nameColIdx = -1;
  let roleColIdx = -1;
  let codeColIdx = -1;
  let headerRowIdx = -1;

  for (let r = 0; r < Math.min(grid.length, 10); r++) {
    const row = grid[r];
    const tempDayMap: Record<number, number> = {};
    let tempNameIdx = -1;

    for (let c = 0; c < row.length; c++) {
      const cellVal = String(row[c] || '').trim();
      const num = parseInt(cellVal, 10);
      if (!isNaN(num) && num >= 1 && num <= 31 && String(num) === cellVal) {
        tempDayMap[num] = c;
      }
      const normText = cleanVietnameseString(cellVal);
      if (normText.includes('ho va ten') || normText.includes('ho ten') || normText === 'ten' || normText === 'cbcnv' || normText.includes('nhan vien')) {
        tempNameIdx = c;
      }
      if (normText.includes('chuc danh') || normText.includes('chuc vu') || normText === 'cd' || normText === 'cv') {
        roleColIdx = c;
      }
      if (normText.includes('ma so') || normText.includes('ma nv') || normText === 'stt' || normText === 'so the') {
        codeColIdx = c;
      }
    }

    // If this row has at least 15 days mapped, it's our header row
    if (Object.keys(tempDayMap).length >= 15) {
      dayColumnMap = tempDayMap;
      headerRowIdx = r;
      if (tempNameIdx !== -1) nameColIdx = tempNameIdx;
      break;
    }
  }

  // Fallback defaults if day map wasn't fully detected in a single row
  if (Object.keys(dayColumnMap).length < 10) {
    // If standard layout: Col 0: STT, Col 1: Name, Col 2: Role, Col 3..32: Day 1..30
    nameColIdx = nameColIdx !== -1 ? nameColIdx : 1;
    for (let d = 1; d <= 30; d++) {
      dayColumnMap[d] = (nameColIdx === 1 ? 2 : 1) + d; // offset
    }
    headerRowIdx = Math.max(0, headerRowIdx);
  }

  if (nameColIdx === -1) {
    nameColIdx = 1; // Default col B
  }

  // 2. Iterate data rows after header row
  for (let r = headerRowIdx + 1; r < grid.length; r++) {
    const row = grid[r];
    if (!row || row.length < 2) continue;

    const rawName = String(row[nameColIdx] || '').trim();
    if (!rawName || rawName.length < 2) continue;

    const cleanedName = cleanVietnameseString(rawName);
    if (cleanedName.includes('tong cong') || cleanedName.includes('chu ky') || cleanedName.includes('nguoi lap') || cleanedName.includes('cung truong')) {
      continue;
    }

    // Match employee by full name, cleaned name, or code
    const emp = employees.find(e => {
      const eNameClean = cleanVietnameseString(e.name);
      if (eNameClean === cleanedName) return true;
      if (cleanedName.length > 5 && (eNameClean.includes(cleanedName) || cleanedName.includes(eNameClean))) return true;
      if (row[codeColIdx] && String(row[codeColIdx]).trim().toUpperCase() === e.code.toUpperCase()) return true;
      return false;
    });

    if (emp) {
      matchedEmpIds.add(emp.id);
      if (!newShifts[emp.id]) {
        newShifts[emp.id] = {};
      }

      // Read days 1 to 31
      for (const [dayNumStr, colIdx] of Object.entries(dayColumnMap)) {
        const d = parseInt(dayNumStr, 10);
        if (colIdx < row.length) {
          const shiftValue = normalizeShiftCode(row[colIdx]);
          newShifts[emp.id][d] = shiftValue;
        }
      }
    } else {
      unmatched.push(rawName);
    }
  }

  return {
    newShifts,
    matchedCount: matchedEmpIds.size,
    unmatched: Array.from(new Set(unmatched)),
  };
}

/**
 * Fetch sheet data via Google Visualization API (CSV format)
 * Works out-of-the-box for any sheet shared with "Anyone with link can view".
 */
export async function fetchSheetViaGvizCsv(spreadsheetId: string, sheetName?: string): Promise<string[][]> {
  const targetId = extractSpreadsheetId(spreadsheetId);
  const sheetParam = sheetName ? `&sheet=${encodeURIComponent(sheetName)}` : '';
  const url = `https://docs.google.com/spreadsheets/d/${targetId}/gviz/tq?tqx=out:csv${sheetParam}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Không thể kết nối đến Google Sheet (Mã lỗi ${response.status}). Vui lòng kiểm tra quyền chia sẻ liên kết.`);
  }

  const csvText = await response.text();
  return parseCsvToGrid(csvText);
}

/**
 * Simple CSV parser handling quotes and commas
 */
export function parseCsvToGrid(text: string): string[][] {
  const lines = text.split(/\r\n|\n|\r/);
  const result: string[][] = [];

  for (const line of lines) {
    if (!line.trim()) continue;
    const row: string[] = [];
    let insideQuotes = false;
    let currentCell = '';

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        if (insideQuotes && line[i + 1] === '"') {
          currentCell += '"';
          i++; // skip escaped quote
        } else {
          insideQuotes = !insideQuotes;
        }
      } else if (char === ',' && !insideQuotes) {
        row.push(currentCell.trim());
        currentCell = '';
      } else {
        currentCell += char;
      }
    }
    row.push(currentCell.trim());
    result.push(row);
  }

  return result;
}

/**
 * Performs full synchronization of Google Sheet to Application
 */
export async function syncFromGoogleSheet(
  urlOrId: string,
  employees: Employee[],
  currentShifts: Record<string, Record<number, ShiftCode>>,
  accessToken?: string
): Promise<SyncResult> {
  const spreadsheetId = extractSpreadsheetId(urlOrId);

  try {
    let grid: string[][] = [];
    let source: SyncResult['source'] = 'gviz_csv';

    // 1. If accessToken is provided, try Google Sheets REST API v4 first
    if (accessToken) {
      try {
        const apiRes = await fetch(
          `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/A1:AZ50`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        if (apiRes.ok) {
          const apiData = await apiRes.json();
          if (apiData.values && Array.isArray(apiData.values)) {
            grid = apiData.values;
            source = 'google_api';
          }
        }
      } catch (apiErr) {
        console.warn('Google Sheets API fallback to GViz:', apiErr);
      }
    }

    // 2. Fallback to GViz CSV fetch
    if (grid.length === 0) {
      grid = await fetchSheetViaGvizCsv(spreadsheetId);
      source = 'gviz_csv';
    }

    // 3. Parse grid data into shift structures
    const parseResult = parseSheetGridData(grid, employees, currentShifts);

    return {
      success: true,
      message: `Đồng bộ thành công ${parseResult.matchedCount}/${employees.length} nhân sự từ Google Sheet!`,
      syncedCount: parseResult.matchedCount,
      unmatchedEmployees: parseResult.unmatched,
      rawRowCount: grid.length,
      timestamp: new Date().toLocaleTimeString('vi-VN') + ' ' + new Date().toLocaleDateString('vi-VN'),
      source,
      newShifts: parseResult.newShifts,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || 'Lỗi không xác định khi kết nối Google Sheets.',
      timestamp: new Date().toLocaleTimeString('vi-VN'),
      source: 'gviz_csv',
    };
  }
}

/**
 * Builds standard export rows matching Vietnam Railway timesheet format for Google Sheets
 */
export function buildExportGrid(
  employees: Employee[],
  shifts: Record<string, Record<number, ShiftCode>>,
  month: number = 9,
  year: number = 2026
): (string | number)[][] {
  const daysInMonth = 30; // standard Sept 2026
  const header: (string | number)[] = ['STT', 'Mã Thẻ', 'Họ Và Tên', 'Chức Danh', 'Tổ Đội'];

  for (let d = 1; d <= daysInMonth; d++) {
    header.push(`N${d}`);
  }
  header.push('Duy Tu (1)', 'Gác Chắn (B1/B2)', 'Tuần Cầu (T1/T2)', 'Tuần Đường (K1/K2)', 'Ca Đêm K3', 'Nghỉ Lễ/Phép', 'Tổng Công');

  const rows: (string | number)[][] = [
    [`BẢNG CHẤM CÔNG VÀ PHÂN CA CUNG ĐƯỜNG LONG ĐẠI - THÁNG ${month}/${year}`],
    ['Đơn vị: Cung Cầu Đường Long Đại | Tuyến: Đường sắt Hà Nội - TP.HCM'],
    [],
    header,
  ];

  employees.forEach((emp, idx) => {
    const empShifts = shifts[emp.id] || {};
    let count1 = 0;
    let countB = 0;
    let countT = 0;
    let countK_day = 0;
    let countK3 = 0;
    let countLePhep = 0;
    let totalWork = 0;

    const row: (string | number)[] = [
      idx + 1,
      emp.code,
      emp.name,
      emp.roleCode,
      emp.department,
    ];

    for (let d = 1; d <= daysInMonth; d++) {
      const shift = empShifts[d] || 'OFF';
      row.push(shift);

      if (shift === '1') { count1++; totalWork++; }
      else if (shift === 'B1' || shift === 'B2') { countB++; totalWork++; }
      else if (shift === 'T1' || shift === 'T2') { countT++; totalWork++; }
      else if (shift === 'K1' || shift === 'K2') { countK_day++; totalWork++; }
      else if (shift === 'K3') { countK3++; totalWork++; }
      else if (['L', 'P', 'H'].includes(shift)) { countLePhep++; }
    }

    row.push(count1, countB, countT, countK_day, countK3, countLePhep, totalWork);
    rows.push(row);
  });

  return rows;
}
