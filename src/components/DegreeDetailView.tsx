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
  ChevronLeft,
  Edit2,
  CheckCircle,
  XCircle,
  FileText,
  Clock,
  History,
  Info,
  ExternalLink,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

interface DegreeDetailViewProps {
  record: DegreeRecord;
  currentRole: Role;
  onBack: () => void;
  onEdit: (id: string) => void;
  onApprove: (id: string) => void;
  onReject: (id: string, reason: string) => void;
}

export default function DegreeDetailView({
  record,
  currentRole,
  onBack,
  onEdit,
  onApprove,
  onReject
}: DegreeDetailViewProps) {
  const [activeTab, setActiveTab] = useState<'info' | 'file' | 'approval' | 'audit'>('info');
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReasonText, setRejectReasonText] = useState('');

  const isExpired = record.expiryDate ? new Date(record.expiryDate) < new Date('2026-06-21') : false;

  const getStatusBadge = () => {
    if (isExpired) {
      return (
        <span className="px-3 py-1 text-xs font-bold rounded-full bg-slate-100 text-slate-800 border border-slate-200">
          Đã hết hạn
        </span>
      );
    }
    switch (record.appStatus) {
      case 'draft': return <span className="px-3 py-1 text-xs font-bold rounded-full bg-gray-100 text-gray-700">Hình thức: Nháp</span>;
      case 'pending': return <span className="px-3 py-1 text-xs font-bold rounded-full bg-amber-50 text-amber-700 border border-amber-200 animate-pulse">Chờ phê duyệt</span>;
      case 'approved': return <span className="px-3 py-1 text-xs font-bold rounded-full bg-green-50 text-green-700 border border-green-200">Đã phê duyệt</span>;
      case 'rejected': return <span className="px-3 py-1 text-xs font-bold rounded-full bg-red-50 text-red-700 border border-red-200">Từ chối duyệt</span>;
      case 'more_info': return <span className="px-3 py-1 text-xs font-bold rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">Cần bổ sung</span>;
    }
  };

  const getVerifyBadge = () => {
    switch (record.verifyStatus) {
      case 'verified': return <span className="px-2.5 py-1 text-xs font-bold rounded bg-emerald-50 text-emerald-700 border border-emerald-100">&bull; Xác minh thành công</span>;
      case 'failed': return <span className="px-2.5 py-1 text-xs font-bold rounded bg-red-50 text-red-650 border border-red-100">&bull; Nghi vấn lý lịch</span>;
      default: return <span className="px-2.5 py-1 text-xs font-medium rounded bg-slate-100 text-slate-500 border border-slate-200">&bull; Chưa hậu kiểm</span>;
    }
  };

  return (
    <div className="flex-1 p-6 lg:p-10 bg-slate-50 space-y-6 animate-in fade-in duration-200">
      
      {/* Detail Header & Action Trigger Navs */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 border border-slate-200 hover:bg-white text-slate-500 rounded-lg transition"
            title="Quay lại danh sách"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-slate-200 text-slate-600 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                {record.type === 'degree' ? 'Degree' : 'Certificate'}
              </span>
              <span>{getStatusBadge()}</span>
              <span>{getVerifyBadge()}</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mt-1">{record.title}</h2>
            <p className="text-xs text-slate-500 font-mono">ID Hồ sơ: {record.id} &bull; Tải lên ngày {new Date(record.createdAt).toLocaleDateString('vi-VN')}</p>
          </div>
        </div>

        {/* Dynamic actions dependent on Roles */}
        <div className="flex items-center gap-2">
          
          <button
            onClick={() => onEdit(record.id)}
            className="flex items-center gap-1.5 px-4.5 py-2.5 border border-slate-300 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-100 transition active:scale-95"
          >
            <Edit2 className="h-3.5 w-3.5 text-[#1677FF]" />
            Sửa hồ sơ
          </button>

          {(currentRole === 'hr' || currentRole === 'admin') && record.appStatus === 'pending' && (
            <>
              <button
                onClick={() => {
                  onApprove(record.id);
                  alert('Hồ sơ văn bằng đã được duyệt thành công.');
                }}
                className="flex items-center gap-1.5 px-4.5 py-2.5 bg-[#1677FF] hover:bg-[#0050B3] text-white text-xs font-bold rounded-lg transition active:scale-95"
              >
                <CheckCircle className="h-3.5 w-3.5" />
                Duyệt hồ sơ
              </button>
              <button
                onClick={() => setShowRejectModal(true)}
                className="flex items-center gap-1.5 px-4.5 py-2.5 bg-red-650 hover:bg-red-700 text-white text-xs font-bold rounded-lg transition active:scale-95"
              >
                <XCircle className="h-3.5 w-3.5" />
                Từ từ chối
              </button>
            </>
          )}

        </div>
      </div>

      {/* Main Layout containing Side Tab Navigation vs Right Timeline sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side Content & Tab (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Tabs Menu buttons */}
          <div className="flex border-b border-slate-200 bg-white p-1 rounded-xl shadow-xs">
            <button
              onClick={() => setActiveTab('info')}
              className={`flex-1 py-2.5 text-center text-xs font-bold rounded-lg transition ${
                activeTab === 'info' ? 'bg-[#1677FF] text-white shadow-sm' : 'text-slate-500 hover:text-[#1677FF]'
              }`}
            >
              <Info className="h-4 w-4 inline mr-1.5" />
              Thông tin chung
            </button>
            <button
              onClick={() => setActiveTab('file')}
              className={`flex-1 py-2.5 text-center text-xs font-bold rounded-lg transition ${
                activeTab === 'file' ? 'bg-[#1677FF] text-white shadow-sm' : 'text-slate-500 hover:text-[#1677FF]'
              }`}
            >
              <FileText className="h-4 w-4 inline mr-1.5" />
              File đính kèm
            </button>
            <button
              onClick={() => setActiveTab('approval')}
              className={`flex-1 py-2.5 text-center text-xs font-bold rounded-lg transition ${
                activeTab === 'approval' ? 'bg-[#1677FF] text-white shadow-sm' : 'text-slate-500 hover:text-[#1677FF]'
              }`}
            >
              <Clock className="h-4 w-4 inline mr-1.5" />
              Lịch sử phê duyệt
            </button>
            <button
              onClick={() => setActiveTab('audit')}
              className={`flex-1 py-2.5 text-center text-xs font-bold rounded-lg transition ${
                activeTab === 'audit' ? 'bg-[#1677FF] text-white shadow-sm' : 'text-slate-500 hover:text-[#1677FF]'
              }`}
            >
              <History className="h-4 w-4 inline mr-1.5" />
              Audit Log
            </button>
          </div>

          {/* Tab 1: Detailed General Information */}
          {activeTab === 'info' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
              
              {/* Box A: Employee Identity */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-[#1677FF] uppercase tracking-wider border-b border-slate-100 pb-1.5 flex items-center justify-between">
                  <span>Thông tin cán bộ sở hữu</span>
                  <span className="font-mono text-slate-400">Mã NV: {record.employeeCode}</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Họ tên nhân viên</span>
                    <p className="text-xs font-bold text-slate-900">{record.employeeName}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Phòng ban công tác</span>
                    <p className="text-xs font-bold text-slate-900">{record.department}</p>
                  </div>
                </div>
              </div>

              {/* Box B: Verification specifications */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-[#1677FF] uppercase tracking-wider border-b border-slate-100 pb-1.5">
                  Chi tiết văn bằng chứng chỉ
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Loại danh mục</span>
                    <p className="text-xs font-bold text-slate-900">{record.categoryName}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Số hiệu văn bằng (Serial)</span>
                    <p className="text-xs font-bold text-slate-900 font-mono">{record.documentNumber}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Quốc gia cấp phát</span>
                    <p className="text-xs font-bold text-slate-900">{record.country}</p>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5 text-slate-400">Trường / Đơn vị cấp bằng</span>
                    <p className="text-xs font-bold text-slate-900">{record.issuer}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5 text-slate-400">Ngày cấp phát</span>
                    <p className="text-xs font-bold text-slate-900">{new Date(record.issueDate).toLocaleDateString('vi-VN')}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5 text-slate-400">Ngày hết hạn</span>
                    <p className="text-xs font-bold text-slate-900">
                      {record.expiryDate ? new Date(record.expiryDate).toLocaleDateString('vi-VN') : 'Vô thời hạn'}
                    </p>
                  </div>

                  {record.type === 'degree' && (
                    <>
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5 text-slate-400">Chuyên ngành đào tạo</span>
                        <p className="text-xs font-bold text-slate-900">{record.major || 'Công nghệ Thông tin'}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5 text-slate-400">Hình thức đào tạo</span>
                        <p className="text-xs font-bold text-slate-900">{record.trainingType || 'Chính quy'}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5 text-slate-400">GPA tốt nghiệp / Xếp loại</span>
                        <p className="text-xs font-bold text-slate-900">
                          {record.classification || 'Giỏi'} {record.gpa ? `(${record.gpa})` : ''}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Note / Rejection justifications warnings */}
              {record.appStatus === 'rejected' && record.rejectReason && (
                <div className="bg-red-50 border border-red-200 p-4 rounded-xl flex items-start gap-2 text-xs">
                  <ShieldAlert className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-red-800">Lý do Hội đồng từ chối phê duyệt:</span>
                    <p className="text-red-700 mt-1 font-medium">{record.rejectReason}</p>
                  </div>
                </div>
              )}

              {record.appStatus === 'more_info' && record.moreInfoRequest && (
                <div className="bg-indigo-50 border border-indigo-200 p-4 rounded-xl flex items-start gap-2 text-xs">
                  <Info className="h-5 w-5 text-indigo-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-indigo-800">Yêu cầu bổ sung chứng từ từ HR:</span>
                    <p className="text-indigo-700 mt-1 font-medium">{record.moreInfoRequest}</p>
                  </div>
                </div>
              )}

              {record.notes && (
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Ghi chú từ ứng viên</span>
                  <p className="text-xs text-slate-600 bg-slate-50 p-3.5 rounded-lg border border-slate-150 leading-relaxed italic">{record.notes}</p>
                </div>
              )}

            </div>
          )}

          {/* Tab 2: High Resolution scan document preview */}
          {activeTab === 'file' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                <div>
                  <h3 className="text-sm font-bold text-slate-800">Bản sao văn học có chữ ký điện tử</h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">Tệp: {record.attachment?.name || 'Chưa cung cấp file đính kèm'}</p>
                </div>
                {record.attachment && (
                  <a
                    href={record.attachment.url}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 font-bold hover:bg-slate-200 rounded-lg text-xs text-slate-700 transition"
                  >
                    Xem link gốc
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              {record.attachment ? (
                <div className="relative border border-slate-200 rounded-xl overflow-hidden aspect-video bg-slate-100 flex items-center justify-center">
                  <img
                    src={record.attachment.url}
                    alt={record.attachment.name}
                    className="object-cover w-full h-full filter brightness-95"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-5 text-white">
                    <p className="text-sm font-bold tracking-tight">{record.attachment.name}</p>
                    <p className="text-xs text-slate-300 font-mono">Dung lượng: {record.attachment.size} &bull; Mã hóa tệp pháp quy</p>
                  </div>
                </div>
              ) : (
                <div className="p-10 text-center text-slate-400 text-xs italic">
                  Không có tài liệu minh chứng kèm theo văn phòng số hóa này.
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Detailed localized approval step summary */}
          {activeTab === 'approval' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
              <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2">Lịch trình giải duyệt hồ sơ</h3>
              
              <div className="space-y-4 relative pl-4 border-l border-slate-100">
                <div className="relative">
                  <div className="absolute -left-[21px] rounded-full bg-blue-500 h-2.5 w-2.5 border-2 border-white ring-4 ring-blue-105"></div>
                  <h4 className="text-xs font-bold text-slate-800">Cột mốc lập hồ sơ mới</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Khởi tạo bởi Employee {record.employeeName} - {new Date(record.createdAt).toLocaleString('vi-VN')}</p>
                </div>

                <div className="relative">
                  <div className="absolute -left-[21px] rounded-full bg-purple-500 h-2.5 w-2.5 border-2 border-white ring-4 ring-purple-105"></div>
                  <h4 className="text-xs font-bold text-slate-800">Trình kiểm dịch HR</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Chuyển trực tiếp lên Hội đồng Quản lý Học trình tuyển dụng</p>
                </div>

                {record.appStatus === 'approved' && (
                  <div className="relative">
                    <div className="absolute -left-[21px] rounded-full bg-emerald-500 h-2.5 w-2.5 border-2 border-white ring-4 ring-emerald-105"></div>
                    <h4 className="text-xs font-bold text-emerald-800">Xác thực thành công và Ban hành hồ sơ</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">HR kiểm định kỹ thuật con dấu thực địa và gắn cờ Approved.</p>
                  </div>
                )}

                {record.appStatus === 'rejected' && (
                  <div className="relative">
                    <div className="absolute -left-[21px] rounded-full bg-red-500 h-2.5 w-2.5 border-2 border-white ring-4 ring-red-105"></div>
                    <h4 className="text-xs font-bold text-red-700">Gặp sự cố - Từ chối lưu trữ</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">Hồ sơ đã bị tạm đình chỉ do nghi vấn thông tin. Lý do: {record.rejectReason}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tab 4: Localized Audit Logs entries */}
          {activeTab === 'audit' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2">Nhật ký tác động đặc thù (Security Audit)</h3>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      <th className="py-2">Thời gian</th>
                      <th className="py-2">Người thao tác</th>
                      <th className="py-2">Hành động</th>
                      <th className="py-2">Địa chỉ IP</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    <tr>
                      <td className="py-3 font-mono text-[11px]">21/06/2026 03:29:29</td>
                      <td className="py-3 font-semibold text-slate-800">{record.updatedBy}</td>
                      <td className="py-3">Cập nhật đặc tính văn bằng hành chính</td>
                      <td className="py-3 font-mono text-[11px]">192.168.12.80</td>
                    </tr>
                    <tr>
                      <td className="py-3 font-mono text-[11px] text-slate-400">12/03/2026 08:30:10</td>
                      <td className="py-3 font-semibold text-slate-800">Hệ thống tự động</td>
                      <td className="py-3 text-slate-500">Đối soát trường đại học</td>
                      <td className="py-3 font-mono text-[11px] text-slate-400">127.0.0.1</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>

        {/* Right Panel Timeline Sidebar (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Timeline Visual Progress Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2 flex justify-between items-center">
              <span>Luồng Giải quyết (Timeline)</span>
              <span className="text-[11px] font-bold text-[#1677FF] lowercase">step-by-step</span>
            </h3>

            <div className="space-y-6 relative pl-5 border-l border-slate-200">
              
              {/* Step 1 */}
              <div className="relative">
                <div className="absolute -left-[26px] top-1.5 h-3 w-3 bg-green-500 rounded-full border-2 border-white ring-2 ring-green-100"></div>
                <div className="text-xs">
                  <div className="font-bold text-slate-900">01/03/2025</div>
                  <div className="text-slate-500 mt-1">Đệ trình văn bằng sơ cấp</div>
                  <div className="text-[10px] text-indigo-600 font-bold mt-0.5">&bull; Đóng vai: {record.employeeName}</div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative">
                <div className={`absolute -left-[26px] top-1.5 h-3 w-3 rounded-full border-2 border-white ring-2 ${
                  record.appStatus === 'approved' ? 'bg-green-500 ring-green-100' : 'bg-amber-500 ring-amber-100'
                }`}></div>
                <div className="text-xs">
                  <div className="font-bold text-slate-900">12/03/2025</div>
                  <div className="text-slate-500 mt-1">Chương trình thẩm thư mục tiêu</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Xác minh mộc số hiệu gốc</div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative animate-in slide-in-from-left">
                <div className={`absolute -left-[26px] top-1.5 h-3 w-3 rounded-full border-2 border-white ring-2 ${
                  record.appStatus === 'approved' ? 'bg-green-500 ring-green-100' : 'bg-red-500 ring-red-100'
                }`}></div>
                <div className="text-xs">
                  <div className="font-bold text-slate-900">21/06/2026</div>
                  <div className="text-slate-500 mt-1">Đấu nối quyết định: {record.appStatus.toUpperCase()}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Hoàn thành phê chuẩn, đóng hồ sơ</div>
                </div>
              </div>

            </div>
          </div>

          {/* Compliance and verification advice block */}
          <div className="bg-slate-900 text-slate-100 rounded-2xl p-5 shadow-lg space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500">Bảo mật & Quyền lợi doanh nghiệp</h4>
            <p className="text-[11px] text-slate-350 leading-relaxed font-sans">
              Mọi thay đổi trên văn bằng của nhân viên đều được gắn khóa ký điện tử của HR Admin và được đồng bộ trực tiếp lên cơ sở dữ liệu nhân sự tập trung nhằm loại bỏ triệt để các hành vi gian lận hồ sơ năng lực.
            </p>
            <div className="flex items-center gap-2 text-[10px] text-slate-400 border-t border-slate-800 pt-2 font-mono">
              <span>Status Ledger: ENFORCED</span>
            </div>
          </div>

        </div>

      </div>

      {/* Reject modal inside detail */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">Từ chối chuẩn bằng cấp nhân sự</h3>
            <div>
              <label className="text-xs font-bold text-slate-400 block mb-2 uppercase">Lý do từ chối (Bắt buộc)</label>
              <textarea
                value={rejectReasonText}
                onChange={(e) => setRejectReasonText(e.target.value)}
                placeholder="Nêu rõ lý do từ chối phát hành hồ sơ này..."
                rows={4}
                className="w-full p-3 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1677FF] bg-slate-50"
              />
            </div>
            <div className="flex justify-end gap-2.5">
              <button
                onClick={() => { setShowRejectModal(false); setRejectReasonText(''); }}
                className="px-4 py-2 border border-slate-300 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 transition"
              >
                Hủy bỏ
              </button>
              <button
                disabled={!rejectReasonText.trim()}
                onClick={() => {
                  onReject(record.id, rejectReasonText);
                  setShowRejectModal(false);
                  setRejectReasonText('');
                  alert('Từ chối thành công. Người dùng sẽ nhận được thông báo bổ sung bản chụp rõ nét.');
                }}
                className="px-4 py-2 bg-red-650 hover:bg-red-700 text-white text-xs font-bold rounded-lg transition disabled:opacity-40"
              >
                Gửi từ chối
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
