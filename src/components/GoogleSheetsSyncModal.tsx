import React, { useState, useEffect } from 'react';
import { 
  FileSpreadsheet, RefreshCw, CheckCircle2, AlertTriangle, 
  ExternalLink, Download, Upload, ShieldCheck, Copy, 
  Check, X, Sparkles, Clock, Globe, ArrowDownCircle, ArrowUpCircle
} from 'lucide-react';
import { Employee, ShiftCode } from '../types';
import { 
  DEFAULT_SHEET_URL, 
  DEFAULT_SPREADSHEET_ID, 
  extractSpreadsheetId, 
  syncFromGoogleSheet, 
  buildExportGrid, 
  SyncResult 
} from '../utils/googleSheetsSync';

interface GoogleSheetsSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  employees: Employee[];
  shifts: Record<string, Record<number, ShiftCode>>;
  onApplySyncedShifts: (newShifts: Record<string, Record<number, ShiftCode>>, message: string) => void;
}

export const GoogleSheetsSyncModal: React.FC<GoogleSheetsSyncModalProps> = ({
  isOpen,
  onClose,
  employees,
  shifts,
  onApplySyncedShifts,
}) => {
  const [sheetUrl, setSheetUrl] = useState<string>(() => {
    return localStorage.getItem('railhr_google_sheet_url') || DEFAULT_SHEET_URL;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [autoSyncInterval, setAutoSyncInterval] = useState<number>(0); // 0 = off, 5 = 5m, 15 = 15m
  const [lastSyncTime, setLastSyncTime] = useState<string>(() => {
    return localStorage.getItem('railhr_last_sync_time') || '';
  });

  const spreadsheetId = extractSpreadsheetId(sheetUrl);

  // Auto-sync interval effect
  useEffect(() => {
    if (autoSyncInterval <= 0) return;
    const interval = setInterval(() => {
      handleSync();
    }, autoSyncInterval * 60 * 1000);
    return () => clearInterval(interval);
  }, [autoSyncInterval, sheetUrl, employees, shifts]);

  if (!isOpen) return null;

  const handleSync = async () => {
    setIsLoading(true);
    try {
      localStorage.setItem('railhr_google_sheet_url', sheetUrl);
      const result = await syncFromGoogleSheet(sheetUrl, employees, shifts);
      setSyncStatus(result);

      if (result.success && result.newShifts) {
        onApplySyncedShifts(result.newShifts, result.message);
        const timeStr = result.timestamp;
        setLastSyncTime(timeStr);
        localStorage.setItem('railhr_last_sync_time', timeStr);
      }
    } catch (err: any) {
      setSyncStatus({
        success: false,
        message: err.message || 'Không thể đồng bộ',
        timestamp: new Date().toLocaleTimeString('vi-VN'),
        source: 'gviz_csv',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyExportData = () => {
    const grid = buildExportGrid(employees, shifts);
    const tsvContent = grid.map(row => row.join('\t')).join('\n');
    navigator.clipboard.writeText(tsvContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleDownloadCsv = () => {
    const grid = buildExportGrid(employees, shifts);
    const csvContent = '\uFEFF' + grid.map(row => 
      row.map(cell => {
        const str = String(cell);
        if (str.includes(',') || str.includes('"') || str.includes('\n')) {
          return `"${str.replace(/"/g, '""')}"`;
        }
        return str;
      }).join(',')
    ).join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Bang_Cham_Cong_Cung_Long_Dai_Thang_9_2026.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-5 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-inner">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-slate-900 tracking-tight">
                  Đồng Bộ Google Sheets Bảng Chấm Công
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-mono text-[11px] font-bold border border-emerald-200">
                  Google Workspace
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Đồng bộ trực tiếp 2 chiều giữa Google Sheets và hệ thống quản lý nhân sự Cung Đường Long Đại.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sheet Link Input */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            Đường Dẫn (URL) Trang Tính Google Sheets:
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Globe className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={sheetUrl}
                onChange={(e) => setSheetUrl(e.target.value)}
                placeholder="https://docs.google.com/spreadsheets/d/..."
                className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl pl-10 pr-3 py-2.5 text-xs font-mono font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none placeholder:text-slate-400 truncate"
              />
            </div>
            <a
              href={sheetUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition shrink-0"
              title="Mở Google Sheet trên tab mới"
            >
              <ExternalLink className="w-4 h-4 text-slate-600" />
              <span>Mở Sheet</span>
            </a>
          </div>
          <div className="text-[11px] text-slate-500 flex items-center justify-between">
            <span>Mã Spreadsheet ID: <strong className="font-mono text-slate-700">{spreadsheetId}</strong></span>
            {lastSyncTime && (
              <span className="text-emerald-700 font-medium">
                Đồng bộ gần nhất: <strong>{lastSyncTime}</strong>
              </span>
            )}
          </div>
        </div>

        {/* Main Sync Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Action 1: Import / Pull */}
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/90 flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs uppercase tracking-wider">
                <ArrowDownCircle className="w-4 h-4 text-emerald-600" />
                <span>1. Đọc & Tải Về Ứng Dụng (Pull)</span>
              </div>
              <p className="text-[11px] text-emerald-950/80 font-medium mt-1">
                Tự động quét cột Họ tên, chức danh và 30 ngày công từ trang tính để cập nhật lịch phân ca cho 28 CBCNV.
              </p>
            </div>

            <button
              onClick={handleSync}
              disabled={isLoading}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 active:scale-[0.99] transition disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              <span>{isLoading ? 'Đang đọc dữ liệu...' : 'Đồng Bộ Ngay Từ Google Sheet'}</span>
            </button>
          </div>

          {/* Action 2: Export / Push */}
          <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200/90 flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center gap-2 text-blue-900 font-bold text-xs uppercase tracking-wider">
                <ArrowUpCircle className="w-4 h-4 text-blue-600" />
                <span>2. Xuất Dữ Liệu Lên Sheet (Push)</span>
              </div>
              <p className="text-[11px] text-blue-950/80 font-medium mt-1">
                Xuất ma trận chấm công chuẩn ngành đường sắt (28 nhân sự x 30 ngày) để dán trực tiếp hoặc tải file CSV.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleCopyExportData}
                className="flex-1 py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-blue-600/20 active:scale-[0.99] transition"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Đã Copy Ma Trận!' : 'Copy Dán Vào Sheet'}</span>
              </button>

              <button
                onClick={handleDownloadCsv}
                className="p-2.5 rounded-xl bg-white hover:bg-blue-100 text-blue-700 border border-blue-300 font-bold text-xs flex items-center justify-center transition"
                title="Tải tệp CSV tương thích Google Sheets & Excel"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Sync Status Banner */}
        {syncStatus && (
          <div className={`p-4 rounded-2xl border text-xs space-y-1.5 animate-in fade-in duration-200 ${
            syncStatus.success 
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950' 
              : 'bg-rose-50 border-rose-300 text-rose-950'
          }`}>
            <div className="flex items-center gap-2 font-bold text-sm">
              {syncStatus.success ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-rose-600" />
              )}
              <span>{syncStatus.message}</span>
            </div>

            {syncStatus.success && (
              <div className="text-[11px] text-emerald-800 space-y-0.5 pt-1 border-t border-emerald-200/80">
                <div>• Phương thức kết nối: <strong className="font-mono">{syncStatus.source === 'google_api' ? 'Google Sheets REST API v4' : 'Google Sheets Cloud CSV/GViz'}</strong></div>
                <div>• Số nhân sự đã ghép đúng: <strong>{syncStatus.syncedCount} / {employees.length}</strong></div>
                {syncStatus.unmatchedEmployees && syncStatus.unmatchedEmployees.length > 0 && (
                  <div className="text-amber-800">• Lưu ý: Không tìm thấy nhân sự trùng khớp cho các dòng: {syncStatus.unmatchedEmployees.slice(0, 3).join(', ')}...</div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Auto Sync Settings */}
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-slate-500" />
            <span className="font-bold text-slate-700">Tự động kiểm tra cập nhật từ Sheet:</span>
          </div>

          <div className="flex items-center gap-1.5">
            {[
              { val: 0, label: 'Tắt' },
              { val: 5, label: '5 phút' },
              { val: 15, label: '15 phút' },
              { val: 30, label: '30 phút' },
            ].map((opt) => (
              <button
                key={opt.val}
                onClick={() => setAutoSyncInterval(opt.val)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition ${
                  autoSyncInterval === opt.val
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Instructions Guide */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-600 space-y-1.5">
          <div className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Định dạng bảng tính được hỗ trợ tự động:</span>
          </div>
          <div>• Cột <strong>Họ và tên</strong>: Khớp chính xác hoặc tương đối theo tên 28 CBCNV Cung Long Đại.</div>
          <div>• Cột ngày <strong>1 đến 30</strong>: Chứa mã ca trực đường sắt (<code>1</code>, <code>B1</code>, <code>B2</code>, <code>T1</code>, <code>T2</code>, <code>K1</code>, <code>K2</code>, <code>K3</code>, <code>L</code>, <code>P</code>, <code>OFF</code>...).</div>
          <div>• Bất cứ thay đổi nào trên Google Sheet sẽ được cập nhật đồng bộ vào Bảng chấm công, Lập lịch phân ca và Giám sát trực ban trên App.</div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition shadow-sm"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
