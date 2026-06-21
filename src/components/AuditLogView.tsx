/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  AuditLogEntry
} from '../types';
import {
  mockAuditLogs
} from '../mockData';
import {
  ShieldAlert,
  Search,
  ChevronRight,
  User,
  Activity,
  ArrowRight,
  FileCheck,
  X,
  Laptop
} from 'lucide-react';

export default function AuditLogView() {
  const [logs, setLogs] = useState<AuditLogEntry[]>(mockAuditLogs);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLogId, setSelectedLogId] = useState<string | null>(null);

  const selectedLog = logs.find(l => l.id === selectedLogId) || null;

  const filteredLogs = logs.filter(log => {
    return (
      log.operatorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.targetName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.ipAddress.includes(searchTerm)
    );
  });

  return (
    <div className="flex-1 p-6 lg:p-10 bg-slate-50 space-y-6 animate-in fade-in duration-200">
      
      {/* Header info */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <ShieldAlert className="h-6.5 w-6.5 text-[#1677FF]" />
            Hồ sơ Audit Log tối mật
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Nhật ký kiểm toán ghi nhận mọi thay đổi của cán bộ quản lý và hệ thống đối với thông tin bằng cấp chứng chỉ nhân sự, đảm bảo tuân thủ tiêu chuẩn ISO 27001.
          </p>
        </div>
      </div>

      {/* Toolbar Search / Filter */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Tìm kiếm theo cán bộ, hành động, tên bằng cấp hoặc IP..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF] bg-slate-50/60"
          />
        </div>
        <div className="text-xs text-slate-400 font-mono">
          Tổng số bản ghi: {filteredLogs.length} events
        </div>
      </div>

      {/* Audit DataTable Ledger */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                <th className="py-3 px-4">Thời gian xảy ra</th>
                <th className="py-3 px-4">Người thao tác (ID)</th>
                <th className="py-3 px-4">Hành động tác động</th>
                <th className="py-3 px-4">Bằng/Chứng chỉ đích</th>
                <th className="py-3 px-4">Địa chỉ IP</th>
                <th className="py-3 px-4 text-center w-24">Biến thiên</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 transition duration-150">
                  <td className="py-4 px-4 font-mono text-slate-550 text-[11px]">
                    {new Date(log.timestamp).toLocaleString('vi-VN')}
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-bold text-slate-900 flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-[#1677FF]" />
                      {log.operatorName}
                    </div>
                    <div className="text-[10px] text-slate-400">{log.operatorRole}</div>
                  </td>
                  <td className="py-4 px-4 font-semibold text-slate-700">
                    {log.action}
                  </td>
                  <td className="py-4 px-4 truncate max-w-[220px]" title={log.targetName}>
                    <span className="font-bold text-slate-500 font-mono text-[10px] bg-slate-100 px-1.5 py-0.5 rounded mr-1">
                      {log.targetId}
                    </span>
                    {log.targetName}
                  </td>
                  <td className="py-4 px-4 font-mono text-slate-500">
                    {log.ipAddress}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button
                      onClick={() => setSelectedLogId(log.id)}
                      className="p-1 px-3 border border-slate-200 bg-slate-50 text-[#1677FF] hover:bg-blue-50 hover:border-blue-200 rounded font-bold text-[10px] transition"
                    >
                      So sánh
                    </button>
                  </td>
                </tr>
              ))}
              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    Không tìm thấy dấu vết kiểm toán nào khớp với từ khóa tìm kiếm.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Comparisons Slide-out Drawer (Side Draw Panel) */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs transition">
          <div className="w-full max-w-xl bg-white h-full shadow-2xl p-6 flex flex-col justify-between animate-in slide-in-from-right duration-250">
            
            {/* Drawer Header */}
            <div>
              <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-[#1677FF]" />
                  <h3 className="font-bold text-base text-slate-900">Chi tiết Biến động Dữ liệu</h3>
                </div>
                <button
                  onClick={() => setSelectedLogId(null)}
                  className="p-1.5 hover:bg-slate-100 text-slate-400 rounded-lg transition"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Log Metadata Cards */}
              <div className="grid grid-cols-2 gap-4 my-5 text-xs">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-150">
                  <span className="text-[10px] font-bold text-slate-400 block mb-0.5 uppercase">Tài khoản hành động</span>
                  <p className="font-bold text-slate-800">{selectedLog.operatorName}</p>
                  <p className="text-[10px] text-[#1677FF] font-medium mt-0.5">{selectedLog.operatorRole}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-150">
                  <span className="text-[10px] font-bold text-slate-400 block mb-0.5 uppercase">Nguồn kiểm toán (IP)</span>
                  <p className="font-mono font-bold text-slate-800 flex items-center gap-1">
                    <Laptop className="h-3.5 w-3.5 text-slate-400" />
                    {selectedLog.ipAddress}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">SHA256 Encrypted</p>
                </div>
              </div>

              {/* Targets detail */}
              <div className="border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
                <p><span className="font-bold text-slate-400">ID Văn bằng đích:</span> <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 font-bold">{selectedLog.targetId}</code></p>
                <p><span className="font-bold text-slate-400">Tên văn bằng:</span> <span className="font-bold text-slate-800">{selectedLog.targetName}</span></p>
                <p><span className="font-bold text-slate-400">Thao tác phê định:</span> <span className="font-extrabold text-[#1677FF]">{selectedLog.action}</span></p>
              </div>

              {/* Side-by-Side Before vs After diff view */}
              <div className="space-y-4 mt-6">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase tracking-wider">
                    Dữ liệu cũ (Before) <span className="bg-red-50 text-red-700 px-1.5 py-0.5 rounded text-[9px] font-bold">Lược bỏ</span>
                  </span>
                  <div className="bg-red-50/50 border border-red-200 p-3.5 rounded-xl text-xs font-mono text-red-800 leading-relaxed max-h-36 overflow-y-auto whitespace-pre-wrap">
                    {selectedLog.oldData || '— Không ghi nhận dữ liệu lịch sử đầu vào —'}
                  </div>
                </div>

                <div className="flex justify-center py-1">
                  <ArrowRight className="h-5 w-5 text-slate-450 rotate-90 md:rotate-0" />
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase tracking-wider">
                    Dữ liệu mới (After) <span className="bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded text-[9px] font-bold">Cập nhật</span>
                  </span>
                  <div className="bg-emerald-50/50 border border-emerald-200 p-3.5 rounded-xl text-xs font-mono text-emerald-800 leading-relaxed max-h-36 overflow-y-auto whitespace-pre-wrap">
                    {selectedLog.newData || '—'}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-slate-100 flex justify-end gap-2 text-xs">
              <button
                onClick={() => alert('Chữ ký số và biên lai kiểm toán hợp lệ.')}
                className="px-4 py-2 bg-slate-900 hover:bg-black text-slate-200 rounded-lg font-bold transition flex items-center gap-1.5"
              >
                <FileCheck className="h-4 w-4 text-amber-500" />
                Xác thực chữ ký số
              </button>
              <button
                onClick={() => setSelectedLogId(null)}
                className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition"
              >
                Đóng chi tiết
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
