import React, { useState, useRef } from 'react';
import { 
  Users, Search, ShieldCheck, AlertCircle, Phone, MapPin, 
  Award, Calendar, Plus, ChevronRight, CheckCircle2, UserCheck,
  Edit3, Trash2, Camera, Upload, RefreshCw, X, Sparkles, Image as ImageIcon
} from 'lucide-react';
import { Employee, RoleCode } from '../types';

interface StaffTabProps {
  employees: Employee[];
  onSelectEmployee?: (emp: Employee) => void;
  onUpdateEmployee?: (emp: Employee) => void;
  onAddEmployee?: (emp: Employee) => void;
  onDeleteEmployee?: (empId: string) => void;
  onResetEmployees?: () => void;
}

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&h=200&q=80',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&h=200&q=80',
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&h=200&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=80',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&h=200&q=80',
];

const ROLE_OPTIONS: { code: RoleCode; title: string; dept: Employee['department'] }[] = [
  { code: 'CT', title: 'Cung trưởng', dept: 'Chỉ huy Cung' },
  { code: 'CP', title: 'Cung phó', dept: 'Chỉ huy Cung' },
  { code: 'DT', title: 'Công nhân Duy tu', dept: 'Tổ Duy tu' },
  { code: 'TĐ', title: 'Nhân viên Tuần đường', dept: 'Tổ Tuần đường' },
  { code: 'ĐN', title: 'Nhân viên Gác đường ngang', dept: 'Tổ Gác chắn' },
  { code: 'TC', title: 'Nhân viên Tuần cầu', dept: 'Tổ Tuần cầu' },
];

