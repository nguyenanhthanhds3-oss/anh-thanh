import React, { useState } from 'react';
import { 
  ArrowRightLeft, ShieldCheck, Check, X, Clock, Plus, 
  AlertCircle, CheckCircle2, User, Calendar
} from 'lucide-react';
import { ShiftSwapRequest, LeaveRequest, Employee } from '../types';

interface RequestsTabProps {
  swapRequests: ShiftSwapRequest[];
  leaveRequests: LeaveRequest[];
  onApproveSwap: (id: string) => void;
  onRejectSwap: (id: string) => void;
  onApproveLeave: (id: string) => void;
  onRejectLeave: (id: string) => void;
  onOpenSwapModal: () => void;
}

export const RequestsTab: React.FC<RequestsTabProps> = ({
  swapRequests,
  leaveRequests,
  onApproveSwap,
  onRejectSwap,
  onApproveLeave,
  onRejectLeave,
  onOpenSwapModal,
}) => {
  const [subTab, setSubTab] = useState<'swaps' | 'leaves'>('swaps');

  return (
    <div className="space-y-4 pb-20">
      {/* Bento Header & Toggle */}
      <div className="bg-white border border-slate-200 rounded-3xl p-5 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">Đơn Từ & Phê Duyệt Ca Trực</h2>
            <p className="text-xs text-slate-500 font-medium mt-0.5">Xử lý yêu cầu hoán đổi ca và đơn xin nghỉ phép của công nhân viên đường sắt.</p>
          </div>
          <button
            onClick={onOpenSwapModal}
            className="px-4 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition shrink-0"
          >
            <Plus className="w-4 h-4" /> Xin Đổi Ca
          </button>
        </div>

        {/* Sub-tabs Bento Pills */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={() => setSubTab('swaps')}
            className={`py-2.5 px-4 rounded-2xl text-xs font-bold transition flex items-center justify-center gap-2 ${
              subTab === 'swaps'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'bg-slate-50 text-slate-600 border border-slate-200/80 hover:bg-slate-100'
            }`}
          >
            <ArrowRightLeft className="w-4 h-4" /> Đơn Đổi Ca ({swapRequests.length})
          </button>

          <button
            onClick={() => setSubTab('leaves')}
            className={`py-2.5 px-4 rounded-2xl text-xs font-bold transition flex items-center justify-center gap-2 ${
              subTab === 'leaves'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'bg-slate-50 text-slate-600 border border-slate-200/80 hover:bg-slate-100'
            }`}
          >
            <Calendar className="w-4 h-4" /> Đơn Xin Nghỉ Phép ({leaveRequests.length})
          </button>
        </div>
      </div>

      {/* SWAPS LIST */}
      {subTab === 'swaps' && (
        <div className="space-y-3">
          {swapRequests.map(req => {
            const isPending = req.status === 'pending';
            const isApproved = req.status === 'approved';

            return (
              <div
                key={req.id}
                className="bg-white border border-slate-200 rounded-3xl p-5 space-y-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-xl">
                      Ngày đổi: {req.date}
                    </span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                    isApproved
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : req.status === 'rejected'
                      ? 'bg-rose-50 text-rose-700 border-rose-200'
                      : 'bg-amber-50 text-amber-700 border-amber-200'
                  }`}>
                    {isApproved ? '✓ Đã Duyệt' : req.status === 'rejected' ? '✕ Từ Chối' : '⏳ Chờ Cung Trưởng Duyệt'}
                  </span>
                </div>

                {/* Swap Pair Details Bento Box */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
                  <div className="bg-white p-3 rounded-xl border border-slate-200/80">
                    <div className="text-[11px] text-slate-500 font-medium">Người xin đổi:</div>
                    <div className="font-bold text-slate-900 mt-0.5 text-sm">{req.requesterName}</div>
                    <div className="text-amber-700 font-mono font-bold mt-1 bg-amber-50 px-2 py-0.5 rounded inline-block">
                      Ca gốc: {req.originalShift}
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-slate-200/80">
                    <div className="text-[11px] text-slate-500 font-medium">Đổi sang ca của:</div>
                    <div className="font-bold text-slate-900 mt-0.5 text-sm">{req.targetName}</div>
                    <div className="text-emerald-700 font-mono font-bold mt-1 bg-emerald-50 px-2 py-0.5 rounded inline-block">
                      Ca nhận: {req.targetShift}
                    </div>
                  </div>
                </div>

                {/* Reason */}
                <div className="text-xs text-slate-600 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
                  <strong className="text-slate-900 font-bold">Lý do:</strong> {req.reason}
                </div>

                {/* Actions (for Cung Trưởng role) */}
                {isPending && (
                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={() => onRejectSwap(req.id)}
                      className="flex-1 py-2.5 rounded-2xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold transition"
                    >
                      Từ Chối
                    </button>
                    <button
                      onClick={() => onApproveSwap(req.id)}
                      className="flex-1 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-600/20 flex items-center justify-center gap-1.5 transition"
                    >
                      <Check className="w-4 h-4" /> Duyệt Đổi Ca
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* LEAVES LIST */}
      {subTab === 'leaves' && (
        <div className="space-y-3">
          {leaveRequests.map(leave => {
            const isApproved = leave.status === 'approved';
            return (
              <div
                key={leave.id}
                className="bg-white border border-slate-200 rounded-3xl p-5 space-y-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{leave.employeeName}</span>
                    <span className="px-2.5 py-0.5 rounded-lg bg-blue-50 text-blue-700 font-mono text-xs font-bold border border-blue-200">
                      {leave.roleCode}
                    </span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                    isApproved
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-amber-50 text-amber-700 border-amber-200'
                  }`}>
                    {isApproved ? '✓ Đã Phê Duyệt' : '⏳ Chờ Duyệt'}
                  </span>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-200/80">
                    <span className="text-slate-500">Loại nghỉ chế độ:</span>
                    <span className="font-bold text-amber-700">
                      {leave.type === 'P' ? 'Nghỉ Phép Năm (P)' : leave.type === 'NS' ? 'Nghỉ Thai Sản (NS)' : 'Nghỉ Ốm (Ô)'}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200/80">
                    <span className="text-slate-500">Thời gian nghỉ:</span>
                    <span className="font-mono font-bold text-slate-900">Từ {leave.fromDate} đến {leave.toDate} ({leave.daysCount} ngày)</span>
                  </div>
                  <div className="pt-1 text-slate-600">
                    <strong className="text-slate-900 font-bold">Lý do:</strong> {leave.reason}
                  </div>
                </div>

                {leave.status === 'pending' && (
                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={() => onRejectLeave(leave.id)}
                      className="flex-1 py-2.5 rounded-2xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold transition"
                    >
                      Từ Chối
                    </button>
                    <button
                      onClick={() => onApproveLeave(leave.id)}
                      className="flex-1 py-2.5 rounded-2xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1 shadow-md shadow-emerald-600/20 transition"
                    >
                      <Check className="w-4 h-4" /> Duyệt Nghỉ
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
