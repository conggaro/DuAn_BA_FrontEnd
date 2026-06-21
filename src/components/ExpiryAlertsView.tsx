/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  DegreeRecord
} from '../types';
import {
  AlertTriangle,
  Mail,
  Calendar,
  FileSpreadsheet,
  Clock,
  Send,
  Check,
  Search
} from 'lucide-react';

interface ExpiryAlertsViewProps {
  records: DegreeRecord[];
}

export default function ExpiryAlertsView({ records }: ExpiryAlertsViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [dispatchTargetId, setDispatchTargetId] = useState<string | null>(null);
  const [dispatchAllCompleted, setDispatchAllCompleted] = useState(false);
  
  // Expiry Calculations
  const calcDaysRemaining = (expiryStr?: string) => {
    if (!expiryStr) return 9999;
    const exp = new Date(expiryStr);
    const now = new Date('2026-06-21'); // standard current local time anchor
    const diffTime = exp.getTime() - now.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // Filter records with expirations details
  const expiringRecords = records
    .filter(r => r.expiryDate)
    .map(r => ({
      ...r,
      daysLeft: calcDaysRemaining(r.expiryDate)
    }))
    // filter only <= 90 days and matches search
    .filter(r => r.daysLeft > -365 && r.daysLeft <= 90)
    .filter(r => r.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) || r.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => a.daysLeft - b.daysLeft);

  // Expiry metric aggregates
  const countUnder30 = expiringRecords.filter(r => r.daysLeft > 0 && r.daysLeft <= 30).length;
  const countUnder60 = expiringRecords.filter(r => r.daysLeft > 30 && r.daysLeft <= 60).length;
  const countUnder90 = expiringRecords.filter(r => r.daysLeft > 60 && r.daysLeft <= 90).length;
  const countExpiredAlready = expiringRecords.filter(r => r.daysLeft <= 0).length;

  const getColorRule = (days: number) => {
    if (days <= 0) return {
      badge: 'bg-slate-100 text-slate-800 border-slate-300',
      text: 'text-slate-500 font-bold',
      sidebar: 'border-l-4 border-slate-500'
    };
    if (days <= 30) return {
      badge: 'bg-red-50 text-red-700 border-red-200',
      text: 'text-red-650 text-red-600 font-bold',
      sidebar: 'border-l-4 border-red-500'
    };
    if (days <= 60) return {
      badge: 'bg-orange-50 text-orange-700 border-orange-200',
      text: 'text-orange-655 text-orange-600 font-bold',
      sidebar: 'border-l-4 border-orange-500'
    };
    return {
      badge: 'bg-yellow-50 text-yellow-700 border-yellow-200',
      text: 'text-yellow-700 font-bold',
      sidebar: 'border-l-4 border-yellow-500'
    };
  };

  const handleSendSingleEmail = (record: any) => {
    setDispatchTargetId(record.id);
    setTimeout(() => {
      setDispatchTargetId(null);
      alert(`Đã soạn và gửi email nhắc nhở tự động thành công tới hòm thư nhân sự: ${record.employeeName} (${record.employeeCode}@enterprise.com).`);
    }, 800);
  };

  const handleSendAllEmails = () => {
    setDispatchAllCompleted(true);
    setTimeout(() => {
      setDispatchAllCompleted(false);
      alert(`Hệ thống CRM vừa hoàn thành gửi hàng loạt ${expiringRecords.length} email/SMS cảnh báo gia hạn tới nhân lực tương ứng.`);
    }, 1200);
  };

  return (
    <div className="flex-1 p-6 lg:p-10 bg-slate-50 space-y-6 animate-in fade-in duration-200">
      
      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Quản lý Thời hạn & Cảnh báo Chứng chỉ
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Theo dõi, lọc và gửi email nhắc nhở định kỳ cho nhân sự nắm giữ chứng chỉ sắp hết hạn trong 30-90 ngày.
          </p>
        </div>

        {/* Global Dispatch Button */}
        <button
          onClick={handleSendAllEmails}
          disabled={expiringRecords.length === 0}
          className="flex items-center gap-2 p-3 text-xs font-bold bg-[#1677FF] hover:bg-[#0050B3] text-white rounded-lg transition shadow-lg shadow-blue-500/10 disabled:opacity-45 cursor-pointer"
        >
          <Send className="h-4 w-4" />
          <span>Gửi Toàn bộ Email Cảnh báo</span>
        </button>
      </div>

      {/* Breakdown metric boxes representing 30, 60, 90 days expiration limits */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Box EXPIRED */}
        <div className="bg-white border-l-4 border-slate-400 rounded-2xl p-4 shadow-sm flex flex-col justify-between">
          <span className="text-[11px] font-bold text-slate-400 block uppercase">Đã quá hạn sử dụng</span>
          <div className="flex justify-between items-baseline mt-2">
            <span className="text-2xl font-black text-slate-700">{countExpiredAlready}</span>
            <span className="text-[10px] text-slate-400 underline font-medium">Cần thu hồi/Thi lại</span>
          </div>
        </div>

        {/* Box < 30 Days (RED) */}
        <div className="bg-white border-l-4 border-red-500 rounded-2xl p-4 shadow-sm flex flex-col justify-between">
          <span className="text-[11px] font-bold text-slate-400 block uppercase">Hết hạn trong 30 ngày (Đỏ)</span>
          <div className="flex justify-between items-baseline mt-2">
            <span className="text-2xl font-black text-red-600">{countUnder30}</span>
            <span className="text-[10px] text-red-600 font-bold bg-red-50 px-2 py-0.5 rounded">Nguy hiểm</span>
          </div>
        </div>

        {/* Box < 60 Days (ORANGE) */}
        <div className="bg-white border-l-4 border-orange-500 rounded-2xl p-4 shadow-sm flex flex-col justify-between">
          <span className="text-[11px] font-bold text-slate-400 block uppercase">Hết hạn trong 60 ngày (Cam)</span>
          <div className="flex justify-between items-baseline mt-2">
            <span className="text-2xl font-black text-orange-600">{countUnder60}</span>
            <span className="text-[10px] text-orange-600 font-bold bg-orange-50 px-2 py-0.5 rounded">Cảnh báo</span>
          </div>
        </div>

        {/* Box < 90 Days (YELLOW) */}
        <div className="bg-white border-l-4 border-yellow-500 rounded-2xl p-4 shadow-sm flex flex-col justify-between">
          <span className="text-[11px] font-bold text-slate-400 block uppercase">Hết hạn trong 90 ngày (Vàng)</span>
          <div className="flex justify-between items-baseline mt-2">
            <span className="text-2xl font-black text-yellow-600">{countUnder90}</span>
            <span className="text-[10px] text-yellow-600 font-bold bg-yellow-50 px-2.5 py-0.5 rounded">Lên kế hoạch</span>
          </div>
        </div>

      </div>

      {/* Main filter list ledger */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        
        {/* Table Search bar and toolbar */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm nhân sự hoặc tên chứng chỉ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:focus:ring-2 focus:ring-[#1677FF] bg-white transition"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Mốc thời điểm quét: 2026-06-21 (Thực tế)</span>
            <button
              onClick={() => alert('Xuất bảng thống kê cảnh báo hết hạn thành công.')}
              className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 transition flex items-center gap-1.5"
            >
              <FileSpreadsheet className="h-4 w-4 text-emerald-600" />
              Xuất danh sách
            </button>
          </div>
        </div>

        {/* Data list Table representing colour coding rules */}
        {expiringRecords.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-xs italic">
            Không tìm thấy chứng chỉ cảnh báo nào phù hợp với dữ liệu tìm kiếm.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-550/10 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 text-slate-400">
                  <th className="py-3 px-4">Nhân sự sở hữu</th>
                  <th className="py-3 px-4">Tên Chứng chỉ hụt hạn</th>
                  <th className="py-3 px-4">Số hiệu</th>
                  <th className="py-3 px-4">Ngày hết hạn</th>
                  <th className="py-3 px-4">Mốc đếm ngược</th>
                  <th className="py-3 px-4 text-center">Hành động nhắc hạn</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                {expiringRecords.map((item) => {
                  const days = item.daysLeft;
                  const colorsObj = getColorRule(days);

                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition duration-150">
                      <td className={`py-4 px-4 ${colorsObj.sidebar}`}>
                        <div className="font-bold text-slate-900">{item.employeeName}</div>
                        <div className="text-[10px] text-slate-400">{item.employeeCode} &bull; {item.department}</div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-semibold text-slate-800">{item.title}</div>
                        <div className="text-[10px] text-slate-400">Tổ chức: {item.issuer}</div>
                      </td>
                      <td className="py-4 px-4 font-mono font-bold text-slate-500">
                        {item.documentNumber}
                      </td>
                      <td className="py-4 px-4">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-slate-400" />
                          {new Date(item.expiryDate!).toLocaleDateString('vi-VN')}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] uppercase font-bold border ${colorsObj.badge} ${colorsObj.text}`}>
                          {days <= 0 ? 'Đã quá hạn sử dụng' : `Còn ${days} ngày`}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => handleSendSingleEmail(item)}
                            disabled={dispatchTargetId === item.id}
                            className="p-1 px-3 bg-[#1677FF]/10 text-[#1677FF] hover:bg-[#1677FF] hover:text-white transition rounded font-bold text-[10px] flex items-center gap-1.5 disabled:opacity-50"
                          >
                            <Mail className="h-3 w-3" />
                            Gửi Email
                          </button>
                          <button
                            onClick={() => alert(`Đã gửi thông báo đẩy (push notifications) lên mobile ứng dụng của ${item.employeeName}.`)}
                            className="p-1 px-3 border border-slate-200 text-slate-600 rounded text-[10px] font-semibold hover:bg-slate-50 transition"
                          >
                            Ping App
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

      </div>

    </div>
  );
}
