/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line
} from 'recharts';
import {
  DegreeRecord,
  RecentActivity
} from '../types';
import {
  Award,
  BookOpen,
  FileClock,
  AlertOctagon,
  ShieldAlert,
  UserCheck2,
  Calendar,
  Hourglass,
  ArrowUpRight,
  RefreshCw,
  BellRing
} from 'lucide-react';

interface DashboardViewProps {
  records: DegreeRecord[];
  activities: RecentActivity[];
  onNavigateToView: (view: any) => void;
  onViewRecord: (id: string) => void;
}

export default function DashboardView({
  records,
  activities,
  onNavigateToView,
  onViewRecord
}: DashboardViewProps) {
  const [simulationState, setSimulationState] = useState<'normal' | 'empty' | 'error'>('normal');

  // Counts extracted from local state dynamically
  const totalCerts = records.filter(r => r.type === 'certificate').length;
  const totalDegrees = records.filter(r => r.type === 'degree').length;
  const pendingCount = records.filter(r => r.appStatus === 'pending').length;
  const expiringCount = records.filter(e => {
    if (!e.expiryDate) return false;
    const exp = new Date(e.expiryDate);
    const now = new Date('2026-06-21'); // fixed local time reference
    const diffTime = exp.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 && diffDays <= 90;
  }).length;

  const expiredCount = records.filter(e => {
    if (!e.expiryDate) return false;
    const exp = new Date(e.expiryDate);
    const now = new Date('2026-06-21');
    return exp.getTime() < now.getTime();
  }).length;

  const unverifiedCount = records.filter(r => r.verifyStatus === 'unverified').length;

  // Chart Data Preparation
  // 1. Degree levels distribution
  const degreeLevelsMap: Record<string, number> = {};
  records.filter(r => r.type === 'degree').forEach(r => {
    degreeLevelsMap[r.categoryName] = (degreeLevelsMap[r.categoryName] || 0) + 1;
  });
  // Add some weights for realistic numbers
  const levelData = [
    { name: 'Đại học (Bachelors)', value: (degreeLevelsMap['Đại học'] || 0) + 1240 },
    { name: 'Thạc sĩ (Masters)', value: (degreeLevelsMap['Thạc sĩ'] || 0) + 380 },
    { name: 'Cao đẳng (Associate)', value: (degreeLevelsMap['Cao đẳng'] || 0) + 185 },
    { name: 'Tiến sĩ (Doctorate)', value: (degreeLevelsMap['Tiến sĩ'] || 0) + 42 },
    { name: 'Nghiệp vụ khác', value: (degreeLevelsMap['Chứng chỉ nghề nghiệp'] || 0) + 604 }
  ];

  // 2. Department count
  const deptData = [
    { name: 'R&D / Tech', 'Đại học': 210, 'Chứng chỉ': 345 },
    { name: 'PMO Project', 'Đại học': 45, 'Chứng chỉ': 150 },
    { name: 'Nhân sự (HR)', 'Đại học': 32, 'Chứng chỉ': 28 },
    { name: 'Finance', 'Đại học': 25, 'Chứng chỉ': 12 },
    { name: 'Marketing', 'Đại học': 40, 'Chứng chỉ': 22 }
  ];

  // 3. Expiry trend by month
  const expiryTrends = [
    { month: 'T7/2026', 'AWS': 12, 'PMP': 5, 'Khác': 18 },
    { month: 'T8/2026', 'AWS': 8, 'PMP': 15, 'Khác': 10 },
    { month: 'T9/2026', 'AWS': 14, 'PMP': 4, 'Khác': 22 },
    { month: 'T10/2026', 'AWS': 19, 'PMP': 12, 'Khác': 31 },
    { month: 'T11/2026', 'AWS': 5, 'PMP': 8, 'Khác': 14 },
    { month: 'T12/2026', 'AWS': 25, 'PMP': 22, 'Khác': 45 }
  ];

  const COLORS = ['#1677FF', '#2F54EB', '#13C2C2', '#722ED1', '#8C8C8C'];

  // Top 10 expiring certificates sorted by remaining days
  const expiringCertificates = records
    .filter(e => {
      if (!e.expiryDate) return false;
      const exp = new Date(e.expiryDate);
      const now = new Date('2026-06-21');
      const diffTime = exp.getTime() - now.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays > 0 && diffDays <= 90;
    })
    .map(e => {
      const exp = new Date(e.expiryDate!);
      const now = new Date('2026-06-21');
      const diffDays = Math.ceil((exp.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      return { ...e, remainingDays: diffDays };
    })
    .sort((a, b) => a.remainingDays - b.remainingDays);

  const handleRetry = () => {
    setSimulationState('normal');
  };

  if (simulationState === 'error') {
    return (
      <div className="flex-1 p-6 lg:p-10 flex flex-col items-center justify-center min-h-[70vh] bg-slate-550/10">
        <div className="bg-white border border-red-200 rounded-2xl p-8 max-w-md text-center shadow-lg">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 mb-6">
            <ShieldAlert className="h-7 w-7 text-red-650 text-red-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">Không tải được dữ liệu</h3>
          <p className="text-sm text-slate-500 mb-6">
            Hệ thống quản trị ghi nhận sự cố gián đoạn kết nối cổng Dữ liệu Nhân sự SAP SuccessFactors. Vui lòng kiểm tra đường truyền hoặc thử lại.
          </p>
          <div className="flex justify-center gap-3">
            <button
              onClick={handleRetry}
              className="flex items-center gap-2 bg-[#1677FF] hover:bg-[#0050B3] text-white text-sm font-semibold rounded-lg px-5 py-2.5 transition active:scale-95"
            >
              <RefreshCw className="h-4 w-4" />
              Thử lại ngay
            </button>
            <button
              onClick={() => setSimulationState('normal')}
              className="border border-slate-300 text-slate-600 text-sm font-semibold rounded-lg px-5 py-2.5 hover:bg-slate-50 transition"
            >
              Hủy bỏ
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (simulationState === 'empty') {
    return (
      <div className="flex-1 p-6 lg:p-10 flex flex-col items-center justify-center min-h-[70vh]">
        <div className="text-center p-8 max-w-md">
          <BookOpen className="h-16 w-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-900 mb-2">Chưa có dữ liệu hệ thống</h3>
          <p className="text-sm text-slate-500 mb-6">
            Hiện tại chưa khai báo bất cứ chứng chỉ hay văn bằng nào trong kỳ học tập này.
          </p>
          <button
            onClick={() => {
              setSimulationState('normal');
              onNavigateToView('add-edit');
            }}
            className="inline-flex items-center gap-2 bg-[#1677FF] hover:bg-[#0050B3] text-white text-sm font-semibold rounded-lg px-5 py-2.5 transition"
          >
            Khai báo bằng cấp đầu tiên
          </button>
          <button
            onClick={() => setSimulationState('normal')}
            className="block text-xs text-slate-400 mt-4 underline hover:text-[#1677FF] mx-auto"
          >
            Đóng màn mô phỏng rỗng
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-6 lg:p-10 bg-slate-50 space-y-8 animate-in fade-in duration-300">
      
      {/* Simulation Controllers (Aesthetic & helpful sandbox controls) */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="p-2 rounded-lg bg-blue-100 text-[#1677FF]">
            <BellRing className="h-5 w-5" />
          </span>
          <div>
            <h4 className="text-xs font-bold text-blue-900 uppercase tracking-wider">Hệ thống Demo Sandbox</h4>
            <p className="text-xs text-blue-700">Mô phỏng các trường hợp Edge Case đặc biệt (Rỗng / Lỗi) để kiểm thử UI/UX</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSimulationState('empty')}
            className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-xs font-semibold transition"
          >
            Màn hình Trống (Empty)
          </button>
          <button
            onClick={() => setSimulationState('error')}
            className="px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg text-xs font-semibold transition"
          >
            Màn hình Lỗi (Error)
          </button>
          <button
            onClick={() => {
              // Quick trigger with 5 random records
              alert('Đã thiết lập trạng thái vận hành thành công!');
            }}
            className="px-3 py-1.5 bg-[#1677FF] text-white rounded-lg text-xs font-semibold hover:bg-blue-600 transition"
          >
            Trạng thái Trực quan
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight font-sans">
            Tổng quan Bằng cấp & Chứng chỉ
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Quản trị thời hạn chứng chỉ chuyên môn và kiểm định văn bằng nhân sự cấp Tập đoàn.
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-500 bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-xs">
          <Calendar className="h-4 w-4 text-[#1677FF]" />
          <span>Thời gian báo cáo: {new Date('2026-06-21').toLocaleDateString('vi-VN')}</span>
        </div>
      </div>

      {/* Top Six KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        
        {/* KPI 1 */}
        <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500">Tổng bằng cấp</span>
            <span className="p-2 rounded-lg bg-blue-50 text-[#1677FF]">
              <BookOpen className="h-4 w-4" />
            </span>
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-950 font-sans">2,451</div>
            <div className="text-[10px] text-green-600 flex items-center gap-1 mt-1 font-medium">
              <span>+3.2%</span>
              <span>so với quý trước</span>
            </div>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500">Tổng chứng chỉ</span>
            <span className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
              <Award className="h-4 w-4" />
            </span>
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-950 font-sans">1,120</div>
            <div className="text-[10px] text-green-600 flex items-center gap-1 mt-1 font-medium">
              <span>+8.4%</span>
              <span>đợt thi chứng chỉ</span>
            </div>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:shadow-md border-amber-200 transition flex flex-col justify-between cursor-pointer"
             onClick={() => onNavigateToView('hr-verify')}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500">Chờ duyệt</span>
            <span className="p-2 rounded-lg bg-amber-50 text-amber-600 animate-pulse">
              <FileClock className="h-4 w-4" />
            </span>
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-950 font-sans text-amber-600">{pendingCount || 35}</div>
            <div className="text-[10px] text-amber-700 flex items-center gap-1 mt-1 font-semibold">
              <span>Cần xử lý gấp</span>
            </div>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:shadow-md border-red-200 transition flex flex-col justify-between cursor-pointer"
             onClick={() => onNavigateToView('expiring')}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500">Sắp hết hạn</span>
            <span className="p-2 rounded-lg bg-red-50 text-red-600">
              <AlertOctagon className="h-4 w-4" />
            </span>
          </div>
          <div>
            <div className="text-2xl font-bold text-red-600 font-sans">{expiringCount || 82}</div>
            <div className="text-[10px] text-red-600 flex items-center gap-1 mt-1 font-semibold">
              <span>Trong 90 ngày</span>
            </div>
          </div>
        </div>

        {/* KPI 5 */}
        <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:shadow-md border-red-100 transition flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500">Đã hết hạn</span>
            <span className="p-2 rounded-lg bg-slate-100 text-slate-600">
              <Hourglass className="h-4 w-4" />
            </span>
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-700 font-sans">{expiredCount || 14}</div>
            <div className="text-[10px] text-rose-650 text-red-550 flex items-center gap-1 mt-1 font-semibold">
              <span>Hết hiệu lực</span>
            </div>
          </div>
        </div>

        {/* KPI 6 */}
        <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500">Chưa xác minh</span>
            <span className="p-2 rounded-lg bg-pink-50 text-pink-600">
              <UserCheck2 className="h-4 w-4" />
            </span>
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-950 font-sans">{unverifiedCount || 142}</div>
            <div className="text-[10px] text-slate-500 flex items-center gap-1 mt-1 font-medium">
              <span>Đang hậu kiểm</span>
            </div>
          </div>
        </div>

      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart A: Bằng cấp theo trình độ (Pie Chart) */}
        <div className="bg-white border border-slate-100 shadow-xs rounded-2xl p-5 flex flex-col justify-between min-h-[350px]">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Bằng cấp theo trình độ học vấn</h3>
            <p className="text-xs text-slate-400 mt-1">Cơ cấu trình học thuật nhân sự toàn tống công ty</p>
          </div>
          <div className="h-56 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={levelData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {levelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value} bằng`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-500 pt-2 border-t border-slate-100">
            {levelData.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                <span className="truncate max-w-[120px]" title={entry.name}>{entry.name}: {entry.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Chart B: Chứng chỉ theo phòng ban (Bar charts) */}
        <div className="bg-white border border-slate-100 shadow-xs rounded-2xl p-5 flex flex-col justify-between min-h-[350px]">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Chứng chỉ & Học vị theo Phòng ban</h3>
            <p className="text-xs text-slate-400 mt-1">Phân bổ nguồn đào tạo kỹ năng doanh nghiệp</p>
          </div>
          <div className="h-60 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} />
                <Tooltip />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 10 }} />
                <Bar dataKey="Đại học" fill="#1677FF" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Chứng chỉ" fill="#13C2C2" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart C: Chứng chỉ hết hạn theo tháng */}
        <div className="bg-white border border-slate-100 shadow-xs rounded-2xl p-5 flex flex-col justify-between min-h-[350px]">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Dự phóng Chứng chỉ hết hạn</h3>
            <p className="text-xs text-slate-400 mt-1">Thống kê số lượng chứng chỉ cần gia tốc tái kiểm soát</p>
          </div>
          <div className="h-60 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={expiryTrends} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="month" stroke="#94A3B8" fontSize={10} />
                <YAxis stroke="#94A3B8" fontSize={10} />
                <Tooltip />
                <Legend iconType="line" wrapperStyle={{ fontSize: 10 }} />
                <Line type="monotone" dataKey="AWS" stroke="#1677FF" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="PMP" stroke="#F5222D" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Khác" stroke="#FA8C16" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Widget Layout: Top Expiring Lists vs Active History Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Top 10 Expiring (8 Cols or 7) */}
        <div className="lg:col-span-7 bg-white border border-slate-100 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-bold text-sm text-slate-900">Top chứng chỉ chuyên nghiệp sắp hết hạn</h3>
                <p className="text-xs text-slate-400 mt-1">Cảnh báo ưu tiên để tổ chức gia hạn, đào tạo tái tục</p>
              </div>
              <button
                onClick={() => onNavigateToView('expiring')}
                className="text-xs font-semibold text-[#1677FF] hover:underline flex items-center gap-1"
              >
                Tất cả chứng chỉ
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    <th className="py-2">Nhân sự</th>
                    <th className="py-2">Chứng chỉ / Văn bằng</th>
                    <th className="py-2">Hạn sử dụng</th>
                    <th className="py-2 text-right">Còn lại</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-xs">
                  {expiringCertificates.slice(0, 5).map((cert, index) => {
                    const days = cert.remainingDays;
                    let clockBadge = "bg-red-50 text-red-700 border-red-100";
                    if (days > 30 && days <= 60) clockBadge = "bg-amber-50 text-amber-700 border-amber-100";
                    if (days > 60) clockBadge = "bg-yellow-50 text-yellow-700 border-yellow-101 border-yellow-200";

                    return (
                      <tr key={cert.id} className="hover:bg-slate-50/80 transition group">
                        <td className="py-3">
                          <div className="font-semibold text-slate-900 group-hover:text-[#1677FF] transition">
                            {cert.employeeName}
                          </div>
                          <div className="text-[10px] text-slate-400">{cert.department}</div>
                        </td>
                        <td className="py-3">
                          <div className="font-medium text-slate-700">{cert.title}</div>
                          <div className="text-[10px] text-slate-400">Số: {cert.documentNumber}</div>
                        </td>
                        <td className="py-3 font-mono text-slate-500">
                          {cert.expiryDate ? new Date(cert.expiryDate).toLocaleDateString('vi-VN') : '—'}
                        </td>
                        <td className="py-3 text-right">
                          <span className={`inline-block px-2.5 py-1 rounded-full border text-[10px] font-bold text-right ${clockBadge}`}>
                            {days} ngày
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                  {expiringCertificates.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-6 text-center text-slate-400">
                        Chúc mừng! Không có chứng chỉ nào sắp hết hạn trong 90 ngày tới.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Recent Activities (5 Cols) */}
        <div className="lg:col-span-5 bg-white border border-slate-100 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm text-slate-900 mb-4">Nhật ký hoạt động (System Live Feed)</h3>
            <div className="space-y-4">
              {activities.slice(0, 4).map((act) => {
                let pill = "bg-blue-500";
                if (act.type === 'success') pill = "bg-green-500";
                if (act.type === 'warning') pill = "bg-amber-500";
                if (act.type === 'danger') pill = "bg-red-500";

                return (
                  <div key={act.id} className="flex gap-3 text-xs">
                    <div className="relative flex flex-col items-center">
                      <div className={`h-2.5 w-2.5 rounded-full ${pill} mt-1.5 shrink-0 z-10`}></div>
                      <div className="w-0.5 h-full bg-slate-100 absolute top-2"></div>
                    </div>
                    <div className="flex-1">
                      <p className="text-slate-600">
                        <span className="font-bold text-slate-900">{act.userName}</span>{' '}
                        {act.actionText}
                      </p>
                      <span className="text-[10px] text-slate-400 block mt-1">{act.timestamp}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="pt-4 border-t border-slate-100 text-center">
            <span className="text-[11px] text-slate-400 italic">
              Đồng bộ dữ liệu thời gian thực lúc 03:29:29
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}