export const StaffTab: React.FC<StaffTabProps> = ({ 
  employees,
  onSelectEmployee,
  onUpdateEmployee,
  onAddEmployee,
  onDeleteEmployee,
  onResetEmployees,
}) => {
  const [search, setSearch] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('ALL');
  const [viewingEmployee, setViewingEmployee] = useState<Employee | null>(null);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form state for edit/create
  const [formData, setFormData] = useState<Partial<Employee>>({});

  const filtered = employees.filter(emp => {
    const matchRole = selectedRole === 'ALL' || emp.roleCode === selectedRole;
    const matchSearch = emp.name.toLowerCase().includes(search.toLowerCase()) || 
                        emp.code.toLowerCase().includes(search.toLowerCase()) ||
                        emp.phone.includes(search);
    return matchRole && matchSearch;
  });

  // Open Edit Modal
  const handleOpenEdit = (emp: Employee) => {
    setViewingEmployee(null);
    setEditingEmployee(emp);
    setIsCreating(false);
    setFormData({ ...emp });
  };

  // Open Create Modal
  const handleOpenCreate = () => {
    setViewingEmployee(null);
    setEditingEmployee(null);
    setIsCreating(true);
    const newCode = `LD-${String(employees.length + 1).padStart(3, '0')}`;
    setFormData({
      id: `emp-${Date.now()}`,
      code: newCode,
      name: '',
      roleCode: 'DT',
      roleTitle: 'Công nhân Duy tu',
      department: 'Tổ Duy tu',
      phone: '0912.345.xxx',
      birthYear: 1990,
      safetyCertExpiry: '2027-12-31',
      workLocation: 'Cung Long Đại',
      avatar: PRESET_AVATARS[0],
      status: 'active',
      salaryGrade: 3.5,
    });
  };

  // Handle avatar upload from local file
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          avatar: reader.result as string,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Role change updates corresponding title and department automatically
  const handleRoleChange = (roleCode: RoleCode) => {
    const matched = ROLE_OPTIONS.find(r => r.code === roleCode);
    setFormData(prev => ({
      ...prev,
      roleCode,
      roleTitle: matched ? matched.title : prev.roleTitle,
      department: matched ? matched.dept : prev.department,
    }));
  };

  // Save changes
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.name.trim()) {
      alert('Vui lòng nhập họ và tên nhân viên!');
      return;
    }

    const completeEmployee: Employee = {
      id: formData.id || `emp-${Date.now()}`,
      code: formData.code || `LD-${String(employees.length + 1).padStart(3, '0')}`,
      name: formData.name.trim(),
      roleCode: (formData.roleCode as RoleCode) || 'DT',
      roleTitle: formData.roleTitle || 'Công nhân Duy tu',
      department: formData.department || 'Tổ Duy tu',
      phone: formData.phone || '0912.345.xxx',
      birthYear: Number(formData.birthYear) || 1990,
      safetyCertExpiry: formData.safetyCertExpiry || '2027-12-31',
      workLocation: formData.workLocation || 'Cung Long Đại',
      avatar: formData.avatar || PRESET_AVATARS[0],
      status: (formData.status as any) || 'active',
      salaryGrade: Number(formData.salaryGrade) || 3.5,
    };

    if (isCreating) {
      if (onAddEmployee) {
        onAddEmployee(completeEmployee);
      }
    } else {
      if (onUpdateEmployee) {
        onUpdateEmployee(completeEmployee);
      }
    }

    setEditingEmployee(null);
    setIsCreating(false);
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Bento Header & Management Toolbar */}
      <div className="bg-white border border-slate-200/90 rounded-3xl p-5 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2 tracking-tight">
              <Users className="w-5 h-5 text-blue-600" />
              Danh Bạ & Quản Lý Thông Tin CBCNV
            </h2>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Chỉnh sửa thông tin họ tên, hình đại diện, số điện thoại, chức vụ và cấp bậc công tác Cung Long Đại.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {onResetEmployees && (
              <button
                onClick={onResetEmployees}
                className="px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition"
                title="Khôi phục danh sách gốc 28 nhân sự ban đầu"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Khôi phục gốc
              </button>
            )}
            <button
              onClick={handleOpenCreate}
              className="px-4 py-2 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition active:scale-95"
            >
              <Plus className="w-4 h-4" /> Thêm Nhân Sự Mới
            </button>
          </div>
        </div>

        {/* Search & Role Filter */}
        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm theo họ tên, số điện thoại hoặc mã nhân sự..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-2xl pl-10 pr-3.5 py-2.5 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {['ALL', 'CT', 'CP', 'DT', 'TĐ', 'ĐN', 'TC'].map(r => (
              <button
                key={r}
                onClick={() => setSelectedRole(r)}
                className={`px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition ${
                  selectedRole === r
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'bg-slate-50 text-slate-600 border border-slate-200/80 hover:bg-slate-100'
                }`}
              >
                {r === 'ALL' ? `Tất cả (${employees.length})` : r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Staff Bento Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {filtered.map(emp => (
          <div
            key={emp.id}
            className="bg-white hover:bg-slate-50/90 border border-slate-200/90 rounded-3xl p-4 sm:p-5 transition flex flex-col justify-between space-y-4 shadow-sm group hover:shadow-md"
          >
            <div className="flex items-start gap-3.5">
              <div className="relative shrink-0">
                <img
                  src={emp.avatar}
                  alt={emp.name}
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-slate-100 shadow-sm"
                />
                <button
                  onClick={() => handleOpenEdit(emp)}
                  className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md hover:bg-blue-700 transition"
                  title="Thay đổi hình nền/ảnh đại diện"
                >
                  <Camera className="w-3 h-3" />
                </button>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h3 
                    onClick={() => setViewingEmployee(emp)}
                    className="font-bold text-slate-900 text-sm truncate hover:text-blue-600 cursor-pointer transition"
                  >
                    {emp.name}
                  </h3>
                  <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-mono font-bold shrink-0 ${
                    emp.roleCode === 'CT' || emp.roleCode === 'CP' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                    emp.roleCode === 'DT' ? 'bg-sky-50 text-sky-700 border border-sky-200' :
                    emp.roleCode === 'TĐ' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                    emp.roleCode === 'ĐN' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                    'bg-purple-50 text-purple-700 border border-purple-200'
                  }`}>
                    {emp.roleCode}
                  </span>
                </div>
                
                <div className="text-xs text-slate-600 font-semibold mt-0.5 flex items-center justify-between">
                  <span>{emp.roleTitle}</span>
                  <span className="text-[10px] font-mono text-slate-400 font-normal">{emp.code}</span>
                </div>

                <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-1 truncate">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  {emp.workLocation}
                </div>
              </div>
            </div>

            {/* Bottom Meta, Phone & Edit Action */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs flex-wrap">
              <a
                href={`tel:${emp.phone}`}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-mono font-bold flex items-center gap-1.5 transition"
              >
                <Phone className="w-3 h-3 text-emerald-600" /> {emp.phone}
              </a>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleOpenEdit(emp)}
                  className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold flex items-center gap-1.5 transition border border-blue-200 shadow-sm"
                  title="Chỉnh sửa tên, ảnh đại diện, số điện thoại, chức danh"
                >
                  <Edit3 className="w-3 h-3" /> Sửa
                </button>
                {onSelectEmployee && (
                  <button
                    onClick={() => onSelectEmployee(emp)}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-sm"
                    title="Chọn nhân sự này làm người dùng hiện tại"
                  >
                    <UserCheck className="w-3 h-3" /> Chọn
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* VIEW EMPLOYEE DETAIL MODAL */}
      {viewingEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white border border-slate-200 w-full max-w-md rounded-3xl p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <img
                  src={viewingEmployee.avatar}
                  alt={viewingEmployee.name}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-blue-500 shadow-md"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-black text-slate-900 text-lg tracking-tight">{viewingEmployee.name}</h3>
                    <span className="px-2.5 py-0.5 rounded-lg bg-amber-100 text-amber-800 font-mono text-xs font-bold border border-amber-200">
                      {viewingEmployee.roleCode}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 font-medium">{viewingEmployee.roleTitle} • {viewingEmployee.department}</p>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">Mã NS: {viewingEmployee.code}</p>
                </div>
              </div>
              <button
                onClick={() => setViewingEmployee(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2.5 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-200/80">
                <span className="text-slate-500">Vị trí chốt trực:</span>
                <span className="font-bold text-slate-900">{viewingEmployee.workLocation}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/80">
                <span className="text-slate-500">Số điện thoại:</span>
                <span className="font-mono font-bold text-blue-600">{viewingEmployee.phone}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/80">
                <span className="text-slate-500">Năm sinh:</span>
                <span className="font-mono font-bold text-slate-800">{viewingEmployee.birthYear || '1985'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/80">
                <span className="text-slate-500">Hạn CC An toàn Chạy tàu:</span>
                <span className="font-mono font-bold text-emerald-600">{viewingEmployee.safetyCertExpiry}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Hệ số lương chức danh:</span>
                <span className="font-mono font-bold text-slate-900">{viewingEmployee.salaryGrade || 3.5}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleOpenEdit(viewingEmployee)}
                className="flex-1 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/20"
              >
                <Edit3 className="w-4 h-4" /> Chỉnh Sửa Thông Tin
              </button>
              <button
                onClick={() => setViewingEmployee(null)}
                className="px-5 py-3 rounded-2xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT / CREATE EMPLOYEE MODAL */}
      {(editingEmployee || isCreating) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm overflow-y-auto animate-in fade-in">
          <div className="bg-white border border-slate-200 w-full max-w-lg rounded-3xl p-6 space-y-5 shadow-2xl my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-black text-slate-900 text-base sm:text-lg tracking-tight flex items-center gap-2">
                  <Edit3 className="w-5 h-5 text-blue-600" />
                  {isCreating ? 'Thêm Mới Nhân Sự Cung Long Đại' : `Chỉnh Sửa Thông Tin: ${formData.name || 'Nhân viên'}`}
                </h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Cập nhật họ tên, ảnh đại diện/hình nền, số điện thoại, chức vụ và thông tin chốt trực.
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingEmployee(null);
                  setIsCreating(false);
                }}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              {/* Avatar Section */}
              <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-3">
                <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
                  <span>Ảnh đại diện / Hình nền chân dung:</span>
                  <span className="text-[11px] text-slate-400 font-normal">Tải ảnh hoặc chọn mẫu</span>
                </label>

                <div className="flex items-center gap-4">
                  <img
                    src={formData.avatar || PRESET_AVATARS[0]}
                    alt="Preview"
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-blue-500 shadow-md shrink-0"
                  />

                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
                      >
                        <Upload className="w-3.5 h-3.5 text-blue-600" /> Tải ảnh từ máy
                      </button>
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileUpload}
                        accept="image/*"
                        className="hidden"
                      />
                    </div>

                    <input
                      type="url"
                      placeholder="Hoặc dán đường link ảnh (URL)..."
                      value={formData.avatar || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, avatar: e.target.value }))}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-800 font-mono focus:ring-2 focus:ring-blue-500 focus:outline-none placeholder:text-slate-400"
                    />
                  </div>
                </div>

                {/* Preset Avatars Carousel */}
                <div className="pt-2 border-t border-slate-200/60">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Ảnh mẫu có sẵn:</div>
                  <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                    {PRESET_AVATARS.map((url, idx) => (
                      <img
                        key={idx}
                        src={url}
                        alt="Preset"
                        onClick={() => setFormData(prev => ({ ...prev, avatar: url }))}
                        className={`w-9 h-9 rounded-xl object-cover cursor-pointer border-2 transition ${
                          formData.avatar === url ? 'border-blue-600 scale-105 shadow-md' : 'border-transparent hover:border-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Basic Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Full Name */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Họ và Tên (*):</label>
                  <input
                    type="text"
                    required
                    value={formData.name || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Nguyễn Văn A..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* Phone Number */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Số Điện Thoại:</label>
                  <input
                    type="text"
                    value={formData.phone || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="0912.345.xxx"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-mono font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* Role Code & Title */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Mã Chức Danh:</label>
                  <select
                    value={formData.roleCode || 'DT'}
                    onChange={(e) => handleRoleChange(e.target.value as RoleCode)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none cursor-pointer"
                  >
                    {ROLE_OPTIONS.map(r => (
                      <option key={r.code} value={r.code}>
                        {r.code} - {r.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Job Title (Customizable) */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Chức Danh Đầy Đủ:</label>
                  <input
                    type="text"
                    value={formData.roleTitle || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, roleTitle: e.target.value }))}
                    placeholder="Cung trưởng / Công nhân Duy tu..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* Work Location */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Vị Trí Chốt Trực:</label>
                  <input
                    type="text"
                    value={formData.workLocation || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, workLocation: e.target.value }))}
                    placeholder="Cung Long Đại, Gác chắn Km600+700..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* Employee Code */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Mã Nhân Sự (Mã thẻ):</label>
                  <input
                    type="text"
                    value={formData.code || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, code: e.target.value }))}
                    placeholder="LD-001"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-mono font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* Birth Year */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Năm Sinh:</label>
                  <input
                    type="number"
                    value={formData.birthYear || 1990}
                    onChange={(e) => setFormData(prev => ({ ...prev, birthYear: Number(e.target.value) }))}
                    placeholder="1985"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-mono font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* Safety Certificate Expiry */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Hạn CC An Toàn Chạy Tàu:</label>
                  <input
                    type="date"
                    value={formData.safetyCertExpiry || '2027-12-31'}
                    onChange={(e) => setFormData(prev => ({ ...prev, safetyCertExpiry: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-mono font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Delete / Actions Buttons */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                {!isCreating && editingEmployee && onDeleteEmployee ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm(`Bạn có chắc chắn muốn xóa nhân sự "${editingEmployee.name}" khỏi danh sách?`)) {
                        onDeleteEmployee(editingEmployee.id);
                        setEditingEmployee(null);
                      }
                    }}
                    className="px-3.5 py-2.5 rounded-2xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold flex items-center gap-1.5 border border-red-200 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Xóa
                  </button>
                ) : <div />}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingEmployee(null);
                      setIsCreating(false);
                    }}
                    className="px-4 py-2.5 rounded-2xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition"
                  >
                    Hủy bỏ
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-blue-500/20 transition active:scale-95"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Lưu Thay Đổi
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
