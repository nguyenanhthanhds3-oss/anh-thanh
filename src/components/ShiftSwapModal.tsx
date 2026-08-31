import React, { useState } from 'react';
import { RefreshCw, X, Check, Users, Calendar, AlertCircle, ArrowRightLeft } from 'lucide-react';
import { Employee, ShiftCode, ShiftSwapRequest } from '../types';
import { SHIFT_LABELS } from '../data/mockData';

interface ShiftSwapModalProps {
  isOpen: boolean;
  onClose: () => void;
  employees: Employee[];
  currentEmployee: Employee;
  onSubmitSwap: (request: Omit<ShiftSwapRequest, 'id' | 'createdAt' | 'status'>) => void;
}

export const ShiftSwapModal: React.FC<ShiftSwapModalProps> = ({
  isOpen,
  onClose,
  employees,
  currentEmployee,
  onSubmitSwap,
}) => {
  const [targetEmpId, setTargetEmpId] = useState(
    employees.find(e => e.id !== currentEmployee.id && e.roleCode === currentEmployee.roleCode)?.id || employees[0]?.id
  );
  const [date, setDate] = useState('2026-09-18');
  const [originalShift, setOriginalShift] = useState<ShiftCode>('B2');
  const [targetShift, setTargetShift] = useState<ShiftCode>('B1');
  const [reason, setReason] = useState('');

  if (!isOpen) return null;

  const targetEmp = employees.find(e => e.id === targetEmpId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetEmp || !reason.trim()) return;

    onSubmitSwap({
      requesterId: currentEmployee.id,
      requesterName: `${currentEmployee.name} (${currentEmployee.roleCode})`,
      targetId: targetEmp.id,
      targetName: `${targetEmp.name} (${targetEmp.roleCode})`,
      date,
      originalShift,
      targetShift,
      reason: reason.trim(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white border border-slate-200 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center shadow-sm">
              <ArrowRightLeft className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-slate-900 text-base tracking-tight">Tạo Yêu Cầu Đổi Ca Trực</h3>
              <p className="text-xs text-slate-500 font-medium">Hoán đổi ca và chuyển Cung trưởng duyệt</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          {/* Current Requester */}
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between text-xs">
            <div>
              <span className="text-slate-500 font-medium">Người xin đổi ca:</span>
              <div className="font-bold text-slate-900 text-sm">{currentEmployee.name}</div>
            </div>
            <span className="px-3 py-1 rounded-xl bg-blue-100 text-blue-800 font-mono font-bold border border-blue-200">
              {currentEmployee.roleCode}
            </span>
          </div>

          {/* Select Target Colleague */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Chọn Đồng Nghiệp Đổi Ca (Cùng tổ đội):
            </label>
            <select
              value={targetEmpId}
              onChange={(e) => setTargetEmpId(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-2xl px-3.5 py-2.5 text-xs font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              {employees
                .filter(e => e.id !== currentEmployee.id)
                .map(emp => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name} - {emp.roleTitle} ({emp.roleCode})
                  </option>
                ))}
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Ngày Cần Đổi Ca:
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-2xl px-3.5 py-2.5 text-xs font-bold font-mono focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Shift Swap Pair */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Ca của bạn ({currentEmployee.roleCode}):
              </label>
              <select
                value={originalShift}
                onChange={(e) => setOriginalShift(e.target.value as ShiftCode)}
                className="w-full bg-amber-50 border border-amber-200 text-amber-900 font-bold font-mono rounded-2xl px-3 py-2 text-xs"
              >
                {(['1', 'K1', 'K2', 'K3', 'B1', 'B2', 'T1', 'T2', 'OFF'] as ShiftCode[]).map(s => (
                  <option key={s} value={s}>{s} - {SHIFT_LABELS[s]?.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Đổi lấy ca của đồng nghiệp:
              </label>
              <select
                value={targetShift}
                onChange={(e) => setTargetShift(e.target.value as ShiftCode)}
                className="w-full bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold font-mono rounded-2xl px-3 py-2 text-xs"
              >
                {(['1', 'K1', 'K2', 'K3', 'B1', 'B2', 'T1', 'T2', 'OFF'] as ShiftCode[]).map(s => (
                  <option key={s} value={s}>{s} - {SHIFT_LABELS[s]?.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Safety Check Notice */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 flex items-start gap-2.5 text-xs text-amber-900">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
            <p className="font-medium leading-relaxed">
              Hệ thống tự động kiểm tra khoảng cách giãn ca (&ge; 12 giờ) và đảm bảo không làm thiếu định biên an toàn chạy tàu trước khi trình Cung trưởng phê duyệt.
            </p>
          </div>

          {/* Reason Input */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Lý Do Đổi Ca (Bắt buộc):
            </label>
            <textarea
              required
              rows={2}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Nhập lý do: Có việc gia đình, bận thi sát hạch an toàn, hỗ trợ ca kíp..."
              className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-2xl p-3 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Footer Actions */}
          <div className="pt-2 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 rounded-2xl border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-bold transition"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="flex-1 py-3 px-4 rounded-2xl font-bold text-xs bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-500/20 flex items-center justify-center gap-1.5 transition"
            >
              <Check className="w-4 h-4" /> Gửi Yêu Cầu
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
