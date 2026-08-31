import React, { useState, useEffect } from 'react';
import { MapPin, CheckCircle, Shield, AlertTriangle, Camera, RefreshCw, X, Navigation, Compass } from 'lucide-react';
import { GEOFENCE_POSTS, SHIFT_LABELS } from '../data/mockData';
import { ShiftCode } from '../types';

interface GpsCheckinModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentEmployeeName: string;
  currentRoleCode: string;
  onSuccessCheckIn: (postName: string, shift: ShiftCode) => void;
}

export const GpsCheckinModal: React.FC<GpsCheckinModalProps> = ({
  isOpen,
  onClose,
  currentEmployeeName,
  currentRoleCode,
  onSuccessCheckIn,
}) => {
  const [selectedPost, setSelectedPost] = useState(GEOFENCE_POSTS[0]);
  const [selectedShift, setSelectedShift] = useState<ShiftCode>('B1');
  const [isLocating, setIsLocating] = useState(true);
  const [simulatedDistance, setSimulatedDistance] = useState(28); // 28 meters within geofence
  const [hasPhoto, setHasPhoto] = useState(false);
  const [isCheckingIn, setIsCheckingIn] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsLocating(true);
      setIsSuccess(false);
      setHasPhoto(false);
      const timer = setTimeout(() => {
        setIsLocating(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleConfirm = () => {
    setIsCheckingIn(true);
    setTimeout(() => {
      setIsCheckingIn(false);
      setIsSuccess(true);
      setTimeout(() => {
        onSuccessCheckIn(selectedPost.name, selectedShift);
        onClose();
      }, 1200);
    }, 800);
  };

  const isWithinGeofence = simulatedDistance <= selectedPost.radiusMeters;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white border border-slate-200 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-sm">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-slate-900 text-base tracking-tight">Chấm Công Định Vị GPS</h3>
              <p className="text-xs text-slate-500 font-medium">Xác thực ca trực tại Cung / Chốt Gác</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4 overflow-y-auto">
          {/* User Info Badge */}
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-500 font-medium">Nhân sự chấm công:</div>
              <div className="font-bold text-slate-900 text-sm">{currentEmployeeName}</div>
            </div>
            <span className="px-3 py-1 rounded-xl bg-amber-100 text-amber-800 font-mono text-xs font-bold border border-amber-200">
              {currentRoleCode}
            </span>
          </div>

          {/* Select Post */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Chọn Vị Trí Chốt Trực:
            </label>
            <select
              value={selectedPost.id}
              onChange={(e) => {
                const found = GEOFENCE_POSTS.find(p => p.id === e.target.value);
                if (found) setSelectedPost(found);
              }}
              className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-2xl px-3.5 py-2.5 text-xs font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              {GEOFENCE_POSTS.map(post => (
                <option key={post.id} value={post.id}>
                  {post.name} ({post.category})
                </option>
              ))}
            </select>
          </div>

          {/* Select Shift */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Chọn Ca Làm Việc:
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(['1', 'K1', 'K2', 'K3', 'B1', 'B2', 'T1', 'T2'] as ShiftCode[]).map(s => {
                const isSelected = selectedShift === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedShift(s)}
                    className={`py-2.5 px-1 rounded-xl text-xs font-bold font-mono transition ${
                      isSelected
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                        : 'bg-slate-50 text-slate-600 border border-slate-200/80 hover:bg-slate-100'
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-500 font-medium mt-1.5">
              {SHIFT_LABELS[selectedShift]?.name} - {SHIFT_LABELS[selectedShift]?.desc}
            </p>
          </div>

          {/* GPS Status Box */}
          <div className="bg-slate-900 text-white p-4 rounded-2xl border border-slate-800 space-y-3 shadow-sm">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 flex items-center gap-1.5 font-medium">
                <Compass className="w-4 h-4 text-blue-400 animate-spin" />
                Độ chính xác GPS vệ tinh:
              </span>
              <span className="text-emerald-400 font-mono font-bold">± 4.2 mét (Chính xác)</span>
            </div>

            {isLocating ? (
              <div className="flex items-center justify-center py-3 text-slate-400 text-xs gap-2 font-medium">
                <RefreshCw className="w-4 h-4 animate-spin text-blue-400" />
                Đang quét tọa độ vị trí thực tế...
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-300">Khoảng cách đến tâm chốt:</span>
                  <span className={`font-mono font-bold ${isWithinGeofence ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {simulatedDistance}m / Bán kính cho phép {selectedPost.radiusMeters}m
                  </span>
                </div>

                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${isWithinGeofence ? 'bg-emerald-500' : 'bg-rose-500'}`}
                    style={{ width: `${Math.min(100, (simulatedDistance / selectedPost.radiusMeters) * 100)}%` }}
                  />
                </div>

                <div className="flex items-center gap-2 pt-1 text-[11px]">
                  {isWithinGeofence ? (
                    <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                      <CheckCircle className="w-3.5 h-3.5" /> Nằm trong vùng hợp lệ của trạm gác
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-rose-400 font-medium">
                      <AlertTriangle className="w-3.5 h-3.5" /> Vượt quá bán kính quy định (Ngoài vùng)
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Photo Verification Mockup */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-700 shadow-sm">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">Ảnh Xác Thực Ca Trực</div>
                <div className="text-[11px] text-slate-500 font-medium">
                  {hasPhoto ? 'Đã chụp kèm Watermark thời gian' : 'Chụp ảnh chốt gác khi vào ca'}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setHasPhoto(!hasPhoto)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                hasPhoto 
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                  : 'bg-blue-600 hover:bg-blue-500 text-white shadow-sm'
              }`}
            >
              {hasPhoto ? 'Chụp lại' : 'Chụp ngay'}
            </button>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-5 bg-slate-50 border-t border-slate-200 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3 px-4 rounded-2xl border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-bold transition"
          >
            Hủy Bỏ
          </button>
          <button
            type="button"
            disabled={!isWithinGeofence || isCheckingIn || isSuccess}
            onClick={handleConfirm}
            className={`flex-1 py-3 px-4 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 transition shadow-md ${
              isSuccess
                ? 'bg-emerald-600 text-white'
                : !isWithinGeofence
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20'
            }`}
          >
            {isCheckingIn ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : isSuccess ? (
              <>
                <CheckCircle className="w-4 h-4" /> Đã Ghi Nhận!
              </>
            ) : (
              <>
                <Navigation className="w-4 h-4" /> Xác Nhận Check-In
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
