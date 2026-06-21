/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  DegreeRecord,
  Role
} from '../types';
import {
  Search,
  Filter,
  Plus,
  FileSpreadsheet,
  FileDown,
  Trash2,
  CheckCircle,
  Clock,
  XCircle,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Check,
  AlertTriangle,
  MailWarning
} from 'lucide-react';

interface DegreeListViewProps {
  records: DegreeRecord[];
  currentRole: Role;
  onAddNew: () => void;
  onEditRecord: (id: string) => void;
  onViewDetail: (id: string) => void;
  onApproveRecord: (id: string) => void;
  onRejectRecord: (id: string, reason: string) => void;
  onDeleteRecord: (id: string) => void;
}

export default function DegreeListView({
  records,
  currentRole,
  onAddNew,
  onEditRecord,
  onViewDetail,
  onApproveRecord,
  onRejectRecord,
  onDeleteRecord
}: DegreeListViewProps) {
  // Filters State
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [verifyFilter, setVerifyFilter] = useState('ALL');

  // Multi-Selection State (Bulk actions)
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Export Modals State
  const [exportingType, setExportingType] = useState<'excel' | 'pdf' | null>(null);
  const [exportCompleted, setExportCompleted] = useState(false);

  // Row Action Dropdown state
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  // Rejection Dialog inside row menu
  const [rejectionTargetId, setRejectionTargetId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  // Extract Departments dynamically for filter
  const departments = Array.from(new Set(records.map(r => r.department)));

  // Filter logic
  const filteredRecords = records.filter(record => {
    const matchesSearch =
      record.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.employeeCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.documentNumber.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDept = deptFilter === 'ALL' || record.department === deptFilter;
    const matchesType = typeFilter === 'ALL' || record.type === typeFilter;
    const matchesVerify = verifyFilter === 'ALL' || record.verifyStatus === verifyFilter;
    
    // Status Logic
    const isExpired = record.expiryDate && new Date(record.expiryDate) < new Date('2026-06-21');
    const matchesStatus =
      statusFilter === 'ALL' ||
      (statusFilter === 'expired' && isExpired) ||
      (!isExpired && record.appStatus === statusFilter);

    return matchesSearch && matchesDept && matchesType && matchesStatus && matchesVerify;
  });

  // Pagination bounds
  const totalItems = filteredRecords.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const paginatedRecords = filteredRecords.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(paginatedRecords.map(r => r.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedIds([...selectedIds, id]);
    } else {
      setSelectedIds(selectedIds.filter(item => item !== id));
    }
  };

  const getStatusBadge = (record: DegreeRecord) => {
    const isExpired = record.expiryDate && new Date(record.expiryDate) < new Date('2026-06-21');
    if (isExpired) {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-full bg-slate-100 text-slate-800 border border-slate-200">
          <Clock className="h-3 w-3" />
          Đã hết hạn
        </span>
      );
    }

    switch (record.appStatus) {
      case 'draft':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-full bg-gray-100 text-gray-700 border border-gray-200">
            Bản nháp
          </span>
         );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-full bg-amber-50 text-amber-700 border border-amber-200 animate-pulse">
            Chờ phê duyệt
          </span>
        );
      case 'approved':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-full bg-green-50 text-green-700 border border-green-200">
            <CheckCircle className="h-3 w-3" />
            Đã phê duyệt
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-full bg-red-50 text-red-700 border border-red-200">
            <XCircle className="h-3 w-3" />
            Bị từ chối
          </span>
        );
      case 'more_info':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
            Cần bổ sung
          </span>
        );
    }
  };

  const getVerifyBadge = (status: string) => {
    switch (status) {
      case 'verified':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold rounded-md bg-emerald-50 text-emerald-700 border border-emerald-100">
            Đã xác minh
          </span>
        );
      case 'failed':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold rounded-md bg-red-50 text-red-600 border border-red-100">
            Xác minh lỗi
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium rounded-md bg-slate-100 text-slate-500 border border-slate-200">
            Chưa xác minh
          </span>
        );
    }
  };

  const executeBulkApprove = () => {
    if (selectedIds.length === 0) return;
    selectedIds.forEach(id => onApproveRecord(id));
    alert(`Đã duyệt đồng loạt ${selectedIds.length} văn bằng chứng chỉ được chọn.`);
    setSelectedIds([]);
  };

  const executeBulkWarning = () => {
    if (selectedIds.length === 0) return;
    alert(`Hệ thống đã gửi email thông báo nhắc hạn tới ${selectedIds.length} nhân sự tương ứng.`);
    setSelectedIds([]);
  };

  return (
    <div className="flex-1 p-6 lg:p-10 bg-slate-50 space-y-6 animate-in fade-in duration-200">
      
      {/* Breadcrumb & Header Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="text-xs text-slate-400 font-medium flex items-center gap-2">
            <span>Hệ thống HRM</span>
            <span>&bull;</span>
            <span className="text-slate-600 font-semibold text-xs">Quản trị Trình độ & Bằng cấp</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mt-1 font-sans">
            Danh sách Bằng cấp & Chứng chỉ
          </h2>
        </div>

        {/* Create CTA Button (Employee/Admin can declare) */}
        {(currentRole === 'employee' || currentRole === 'admin') && (
          <button
            id="btn-add-qualification"
            onClick={onAddNew}
            className="flex items-center gap-2 p-3 text-sm font-semibold bg-[#1677FF] hover:bg-[#0050B3] text-white rounded-lg transition active:scale-95 shadow-lg shadow-blue-500/10 cursor-pointer"
          >
            <Plus className="h-4.5 w-4.5" />
            Khai báo Văn bằng/Chứng chỉ
          </button>
        )}
      </div>

      {/* Filter Panel Card (Unified design) */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-4">
        
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100 text-slate-700 font-bold text-sm">
          <Filter className="h-4 w-4 text-[#1677FF]" />
          <span>Bộ lọc nâng cao</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          
          {/* Quick Search */}
          <div className="relative">
            <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Tìm kiếm nhanh</label>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <input
                id="search-input"
                type="text"
                placeholder="Nhập tên, mã NV, số hiệu..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF] transition bg-slate-50/60"
              />
            </div>
          </div>

          {/* Dept Filter */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Đơn vị / Phòng ban</label>
            <select
              id="filter-dept"
              value={deptFilter}
              onChange={(e) => { setDeptFilter(e.target.value); setCurrentPage(1); }}
              className="w-full p-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF] transition cursor-pointer"
            >
              <option value="ALL">Tất cả phòng ban</option>
              {departments.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          {/* Type Filter */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Loại định dạng</label>
            <select
              id="filter-type"
              value={typeFilter}
              onChange={(e) => { setTypeFilter(e.target.value); setCurrentPage(1); }}
              className="w-full p-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF] transition cursor-pointer"
            >
              <option value="ALL">Tất cả loại hình</option>
              <option value="degree">Bằng cấp (Đại học/Thạc sĩ/Tiến sĩ)</option>
              <option value="certificate">Chứng chỉ chuyên nghiệp</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Trạng thái duyệt</label>
            <select
              id="filter-status"
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              className="w-full p-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF] transition cursor-pointer"
            >
              <option value="ALL">Tất cả trạng thái</option>
              <option value="pending">Chờ phê duyệt</option>
              <option value="approved">Đã phê duyệt</option>
              <option value="rejected">Bị từ chối</option>
              <option value="expired">Đã hết hạn sử dụng</option>
              <option value="more_info">Cần bổ sung hồ sơ</option>
              <option value="draft">Bản nháp</option>
            </select>
          </div>

          {/* Verification Status Filter */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Xác minh lý lịch (HR)</label>
            <select
              id="filter-verify"
              value={verifyFilter}
              onChange={(e) => { setVerifyFilter(e.target.value); setCurrentPage(1); }}
              className="w-full p-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF] transition cursor-pointer"
            >
              <option value="ALL">Tất cả xác minh (HR)</option>
              <option value="unverified">Chưa xác minh</option>
              <option value="verified">Đã kiểm định đúng</option>
              <option value="failed">Kiểm định không hợp lệ</option>
            </select>
          </div>

        </div>

        {/* Clean Filter Options */}
        {(searchTerm || deptFilter !== 'ALL' || typeFilter !== 'ALL' || statusFilter !== 'ALL' || verifyFilter !== 'ALL') && (
          <div className="flex justify-end">
            <button
              onClick={() => {
                setSearchTerm('');
                setDeptFilter('ALL');
                setTypeFilter('ALL');
                setStatusFilter('ALL');
                setVerifyFilter('ALL');
                setCurrentPage(1);
              }}
              className="text-xs font-semibold text-red-650 text-red-600 hover:underline cursor-pointer"
            >
              Xóa tất cả bộ lọc
            </button>
          </div>
        )}
      </div>

      {/* Bulk actions banner */}
      {selectedIds.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md animate-bounce">
          <div className="text-xs font-semibold text-blue-900">
            Đang chọn <span className="font-bold text-blue-800 underline">{selectedIds.length}</span> hàng loạt hồ sơ
          </div>
          <div className="flex gap-2">
            {(currentRole === 'hr' || currentRole === 'admin') && (
              <button
                onClick={executeBulkApprove}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1677FF] hover:bg-[#0050B3] text-white text-xs font-bold rounded-lg transition"
              >
                <Check className="h-3 w-3" />
                Duyệt nhanh tất cả
              </button>
            )}
            <button
              onClick={executeBulkWarning}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-lg transition"
            >
              <MailWarning className="h-3.5 w-3.5" />
              Gửi email nhắc nhở
            </button>
            <button
              onClick={() => setSelectedIds([])}
              className="px-3 py-1.5 border border-slate-300 hover:bg-white text-slate-600 text-xs font-semibold rounded-lg transition"
            >
              Hủy chọn
            </button>
          </div>
        </div>
      )}

      {/* Master Data Grid - Table (Desktop) / Cards (Mobile) */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        
        {/* Table Toolbar Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/40">
          <span className="text-xs font-bold text-slate-500">
            Hiển thị {paginatedRecords.length} / {totalItems} hồ sơ kết quả
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => { setExportingType('excel'); setExportCompleted(false); }}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 text-slate-600 text-xs font-bold rounded-lg hover:bg-slate-100 transition"
              title="Xuất bảng Excel"
            >
              <FileSpreadsheet className="h-4 w-4 text-emerald-600" />
              <span>Excel</span>
            </button>
            <button
              onClick={() => { setExportingType('pdf'); setExportCompleted(false); }}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 text-slate-600 text-xs font-bold rounded-lg hover:bg-slate-100 transition"
              title="Xuất bảng báo cáo PDF"
            >
              <FileDown className="h-4 w-4 text-red-650 text-red-600" />
              <span>Báo cáo PDF</span>
            </button>
          </div>
        </div>

        {/* Empty State Check */}
        {totalItems === 0 ? (
          <div className="p-16 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 mb-4 text-slate-400">
              <Search className="h-6 w-6" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 mb-1">Không tìm thấy dữ liệu phù hợp</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">
              Không có văn bằng chứng chỉ nào trùng khớp với từ khóa tìm kiếm hoặc phòng ban bạn đã chọn.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setDeptFilter('ALL');
                setTypeFilter('ALL');
                setStatusFilter('ALL');
                setVerifyFilter('ALL');
              }}
              className="px-4 py-2 text-xs font-semibold bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200 rounded-lg transition"
            >
              Đặt lại bộ lọc tìm kiếm
            </button>
          </div>
        ) : (
          <>
            {/* Desktop Table Layout */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                    <th className="py-3 px-4 text-center w-12">
                      <input
                        type="checkbox"
                        checked={paginatedRecords.length > 0 && paginatedRecords.every(r => selectedIds.includes(r.id))}
                        onChange={(e) => handleSelectAll(e.target.checked)}
                        className="rounded text-[#1677FF] border-slate-300 cursor-pointer"
                      />
                    </th>
                    <th className="py-3 px-4">Nhân viên / Phòng ban</th>
                    <th className="py-3 px-4">Loại hình / Danh mục</th>
                    <th className="py-3 px-4">Tên Bằng cấp / Chứng chỉ</th>
                    <th className="py-3 px-4">Số hiệu / Nơi cấp</th>
                    <th className="py-3 px-4">Thời gian hiệu lực</th>
                    <th className="py-3 px-4">Duyệt cấp</th>
                    <th className="py-3 px-4">Hậu kiểm</th>
                    <th className="py-3 px-4 text-center w-12">Hành động</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {paginatedRecords.map((item) => {
                    const isSelected = selectedIds.includes(item.id);
                    return (
                      <tr key={item.id} className={`hover:bg-blue-100/10 transition duration-150 ${isSelected ? 'bg-blue-50/40' : ''}`}>
                        <td className="py-3 px-4 text-center">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={(e) => handleSelectRow(item.id, e.target.checked)}
                            className="rounded text-[#1677FF] border-slate-300 cursor-pointer"
                          />
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-bold text-slate-900 hover:text-[#1677FF] transition cursor-pointer"
                               onClick={() => onViewDetail(item.id)}>
                            {item.employeeName}
                          </div>
                          <div className="text-[10px] text-slate-400">{item.employeeCode} &bull; {item.department}</div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`inline-block px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-widest ${
                            item.type === 'degree' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'
                          }`}>
                            {item.type === 'degree' ? 'Bằng Cấp' : 'Chứng Chỉ'}
                          </span>
                          <div className="text-[10.5px] font-bold text-slate-600 mt-1">{item.categoryName}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-semibold text-slate-900 hover:underline cursor-pointer"
                               onClick={() => onViewDetail(item.id)}>
                            {item.title}
                          </div>
                          <div className="text-[10px] text-slate-400 truncate max-w-[180px]">{item.major || 'Chuyên môn mở rộng'}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-mono text-slate-600">{item.documentNumber}</div>
                          <div className="text-[10px] text-slate-400 truncate max-w-[150px]">{item.issuer}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div><span className="text-[10px] text-slate-400">Từ:</span> {new Date(item.issueDate).toLocaleDateString('vi-VN')}</div>
                          {item.expiryDate ? (
                            <div><span className="text-[10px] text-slate-400">Đến:</span> {new Date(item.expiryDate).toLocaleDateString('vi-VN')}</div>
                          ) : (
                            <span className="text-[10px] font-bold text-green-600 uppercase">Vô thời hạn</span>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          {getStatusBadge(item)}
                        </td>
                        <td className="py-3 px-4">
                          {getVerifyBadge(item.verifyStatus)}
                        </td>
                        
                        {/* Action Buttons */}
                        <td className="py-3 px-4 text-center relative">
                          <div className="flex justify-center items-center gap-1.5">
                            <button
                              onClick={() => onViewDetail(item.id)}
                              className="p-1 hover:bg-slate-100 text-[#1677FF] rounded transition"
                              title="Xem chi tiết"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </button>

                            {/* Dropdown Menu Toggle */}
                            <div className="relative">
                              <button
                                onClick={() => setActiveMenuId(activeMenuId === item.id ? null : item.id)}
                                className="p-1 hover:bg-slate-100 text-slate-400 rounded transition"
                              >
                                <MoreVertical className="h-4 w-4" />
                              </button>

                              {activeMenuId === item.id && (
                                <div className="absolute right-0 mt-1 w-44 bg-white border border-slate-200 rounded-xl shadow-xl z-30 text-left py-1 font-medium animate-in fade-in duration-100">
                                  <button
                                    onClick={() => { onEditRecord(item.id); setActiveMenuId(null); }}
                                    className="w-full text-slate-700 text-xs hover:bg-slate-50 px-3 py-2 flex items-center gap-2"
                                  >
                                    Cập nhật / Sửa
                                  </button>
                                  {(currentRole === 'hr' || currentRole === 'admin') && item.appStatus === 'pending' && (
                                    <>
                                      <button
                                        onClick={() => { onApproveRecord(item.id); setActiveMenuId(null); }}
                                        className="w-full text-emerald-700 text-xs hover:bg-emerald-50 px-3 py-2 flex items-center gap-2 font-bold"
                                      >
                                        Duyệt ngay
                                      </button>
                                      <button
                                        onClick={() => { setRejectionTargetId(item.id); setActiveMenuId(null); }}
                                        className="w-full text-red-650 text-red-600 text-xs hover:bg-red-50 px-3 py-2 flex items-center gap-2 font-bold"
                                      >
                                        Từ chối duyệt
                                      </button>
                                    </>
                                  )}
                                  <button
                                    onClick={() => {
                                      if (confirm(`Bạn chắc chắn muốn xóa hồ sơ ${item.title}? Hành động này không thể hoàn tác.`)) {
                                        onDeleteRecord(item.id);
                                      }
                                      setActiveMenuId(null);
                                    }}
                                    className="w-full text-red-650 text-red-600 text-xs hover:bg-red-50 px-3 py-2 border-t border-slate-100 flex items-center gap-2"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                    Xóa hồ sơ
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Responsive Cards Layout */}
            <div className="md:hidden divide-y divide-slate-150 divide-slate-200 p-4 space-y-4">
              {paginatedRecords.map((item) => (
                <div key={item.id} className="bg-white border border-slate-100 rounded-xl p-4 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm leading-tight inline-block"
                          onClick={() => onViewDetail(item.id)}>
                        {item.employeeName}
                      </h4>
                      <p className="text-[10px] text-slate-400">{item.employeeCode} - {item.department}</p>
                    </div>
                    <div className="flex flex-col gap-1 items-end">
                      {getStatusBadge(item)}
                      {getVerifyBadge(item.verifyStatus)}
                    </div>
                  </div>

                  <div className="bg-slate-50 p-2.5 rounded-lg space-y-1.5 text-xs text-slate-600">
                    <p><span className="font-bold text-slate-500">Bằng/Chứng chỉ: </span> <span className="font-bold text-slate-900">{item.title}</span></p>
                    <p><span className="font-bold text-slate-500">Mã số hiệu: </span> <code className="font-mono bg-slate-200/50 px-1 rounded">{item.documentNumber}</code></p>
                    <p><span className="font-bold text-slate-500">Nơi cấp: </span> {item.issuer}</p>
                    <p><span className="font-bold text-slate-500">Xét duyệt: </span> {item.appStatus === 'approved' ? 'Thành công' : 'Chưa xử lý'}</p>
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <span className="text-[10px] text-slate-400">
                      Cấp ngày: {new Date(item.issueDate).toLocaleDateString('vi-VN')}
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => onViewDetail(item.id)}
                        className="px-2.5 py-1.5 bg-[#1677FF]/10 text-[#1677FF] text-xs font-bold rounded"
                      >
                        Chi tiết
                      </button>
                      <button
                        onClick={() => onEditRecord(item.id)}
                        className="px-2.5 py-1.5 border border-slate-200 text-slate-600 text-xs font-semibold rounded"
                      >
                        Sửa
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Controls */}
            <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between flex-col sm:flex-row gap-4 bg-slate-50/40">
              <span className="text-xs text-slate-500 font-medium">
                Dữ liệu trang {currentPage} / {totalPages}
              </span>
              <div className="flex gap-1">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  className="p-1 px-2.5 border border-slate-300 text-xs font-semibold text-slate-500 rounded hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent transition"
                >
                  <ChevronLeft className="h-4 w-4 inline mr-1" />
                  Trước
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`h-7 w-7 rounded text-xs font-bold transition ${
                      currentPage === page
                        ? 'bg-[#1677FF] text-white'
                        : 'border border-slate-300 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  className="p-1 px-2.5 border border-slate-300 text-xs font-semibold text-slate-500 rounded hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent transition"
                >
                  Sau
                  <ChevronRight className="h-4 w-4 inline ml-1" />
                </button>
              </div>
            </div>
          </>
        )}

      </div>

      {/* Row Rejection Reason popover modal */}
      {rejectionTargetId && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">Từ chối chuẩn bằng cấp nhân sự</h3>
            <div>
              <label className="text-xs font-bold text-slate-400 block mb-2 uppercase">Lý do từ chối (Bắt buộc)</label>
              <textarea
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Nêu rõ lý do từ chối (e.g. mờ số hiệu, sai ngày cấp, cần tải lại bản sắc nét...)"
                rows={4}
                className="w-full p-3 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1677FF] bg-slate-50"
              />
            </div>
            <div className="flex justify-end gap-2.5">
              <button
                onClick={() => { setRejectionTargetId(null); setRejectionReason(''); }}
                className="px-4 py-2 border border-slate-300 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 transition"
              >
                Hủy bỏ
              </button>
              <button
                disabled={!rejectionReason.trim()}
                onClick={() => {
                  onRejectRecord(rejectionTargetId, rejectionReason);
                  setRejectionTargetId(null);
                  setRejectionReason('');
                  alert('Đã cập nhật trạng thái từ chối duyệt để nhân sự chỉnh sửa.');
                }}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg transition disabled:opacity-40"
              >
                Xác nhận từ chối
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Export Simulation Overlay */}
      {exportingType && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 animate-in fade-in duration-300">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 w-full max-w-lg shadow-2xl space-y-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50">
              {exportingType === 'excel' ? (
                <FileSpreadsheet className="h-7 w-7 text-emerald-600" />
              ) : (
                <FileDown className="h-7 w-7 text-red-650 text-red-600" />
              )}
            </div>
            <h3 className="text-lg font-bold text-slate-900 mt-2">
              Xuất dữ liệu hồ sơ văn bằng nhân sự
            </h3>
            <p className="text-xs text-slate-500">
              Hệ thống đang trích xuất dữ liệu của <span className="font-bold text-slate-800">{filteredRecords.length}</span> kết quả phù hợp với các điều kiện đã lọc.
            </p>

            <div className="bg-slate-50 p-4 border border-slate-200 rounded-xl space-y-2 text-left text-xs max-h-56 overflow-y-auto">
              <h4 className="font-bold text-slate-700">Thông tin trích xuất:</h4>
              <ul className="space-y-1.5 text-slate-500">
                <li>&bull; <span className="font-semibold text-slate-600">Loại báo cáo:</span> {exportingType === 'excel' ? 'Bảng tính Excel (.xlsx)' : 'Báo cáo nhân lực (.pdf)'}</li>
                <li>&bull; <span className="font-semibold text-slate-600">Phòng ban:</span> {deptFilter === 'ALL' ? 'Tất cả phòng ban' : deptFilter}</li>
                <li>&bull; <span className="font-semibold text-slate-650 text-slate-600">Trạng thái:</span> {statusFilter === 'ALL' ? 'Tất cả' : statusFilter}</li>
                <li>&bull; <span className="font-semibold text-slate-600">Tài khoản thao tác:</span> {currentRole}</li>
                <li>&bull; <span className="font-semibold text-slate-600">Mã chữ ký số:</span> SECURE-DIGITAL-SHA256-SIGN</li>
              </ul>
            </div>

            {exportCompleted ? (
              <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-lg text-xs font-bold text-emerald-800 animate-pulse">
                &bull; Tải tệp thành công! File lưu trong thư mục Downloads của bạn.
              </div>
            ) : (
              <div className="text-xs text-slate-400 italic">Quá trình lập hồ sơ trực quan và xác minh dấu số sẽ mất ít giây.</div>
            )}

            <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
              <button
                onClick={() => { setExportingType(null); setExportCompleted(false); }}
                className="px-4 py-2 border border-slate-300 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 transition"
              >
                {exportCompleted ? 'Hoàn thành' : 'Hủy bỏ'}
              </button>
              {!exportCompleted && (
                <button
                  onClick={() => {
                    setExportCompleted(true);
                  }}
                  className="px-5 py-2 bg-[#1677FF] hover:bg-[#0050B3] text-white text-xs font-bold rounded-lg transition"
                >
                  Bắt đầu Tải tệp xuống
                </button>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
