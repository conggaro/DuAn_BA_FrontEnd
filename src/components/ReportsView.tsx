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
  Line,
  AreaChart,
  Area
} from 'recharts';
import {
  FileSpreadsheet,
  FileDown,
  Printer,
  Calendar,
  Filter,
  GraduationCap
} from 'lucide-react';

export default function ReportsView() {
  const [selectedYear, setSelectedYear] = useState('2026');
  const [selectedDept, setSelectedDept] = useState('ALL');
  const [selectedLevel, setSelectedLevel] = useState('ALL');

  // Chart Mock Data 1: Trình độ học vấn (Pie)
  const educationData = [
    { name: 'Tiến sĩ (Doctorate)', value: 42, color: '#722ED1' },
    { name: 'Thạc sĩ (Masters)', value: 380, color: '#2F54EB' },
    { name: 'Đại học (Bachelors)', value: 1240, color: '#1677FF' },
    { name: 'Cao đẳng (Associate)', value: 185, color: '#13C2C2' },
    { name: 'Chứng chỉ nghề nghiệp', value: 604, color: '#FA8C16' }
  ];

  // Chart Mock Data 2: Bằng cấp theo phòng ban (Bar)
  const departmentWorkload = [
    { name: 'Phần mềm / R&D', 'Đại học/Thạc sĩ': 380, 'Chứng chỉ kỹ thuật': 420 },
    { name: 'PMO / Dự án', 'Đại học/Thạc sĩ': 95, 'Chứng chỉ kỹ thuật': 180 },
    { name: 'Nhân sự (HR)', 'Đại học/Thạc sĩ': 45, 'Chứng chỉ kỹ thuật': 30 },
    { name: 'Tài chính / Kế toán', 'Đại học/Thạc sĩ': 32, 'Chứng chỉ kỹ thuật': 12 },
    { name: 'Marketing / Sale', 'Đại học/Thạc sĩ': 60, 'Chứng chỉ kỹ thuật': 28 }
  ];

  // Chart Mock Data 3: Xu hướng chứng chỉ hết hạn (Line/Area Chart)
  const expiryTrendsData = [
    { name: 'T7/26', 'AWS Cloud': 12, 'Project Management': 4, 'Toefl/IELTS': 20 },
    { name: 'T8/26', 'AWS Cloud': 8, 'Project Management': 14, 'Toefl/IELTS': 12 },
    { name: 'T9/26', 'AWS Cloud': 18, 'Project Management': 9, 'Toefl/IELTS': 15 },
    { name: 'T10/26', 'AWS Cloud': 25, 'Project Management': 11, 'Toefl/IELTS': 32 },
    { name: 'T11/26', 'AWS Cloud': 9, 'Project Management': 6, 'Toefl/IELTS': 10 },
    { name: 'T12/26', 'AWS Cloud': 31, 'Project Management': 19, 'Toefl/IELTS': 45 }
  ];

  const handleExport = (fileExtension: string) => {
    alert(`[Mô phỏng] Đang lập hóa đơn dữ liệu và đóng ký số số liệu của năm ${selectedYear} dưới tệp .${fileExtension}. Quá trình xuất hoàn thiện!`);
  };

  return (
    <div className="flex-1 p-6 lg:p-10 bg-slate-50 space-y-6 animate-in fade-in duration-200">
      
      {/* Header and exports option panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Thống kê & Báo cáo Học vị Nhân lực
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Báo cáo trực quan sâu về trình độ học vị của cán bộ, mật độ chứng chỉ hành nghề và định hướng kế hoạch đào tạo gia hạn.
          </p>
        </div>

        {/* Global Export Options */}
        <div className="flex gap-2">
          <button
            onClick={() => handleExport('xlsx')}
            className="flex items-center gap-1.5 px-3 py-2 border border-slate-300 text-slate-600 hover:bg-slate-50 text-xs font-bold rounded-lg transition"
          >
            <FileSpreadsheet className="h-4 w-4 text-emerald-600" />
            <span>Xuất Excel</span>
          </button>
          <button
            onClick={() => handleExport('pdf')}
            className="flex items-center gap-1.5 px-3 py-2 border border-slate-300 text-slate-600 hover:bg-slate-50 text-xs font-bold rounded-lg transition"
          >
            <FileDown className="h-4 w-4 text-red-601 text-red-600" />
            <span>Xuất PDF</span>
          </button>
          <button
            onClick={() => handleExport('csv')}
            className="flex items-center gap-1.5 px-3 py-2 border border-slate-300 text-slate-600 hover:bg-slate-50 text-xs font-bold rounded-lg transition"
          >
            <Printer className="h-4 w-4 text-blue-600" />
            <span>CSV / In ấn</span>
          </button>
        </div>
      </div>

      {/* Robust filters ribbon */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row items-center gap-4">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 shrink-0">
          <Filter className="h-4 w-4 text-[#1677FF]" />
          <span>Lọc dữ liệu báo cáo:</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full">
          
          {/* Year select */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase shrink-0">Năm tài khóa</span>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full text-xs p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1677FF] bg-slate-50 cursor-pointer"
            >
              <option value="2026">Năm 2026 (Kỳ hiện tại)</option>
              <option value="2025">Năm 2025</option>
              <option value="2024">Năm 2024</option>
            </select>
          </div>

          {/* Department filter */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase shrink-0">Phòng ban</span>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full text-xs p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1677FF] bg-slate-50 cursor-pointer"
            >
              <option value="ALL">Tất cả đơn vị</option>
              <option value="tech">Phần mềm / R&D</option>
              <option value="pmo">Ban dự án PMO</option>
              <option value="hr">Khối Nhân tài HR</option>
            </select>
          </div>

          {/* Level filter */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase shrink-0">Loại bằng học vị</span>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full text-xs p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1677FF] bg-slate-50 cursor-pointer"
            >
              <option value="ALL">Tất cả trình độ</option>
              <option value="higher">Đại học / Sau đại học</option>
              <option value="cert">Chứng chỉ nghiệp vụ ngắn hạn</option>
            </select>
          </div>

        </div>
      </div>

      {/* Multiple Recharts charts grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Chart A: Trình độ học vấn phân bố (Pie chart) */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <GraduationCap className="h-4.5 w-4.5 text-[#1677FF]" />
              Phân bố Trình độ Học vấn (Tổng thể)
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Tỷ lệ cơ cấu học lý lịch nhân vật cán bộ</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            <div className="md:col-span-7 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={educationData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {educationData.map((entry, index) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value} học vị`} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="md:col-span-5 text-xs space-y-2.5">
              <h4 className="font-bold text-slate-500 uppercase text-[10px] tracking-widest pb-1 border-b border-slate-100">Giá trị kê khai:</h4>
              {educationData.map((item) => (
                <div key={item.name} className="flex justify-between items-center text-[11px]">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: item.color }}></span>
                    <span className="text-slate-600 font-medium">{item.name}</span>
                  </span>
                  <span className="font-bold text-slate-800 font-mono">{item.value}</span>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Chart B: Bằng cấp theo phòng ban công tác (Bar grid) */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Bản đồ Chứng chỉ / Học vị theo Phòng ban</h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Mật độ chứng chỉ chuyên ngành kỹ năng của từng bộ phận</p>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentWorkload} margin={{ top: 10, right: 10, left: -15, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={9} fontStyle="bold" tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} />
                <Tooltip />
                <Legend iconType="rect" wrapperStyle={{ fontSize: 10, paddingTop: 10 }} />
                <Bar dataKey="Đại học/Thạc sĩ" fill="#1677FF" radius={[3, 3, 0, 0]} />
                <Bar dataKey="Chứng chỉ kỹ thuật" fill="#13C2C2" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart C: Line/Area chart mapping Expiration counts */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4 lg:col-span-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Dự báo Xu hướng gia hạn Chứng chỉ theo Tháng</h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Xu hướng chứng chỉ hành nghề cần tổ chức thi tái tục (Fiscal 2026)</p>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={expiryTrendsData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorAws" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1677FF" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#1677FF" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPmp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FA8C16" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#FA8C16" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={10} />
                <YAxis stroke="#94A3B8" fontSize={10} />
                <Tooltip />
                <Legend index={10} wrapperStyle={{ fontSize: 10 }} />
                <Area type="monotone" dataKey="AWS Cloud" stroke="#1677FF" fillOpacity={1} fill="url(#colorAws)" strokeWidth={2} />
                <Area type="monotone" dataKey="Project Management" stroke="#FA8C16" fillOpacity={1} fill="url(#colorPmp)" strokeWidth={2} />
                <Line type="monotone" dataKey="Toefl/IELTS" stroke="#52C41A" strokeWidth={2} dot={{ r: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
}
