import React, { useState } from 'react';
import { 
  FileText, Database, Shield, Cpu, MapPin, Calculator, Layers, Code, 
  CheckCircle, AlertTriangle, ArrowRight, Copy, Check, Terminal, 
  Workflow, Zap, Smartphone, Sparkles, Server, Flame, GitBranch, Key
} from 'lucide-react';

export const AnalysisDoc: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'domain' | 'architecture' | 'database' | 'algorithm' | 'gps' | 'payroll' | 'roadmap'>('domain');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Bento Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Báo Cáo Phân Tích Chuyên Sâu
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Kiến Trúc & Giải Pháp Xây Dựng App Quản Lý Nhân Sự Cung Cầu Đường
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
              Phân tích toàn diện từ bảng công thực tế <span className="text-amber-400 font-semibold">Cung Cầu Đường Long Đại</span>: Đặc thù nghiệp vụ đường sắt 24/7, kiến trúc Mobile Offline-First, Schema Cơ sở dữ liệu, Thuật toán xếp ca an toàn và Công thức tính lương.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 backdrop-blur-sm self-start md:self-auto shrink-0">
            <div className="text-center px-3.5 py-1.5 border-r border-slate-800">
              <div className="text-xs text-slate-400 font-medium">Quy mô mẫu</div>
              <div className="text-lg font-black text-amber-400 font-mono">28 Nhân sự</div>
            </div>
            <div className="text-center px-3.5 py-1.5 border-r border-slate-800">
              <div className="text-xs text-slate-400 font-medium">Chế độ trực</div>
              <div className="text-lg font-black text-emerald-400 font-mono">24/7 Khép kín</div>
            </div>
            <div className="text-center px-3.5 py-1.5">
              <div className="text-xs text-slate-400 font-medium">Độ phức tạp</div>
              <div className="text-lg font-black text-blue-400 font-mono">Cấp độ 4</div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bento Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {[
          { id: 'domain', label: '1. Nghiệp Vụ Đặc Thù', icon: Shield },
          { id: 'architecture', label: '2. Kiến Trúc App Mobile', icon: Smartphone },
          { id: 'database', label: '3. Thiết Kế Database (Schema)', icon: Database },
          { id: 'algorithm', label: '4. Thuật Toán Xếp Ca & An Toàn', icon: Cpu },
          { id: 'gps', label: '5. Chấm Công GPS & Chống Gian Lận', icon: MapPin },
          { id: 'payroll', label: '6. Công Thức Lương & Phụ Cấp', icon: Calculator },
          { id: 'roadmap', label: '7. Lộ Trình Phát Triển', icon: Workflow },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-white text-slate-600 border border-slate-200 shadow-sm hover:bg-slate-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Section Content Bento Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 text-slate-200 space-y-8 shadow-xl">
        
        {/* 1. DOMAIN ANALYSIS */}
        {activeSection === 'domain' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
                <Shield className="w-6 h-6 text-amber-400" />
                1. Phân Tích Nghiệp Vụ Đặc Thù Ngành Cầu Đường Sắt
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Bóc tách chi tiết cấu trúc nhân sự và định biên an toàn từ bảng công thực tế của Cung Cầu Đường Long Đại (Tháng 9/2026).
              </p>
            </div>

            {/* Role Breakdown Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-blue-500/20 text-blue-300 font-mono text-xs font-bold border border-blue-500/30">CT & CP (2 người)</span>
                  <span className="text-xs text-slate-400">Giờ hành chính + Trực chỉ huy</span>
                </div>
                <h3 className="font-semibold text-white">Chỉ Huy Cung (Cung Trưởng, Cung Phó)</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Chịu trách nhiệm toàn diện an toàn kỹ thuật, ký duyệt bảng chấm công, điều động thế ca khẩn cấp khi có sự cố bão lũ hoặc công nhân ốm/phép.
                </p>
                <div className="text-xs font-mono text-amber-400 bg-slate-900/60 p-2 rounded border border-slate-800">
                  Mã công: 1 (Làm việc 8h), L (Nghỉ lễ)
                </div>
              </div>

              <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-xs font-bold border border-amber-500/30">TĐ (4 người)</span>
                  <span className="text-xs text-slate-400">3 ca khép kín 24/7</span>
                </div>
                <h3 className="font-semibold text-white">Tổ Tuần Đường (Tuần Tra Tuyến)</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Đi bộ tuần tra dọc lý trình đường ray (Km625 - Km635), kiểm tra khe nối ray, đinh ốc, tà vẹt, chướng ngại vật trước giờ tàu chạy.
                </p>
                <div className="text-xs font-mono text-amber-400 bg-slate-900/60 p-2 rounded border border-slate-800">
                  Ca trực: K1 (Sáng 6h-14h), K2 (Chiều 14h-22h), K3 (Đêm 22h-6h + Phụ cấp đêm)
                </div>
              </div>

              <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold border border-emerald-500/30">ĐN (12 người)</span>
                  <span className="text-xs text-slate-400">2 ca 12 tiếng (Ngày/Đêm)</span>
                </div>
                <h3 className="font-semibold text-white">Tổ Gác Chắn Đường Ngang</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Trực tại các chốt gác chắn giao cắt đường bộ - đường sắt (Km628+300, Km630+150, Km632+800). Đóng mở barie an toàn khi đón/tiễn tàu.
                </p>
                <div className="text-xs font-mono text-amber-400 bg-slate-900/60 p-2 rounded border border-slate-800">
                  Ca trực: B1 (Ca ngày 07:00-19:00), B2 (Ca đêm 19:00-07:00)
                </div>
              </div>

              <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-purple-500/20 text-purple-300 font-mono text-xs font-bold border border-purple-500/30">TC (3 người)</span>
                  <span className="text-xs text-slate-400">2 ca 12 tiếng</span>
                </div>
                <h3 className="font-semibold text-white">Tổ Tuần Cầu (Cầu Long Đại)</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Bảo vệ kết cấu dầm cầu thép Long Đại Km629+500, đường dẫn 2 đầu cầu, chống người đi lại trái phép và kiểm tra xô lệch gối cầu.
                </p>
                <div className="text-xs font-mono text-amber-400 bg-slate-900/60 p-2 rounded border border-slate-800">
                  Ca trực: T1 (Tuần cầu ngày), T2 (Tuần cầu đêm)
                </div>
              </div>

              <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-sky-500/20 text-sky-300 font-mono text-xs font-bold border border-sky-500/30">DT (7 người)</span>
                  <span className="text-xs text-slate-400">Hành chính + Lực lượng dự phòng</span>
                </div>
                <h3 className="font-semibold text-white">Tổ Duy Tu (Bảo Dưỡng Đường Ray)</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Sửa chữa ray, chèn tà vẹt, kích nâng đường ray, dằn đá ballast. ĐẶC BIỆT: Đây là lực lượng dự bị chi viện thế ca K1/T2 khi người khác nghỉ phép/ốm!
                </p>
                <div className="text-xs font-mono text-amber-400 bg-slate-900/60 p-2 rounded border border-slate-800">
                  Mã công: 1 (Hành chính), có thể trực K1, T2 khi thế ca
                </div>
              </div>

              <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-rose-500/20 text-rose-300 font-mono text-xs font-bold border border-rose-500/30">Ký hiệu đặc biệt</span>
                  <span className="text-xs text-slate-400">Chế độ & Nghỉ phép</span>
                </div>
                <h3 className="font-semibold text-white">Các Ký Hiệu Khác Trên Bảng Công</h3>
                <div className="space-y-1 text-xs text-slate-300">
                  <div>• <strong className="text-rose-400">L</strong>: Nghỉ Lễ 2/9 hưởng 100% lương</div>
                  <div>• <strong className="text-yellow-400">P</strong>: Nghỉ phép năm (6-12 ngày)</div>
                  <div>• <strong className="text-pink-400">NS</strong>: Nghỉ thai sản (như chị Phan Thị Thảo)</div>
                  <div>• <strong className="text-teal-400">TH, Ô, H</strong>: Tập huấn, ốm đau, hội họp</div>
                </div>
              </div>
            </div>

            {/* Critical Railway Safety Rules */}
            <div className="bg-amber-950/30 border border-amber-500/40 rounded-xl p-5 space-y-3">
              <h3 className="text-amber-400 font-bold flex items-center gap-2 text-base">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                RÀNG BUỘC AN TOÀN ĐỊNH BIÊN CHẠY TÀU (BẮT BUỘC TRÊN APP)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="bg-slate-900/80 p-3 rounded-lg border border-amber-500/20">
                  <div className="font-bold text-white text-sm">B1 + T1 = 5 người / ngày</div>
                  <p className="text-slate-300 mt-1">Tổng quân số trực gác chắn ca ngày (B1) và tuần cầu ca ngày (T1) mỗi ngày luôn phải đúng bằng 5 người.</p>
                </div>
                <div className="bg-slate-900/80 p-3 rounded-lg border border-amber-500/20">
                  <div className="font-bold text-white text-sm">B2 + T2 = 5 người / ngày</div>
                  <p className="text-slate-300 mt-1">Tổng quân số trực gác chắn ca đêm (B2) và tuần cầu ca đêm (T2) mỗi ngày luôn phải đúng bằng 5 người.</p>
                </div>
                <div className="bg-slate-900/80 p-3 rounded-lg border border-amber-500/20">
                  <div className="font-bold text-white text-sm">K1 + K2 + K3 = 3 ca / ngày</div>
                  <p className="text-slate-300 mt-1">Hành lang tuần đường 24/7 luôn luôn có đủ 3 ca trực liên tục: K1 sáng, K2 chiều, K3 đêm.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. ARCHITECTURE */}
        {activeSection === 'architecture' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
                <Smartphone className="w-6 h-6 text-blue-400" />
                2. Kiến Trúc Ứng Dụng Di Động (Mobile-First Architecture)
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Đề xuất mô hình kỹ thuật tối ưu cho ứng dụng di động chạy trong môi trường đặc thù ngành đường sắt (sóng yếu, chạy tàu 24/7).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 space-y-4">
                <h3 className="font-bold text-white flex items-center gap-2 text-base">
                  <Layers className="w-5 h-5 text-indigo-400" />
                  Tech Stack Khuyên Dùng Cho Mobile
                </h3>
                <ul className="space-y-2.5 text-xs text-slate-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">Mobile Framework:</strong> React Native (với Expo SDK 52) hoặc Flutter. Ưu tiên React Native để tái sử dụng tối đa logic web/TS hiện có.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">Styling:</strong> NativeWind (Tailwind CSS for Mobile) giúp đồng bộ thiết kế nhanh chóng giữa Web & App.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">Local Database (Offline-First):</strong> WatermelonDB hoặc SQLite (expo-sqlite) lưu trữ toàn bộ lịch ca và logs chấm công trên máy.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">GPS & Geofencing:</strong> `expo-location` với chế độ geofence chạy ngầm và kiểm tra mock location chống gian lận.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">Push Notifications:</strong> Firebase Cloud Messaging (FCM) thông báo ca trực, cảnh báo giao ca và đơn đổi ca được duyệt.
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 space-y-4">
                <h3 className="font-bold text-white flex items-center gap-2 text-base">
                  <Zap className="w-5 h-5 text-amber-400" />
                  Cơ Chế Offline-First & Sync Engine
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Vì các trạm gác và tuyến tuần đường thường nằm ở khu vực đèo dốc sóng 4G chập chờn, ứng dụng BẮT BUỘC phải hoạt động theo mô hình <strong className="text-amber-300">Local-First (Ghi nhận trước, đồng bộ sau)</strong>:
                </p>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-2 text-xs font-mono text-slate-300">
                  <div className="text-blue-400 font-semibold">[Quy trình đồng bộ Offline]</div>
                  <div>1. Nhân viên nhấn Chấm công tại chốt gác</div>
                  <div>2. App mã hóa GPS + Timestamp + Thiết bị vào SQLite</div>
                  <div>3. Khi có mạng 4G / Wi-Fi Cung đường, SyncWorker tự động đẩy lên Cloud</div>
                  <div>4. Cung trưởng nhận realtime snapshot trên Dashboard</div>
                </div>
              </div>
            </div>

            {/* Mobile App Navigation Architecture */}
            <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-5 space-y-3">
              <h3 className="font-bold text-white text-base">Cấu Trúc 4 Tab Chính Trên Màn Hình Điện Thoại:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div className="bg-slate-900/80 p-3.5 rounded-lg border border-slate-800">
                  <div className="font-bold text-amber-400 mb-1">Tab 1: Bàn Làm Việc (Home)</div>
                  <p className="text-slate-300">Nút Chấm công GPS 1 chạm, radar ca trực hiện tại, danh sách đồng đội đang cùng ca, nút Báo sự cố an toàn.</p>
                </div>
                <div className="bg-slate-900/80 p-3.5 rounded-lg border border-slate-800">
                  <div className="font-bold text-blue-400 mb-1">Tab 2: Lịch Trực & Bảng Công</div>
                  <p className="text-slate-300">Xem lịch ca tháng, bảng công chi tiết từng ngày, theo dõi số công K3, công thực tế tích lũy trong tháng.</p>
                </div>
                <div className="bg-slate-900/80 p-3.5 rounded-lg border border-slate-800">
                  <div className="font-bold text-emerald-400 mb-1">Tab 3: Đổi Ca & Nghỉ Phép</div>
                  <p className="text-slate-300">Gửi yêu cầu hoán đổi ca cho đồng nghiệp cùng tổ, tạo đơn xin nghỉ phép (P), nghỉ ốm (Ô), theo dõi tiến độ duyệt.</p>
                </div>
                <div className="bg-slate-900/80 p-3.5 rounded-lg border border-slate-800">
                  <div className="font-bold text-purple-400 mb-1">Tab 4: Cung Đường & Hồ Sơ</div>
                  <p className="text-slate-300">Danh bạ 28 anh em trong Cung, hạn chứng chỉ an toàn chạy tàu, cài đặt thông báo, báo cáo lương sơ bộ.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. DATABASE SCHEMA */}
        {activeSection === 'database' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
                <Database className="w-6 h-6 text-emerald-400" />
                3. Thiết Kế Cơ Sở Dữ Liệu Chuyên Dụng (PostgreSQL / SQLite)
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Mô hình dữ liệu chuẩn hóa quan hệ giữa Nhân sự, Ca trực, Bảng công tháng, Chấm công GPS và Yêu cầu thế ca.
              </p>
            </div>

            <div className="relative bg-slate-950 rounded-xl border border-slate-800 p-4 font-mono text-xs text-slate-300 overflow-x-auto">
              <div className="flex justify-between items-center pb-3 mb-3 border-b border-slate-800">
                <span className="text-emerald-400 font-bold">// schema.sql - Railway HR Database Structure</span>
                <button
                  onClick={() => copyToClipboard(SQL_SCHEMA_CODE, 'sql_schema')}
                  className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs transition"
                >
                  {copiedCode === 'sql_schema' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedCode === 'sql_schema' ? 'Đã sao chép' : 'Sao chép SQL'}
                </button>
              </div>
              <pre className="text-slate-300 leading-relaxed overflow-x-auto">
                {SQL_SCHEMA_CODE}
              </pre>
            </div>
          </div>
        )}

        {/* 4. ALGORITHM & SAFETY */}
        {activeSection === 'algorithm' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
                <Cpu className="w-6 h-6 text-amber-400" />
                4. Thuật Toán Xếp Ca Tự Động & Kiểm Tra An Toàn (Safety Validation)
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Thuật toán bảo đảm an toàn chạy tàu: Tự động phát hiện thiếu người trực trạm gác hoặc vi phạm luật lao động.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-5 space-y-3">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  Quy Tắc Ràng Buộc (Constraints)
                </h3>
                <div className="space-y-2 text-xs text-slate-300">
                  <div className="p-2.5 bg-slate-900/80 rounded border border-slate-800">
                    <strong className="text-amber-400">1. Không đi ca liên tiếp &lt; 12 giờ:</strong> Nhân viên vừa trực ca đêm (B2 hoặc K3 hoặc T2) không được phép phân trực ngay ca sáng (B1, K1, T1) ngày hôm sau.
                  </div>
                  <div className="p-2.5 bg-slate-900/80 rounded border border-slate-800">
                    <strong className="text-emerald-400">2. Đủ định biên bắt buộc mỗi ngày:</strong>
                    <ul className="list-disc ml-4 mt-1 space-y-0.5">
                      <li>B1 + T1 == 5 (Gác chắn ngày + Tuần cầu ngày)</li>
                      <li>B2 + T2 == 5 (Gác chắn đêm + Tuần cầu đêm)</li>
                      <li>K1 + K2 + K3 == 3 (Tuần đường sáng, chiều, đêm)</li>
                    </ul>
                  </div>
                  <div className="p-2.5 bg-slate-900/80 rounded border border-slate-800">
                    <strong className="text-blue-400">3. Cơ chế thế ca tự động (Fallback Worker):</strong> Khi nhân viên Gác chắn (ĐN) hoặc Tuần cầu (TC) nghỉ phép, thuật toán sẽ ưu tiên điều động nhân sự từ <strong>Tổ Duy Tu (DT)</strong> sang trực thế ca.
                  </div>
                </div>
              </div>

              <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-5 space-y-3">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <Code className="w-5 h-5 text-blue-400" />
                  Mã Nguồn Kiểm Tra Ràng Buộc (TypeScript)
                </h3>
                <div className="bg-slate-950 p-3 rounded border border-slate-800 font-mono text-xs text-slate-300 overflow-x-auto max-h-72">
                  <pre>{`// Kiểm tra vi phạm an toàn theo ngày
export function validateDailySafety(dayShifts: DayAssignment[]) {
  const b1_t1 = dayShifts.filter(s => s.shift === 'B1' || s.shift === 'T1').length;
  const b2_t2 = dayShifts.filter(s => s.shift === 'B2' || s.shift === 'T2').length;
  const k_shifts = dayShifts.filter(s => ['K1','K2','K3'].includes(s.shift)).length;

  const alerts = [];
  if (b1_t1 !== 5) {
    alerts.push({ level: 'CRITICAL', msg: \`Thiếu/thừa ca ngày B1+T1: \${b1_t1}/5 người\` });
  }
  if (b2_t2 !== 5) {
    alerts.push({ level: 'CRITICAL', msg: \`Thiếu/thừa ca đêm B2+T2: \${b2_t2}/5 người\` });
  }
  if (k_shifts !== 3) {
    alerts.push({ level: 'CRITICAL', msg: \`Thiếu ca tuần đường: \${k_shifts}/3 ca\` });
  }
  return alerts;
}`}</pre>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5. GPS & GEOFENCE */}
        {activeSection === 'gps' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
                <MapPin className="w-6 h-6 text-rose-400" />
                5. Giải Pháp Chấm Công GPS & Chống Giả Mạo Vị Trí (Anti-Spoofing)
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Đảm bảo nhân viên có mặt thực tế tại trạm gác đường ngang và tuyến tuần đường ray khi giao nhận ca.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4.5 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold">1</div>
                <h3 className="font-semibold text-white">Bán Kính Geofencing 100m</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Thiết lập tọa độ tâm GPS cho từng chốt gác (Km628+300, Km630+150, Cầu Long Đại). Nhân viên chỉ được nhấn Check-in khi khoảng cách &le; 100 mét.
                </p>
              </div>

              <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4.5 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">2</div>
                <h3 className="font-semibold text-white">Chống Fake GPS (Mock Location)</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Sử dụng API Native (`isFromMockProvider` trên Android & `isSimulatedBySoftware` trên iOS) để phát hiện và chặn đứng ứng dụng giả mạo tọa độ.
                </p>
              </div>

              <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4.5 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">3</div>
                <h3 className="font-semibold text-white">Chụp Ảnh Giao Ca Trực Tiếp</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Bắt buộc chụp ảnh trực tiếp bằng Camera điện thoại kèm đóng dấu thời gian (Watermark GPS + Giờ giao ca) để Cung trưởng kiểm tra chéo.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 6. PAYROLL FORMULA */}
        {activeSection === 'payroll' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
                <Calculator className="w-6 h-6 text-purple-400" />
                6. Công Thức Tính Lương & Phụ Cấp Ngành Đường Sắt
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Cách tự động hóa bảng lương từ dữ liệu chấm công hàng ngày trên App điện thoại.
              </p>
            </div>

            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4 font-mono text-xs text-slate-200">
              <div className="text-amber-400 font-bold text-sm">
                Tổng Lương Thực Nhận = Lương Cơ Bản + Phụ Cấp Ca 3 (K3) + Phụ Cấp Độc Hại/Khu Vực + Lương Làm Thêm/Lễ - Các Khoản Giảm Trừ
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-900 p-3 rounded border border-slate-800 space-y-1.5">
                  <div className="text-blue-400 font-bold">1. Công Chuẩn Tháng:</div>
                  <div>• Ngày làm hành chính (Duy tu): 22 - 24 công/tháng</div>
                  <div>• Đi làm ngày lễ (L): Tính 300% lương theo Luật Lao động</div>
                  <div>• Nghỉ phép năm (P): Hưởng 100% lương cơ bản</div>
                </div>

                <div className="bg-slate-900 p-3 rounded border border-slate-800 space-y-1.5">
                  <div className="text-emerald-400 font-bold">2. Phụ Cấp Ca Đêm (K3):</div>
                  <div>• Tính thêm tối thiểu 30% lương giờ cho mỗi ca K3 (từ 22:00 đến 06:00 sáng).</div>
                  <div>• Ví dụ: Nhân viên có 8 ca K3 trong tháng &rarr; Tự động cộng 8 x Phụ cấp K3.</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 7. ROADMAP */}
        {activeSection === 'roadmap' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
                <Workflow className="w-6 h-6 text-teal-400" />
                7. Lộ Trình Triển Khai Phát Triển Ứng Dụng (4 Sprints)
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Kế hoạch từng bước từ bản vẽ nghiệp vụ đến triển khai ứng dụng thực tế trên điện thoại của anh em công nhân.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4.5 space-y-2">
                <span className="text-xs font-bold text-blue-400 px-2 py-0.5 rounded bg-blue-500/20">Sprint 1 (Tuần 1-2)</span>
                <h4 className="font-bold text-white text-sm">Hồ Sơ & Bảng Công Điện Tử</h4>
                <p className="text-xs text-slate-300">Xây dựng dữ liệu 28 nhân sự, import bảng công Excel, giao diện xem lịch ca trên mobile.</p>
              </div>

              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4.5 space-y-2">
                <span className="text-xs font-bold text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/20">Sprint 2 (Tuần 3-4)</span>
                <h4 className="font-bold text-white text-sm">Chấm Công GPS & Offline</h4>
                <p className="text-xs text-slate-300">Tích hợp Geofence trạm gác, lưu trữ Offline SQLite, đồng bộ dữ liệu tự động khi có 4G.</p>
              </div>

              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4.5 space-y-2">
                <span className="text-xs font-bold text-amber-400 px-2 py-0.5 rounded bg-amber-500/20">Sprint 3 (Tuần 5-6)</span>
                <h4 className="font-bold text-white text-sm">Đổi Ca & Phê Duyệt</h4>
                <p className="text-xs text-slate-300">Quy trình xin đổi ca, xin nghỉ phép, thông báo đẩy FCM, kiểm tra vi phạm an toàn định biên.</p>
              </div>

              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4.5 space-y-2">
                <span className="text-xs font-bold text-purple-400 px-2 py-0.5 rounded bg-purple-500/20">Sprint 4 (Tuần 7-8)</span>
                <h4 className="font-bold text-white text-sm">Tính Lương & Xuất Báo Cáo</h4>
                <p className="text-xs text-slate-300">Tự động tính phụ cấp K3, bảng lương dự kiến, xuất file PDF/Excel chuẩn ĐSVN để in ấn.</p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

const SQL_SCHEMA_CODE = `-- 1. Bảng Thông Tin Cung Đường Sắt
CREATE TABLE departments (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL, -- Cung Cầu Đường Long Đại
    code VARCHAR(20) UNIQUE NOT NULL,
    manager_name VARCHAR(100)
);

-- 2. Bảng Nhân Sự Cung Cầu Đường
CREATE TABLE employees (
    id VARCHAR(50) PRIMARY KEY,
    code VARCHAR(20) UNIQUE NOT NULL, -- LD-001
    full_name VARCHAR(100) NOT NULL,
    role_code VARCHAR(10) NOT NULL, -- CT, CP, DT, TĐ, ĐN, TC
    role_title VARCHAR(100) NOT NULL,
    department_id VARCHAR(50) REFERENCES departments(id),
    phone VARCHAR(20),
    safety_cert_expiry DATE, -- Hạn chứng chỉ an toàn chạy tàu
    default_post_id VARCHAR(50),
    salary_grade NUMERIC(3, 1),
    status VARCHAR(20) DEFAULT 'active' -- active, maternity, leave
);

-- 3. Bảng Vị Trí Chốt Gác & Tọa Độ GPS (Geofencing)
CREATE TABLE geofence_posts (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL, -- Gác chắn Km628+300
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    radius_meters INT DEFAULT 100,
    category VARCHAR(50) -- Trụ sở Cung, Chốt Gác, Chốt Tuần Cầu, v.v.
);

-- 4. Bảng Bảng Chấm Công Hàng Tháng
CREATE TABLE monthly_timesheets (
    id VARCHAR(50) PRIMARY KEY,
    month INT NOT NULL, -- 9
    year INT NOT NULL,  -- 2026
    department_id VARCHAR(50) REFERENCES departments(id),
    status VARCHAR(20) DEFAULT 'draft' -- draft, submitted, approved
);

-- 5. Bảng Chi Tiết Ca Trực Từng Ngày
CREATE TABLE daily_shift_records (
    id SERIAL PRIMARY KEY,
    timesheet_id VARCHAR(50) REFERENCES monthly_timesheets(id),
    employee_id VARCHAR(50) REFERENCES employees(id),
    day_of_month INT NOT NULL, -- 1..31
    shift_code VARCHAR(10) NOT NULL, -- 1, K1, K2, K3, B1, B2, T1, T2, L, P, NS, Ô
    is_modified_by_swap BOOLEAN DEFAULT FALSE,
    note TEXT
);

-- 6. Bảng Nhật Ký Chấm Công GPS Trên Điện Thoại
CREATE TABLE checkin_logs (
    id VARCHAR(50) PRIMARY KEY,
    employee_id VARCHAR(50) REFERENCES employees(id),
    shift_code VARCHAR(10) NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    distance_meters INT,
    post_id VARCHAR(50) REFERENCES geofence_posts(id),
    device_model VARCHAR(100),
    is_mock_location BOOLEAN DEFAULT FALSE,
    status VARCHAR(20) DEFAULT 'valid' -- valid, out_of_range, spoof_detected
);

-- 7. Bảng Yêu Cầu Đổi Ca & Nghỉ Phép
CREATE TABLE shift_swap_requests (
    id VARCHAR(50) PRIMARY KEY,
    requester_id VARCHAR(50) REFERENCES employees(id),
    target_id VARCHAR(50) REFERENCES employees(id),
    target_date DATE NOT NULL,
    original_shift VARCHAR(10) NOT NULL,
    target_shift VARCHAR(10) NOT NULL,
    reason TEXT,
    status VARCHAR(20) DEFAULT 'pending', -- pending, approved, rejected
    approved_by VARCHAR(50) REFERENCES employees(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);`;
