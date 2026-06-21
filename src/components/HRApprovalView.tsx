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
  Check,
  X,
  FileCheck,
  Search,
  AlertOctagon,
  Image as ImageIcon,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  HelpCircle,
  Clock,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

interface HRApprovalViewProps {
  records: DegreeRecord[];
  currentRole: Role;
  onApprove: (id: string) => void;
  onReject: (id: string, reason: string) => void;
  onRequestMoreInfo: (id: string, request: string) => void;
}

export default function HRApprovalView({
  records,
  currentRole,
  onApprove,
  onReject,
  onRequestMoreInfo
}: HRApprovalViewProps) {
  // Extract all pending review credentials
  const pendingRecords = records.filter(r => r.appStatus === 'pending');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeRecord = pendingRecords[selectedIdx] || null;

  // Scan view zoom scale multiplier state
  const [zoomScale, setZoomScale] = useState(1);

  // Modals state
  const [showApproveConfirm, setShowApproveConfirm] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  const [showMoreInfoModal, setShowMoreInfoModal] = useState(false);
  const [moreInfoText, setMoreInfoText] = useState('');

  const handleNextInQueue = () => {
    setActiveMenuState();
    if (selectedIdx < pendingRecords.length - 1) {
      setSelectedIdx(prev => prev + 1);
    } else if (selectedIdx > 0) {
      setSelectedIdx(0);
    }
  };

  const setActiveMenuState = () => {
    setRejectReason('');
    setMoreInfoText('');
    setZoomScale(1);
  };

  const handleApprove = () => {
    if (!activeRecord) return;
    onApprove(activeRecord.id);
    setShowApproveConfirm(false);
    alert(`Đã xác thực và phê chuẩn thành công hồ sơ: ${activeRecord.title}`);
    handleNextInQueue();
  };

  const handleReject = () => {
    if (!activeRecord || !rejectReason.trim()) return;
    onReject(activeRecord.id, rejectReason);
    setShowRejectModal(false);
    alert(`Đã từ chối hồ sơ và gửi lý do phản hồi tới ứng viên.`);
    handleNextInQueue();
  };

  const handleRequestMoreInfo = () => {
    if (!activeRecord || !moreInfoText.trim()) return;
    onRequestMoreInfo(activeRecord.id, moreInfoText);
    setShowMoreInfoModal(false);
    alert(`Đã gửi yêu cầu bổ sung thông tin chứng từ tới nhân sự.`);
    handleNextInQueue();
  };

  if (pendingRecords.length === 0) {
    return (
      <div className="flex-1 p-6 lg:p-10 flex flex-col items-center justify-center min-h-[70vh] bg-slate-50">
        <div className="bg-white border border-slate-200 rounded-2xl p-10 max-w-sm text-center shadow-lg space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-50 mb-4">
            <ShieldCheck className="h-7 w-7 text-green-600" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Không còn hồ sơ chờ duyệt</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Tuyệt vời! Tất cả văn bằng chứng chỉ mới khai báo của cán bộ nhân viên đã được kiểm định đầy đủ sạch sẽ.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-6 lg:p-10 bg-slate-50 space-y-6 animate-in fade-in duration-200">
      
      {/* Header and Queue Indicator Ribbon */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Xác minh & Phê chuẩn Học vị Nhân lực
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            So sánh side-by-side chi tiết dữ liệu nhập liệu của ứng viên với bản scan văn bằng gốc để duyệt hoặc từ chối.
          </p>
        </div>
        
        {/* Queue Switcher Widget */}
        <div className="flex items-center gap-2 bg-white px-3.5 py-1.5 border border-slate-200 rounded-xl shadow-xs text-xs">
          <span className="font-bold text-slate-400 uppercase">Hàng chờ duyệt:</span>
          <span className="font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 animate-pulse">
            {pendingRecords.length} hồ sơ tồn đọng
          </span>
        </div>
      </div>

      {/* Main Side By Side Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left column: Split Selector & Inputted Data form (5 Cols or 6) */}
        <div className="lg:col-span-5 flex flex-col space-y-4">
          
          {/* Small select listing widget to switch pending records cards */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
            <label className="text-[10px] font-bold text-slate-400 block mb-2 uppercase">Chọn hồ sơ chờ thẩm định</label>
            <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
              {pendingRecords.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => { setSelectedIdx(idx); setActiveMenuState(); }}
                  className={`w-full flex items-center justify-between p-2.5 rounded-lg text-left text-xs transition border ${
                    selectedIdx === idx
                      ? 'bg-blue-50/70 border-blue-200 text-[#1677FF] font-semibold'
                      : 'border-slate-100 hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <div className="truncate max-w-[200px]">
                    <div className="font-bold truncate">{item.employeeName}</div>
                    <div className="text-[10px] text-slate-400 truncate mt-0.5">{item.title}</div>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="font-mono text-[9px] text-slate-400 block">{item.id}</span>
                    <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Input details sheet card */}
          {activeRecord && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold text-[#1677FF] uppercase tracking-wider border-b border-slate-100 pb-2">
                  1. Thông tin lý lịch đã nhập
                </h3>

                <div className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-[9.5px] font-bold text-slate-400 block mb-0.5">Mã nhân viên</span>
                      <p className="font-bold text-slate-800">{activeRecord.employeeCode}</p>
                    </div>
                    <div>
                      <span className="text-[9.5px] font-bold text-slate-400 block mb-0.5">Tên nhân viên</span>
                      <p className="font-bold text-slate-800">{activeRecord.employeeName}</p>
                    </div>
                    <div className="col-span-2">
                      <span className="text-[9.5px] font-bold text-slate-400 block mb-0.5">Phòng ban công tác</span>
                      <p className="font-semibold text-slate-700">{activeRecord.department}</p>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-3.5 space-y-2.5 text-xs">
                    <p><span className="font-bold text-slate-400">Danh mục:</span> <span className="font-bold text-slate-800">{activeRecord.categoryName}</span></p>
                    <p><span className="font-bold text-slate-400">Tên văn bằng:</span> <span className="font-bold text-[#1677FF]">{activeRecord.title}</span></p>
                    <p><span className="font-bold text-slate-400">Nơi cấp bằng:</span> <span className="font-semibold text-slate-700">{activeRecord.issuer}</span></p>
                    <p><span className="font-bold text-slate-400">Số hiệu hồ sơ:</span> <code className="font-mono bg-slate-100 px-1 rounded font-bold text-slate-800">{activeRecord.documentNumber}</code></p>
                    <p><span className="font-bold text-slate-400">Ngày cấp:</span> <span className="font-semibold text-slate-700">{new Date(activeRecord.issueDate).toLocaleDateString('vi-VN')}</span></p>
                    <p><span className="font-bold text-slate-400">Ngày hết hạn:</span> <span className="font-semibold text-slate-750 text-slate-700">
                      {activeRecord.expiryDate ? new Date(activeRecord.expiryDate).toLocaleDateString('vi-VN') : 'Vô thời hạn'}
                    </span></p>
                    
                    {activeRecord.type === 'degree' && (
                      <>
                        <p><span className="font-bold text-slate-400">Chuyên ngành:</span> <span className="font-medium text-slate-750 text-slate-700">{activeRecord.major || 'N/A'}</span></p>
                        <p><span className="font-bold text-slate-400">GPA / Điểm số:</span> <span className="font-medium text-slate-700">{activeRecord.gpa || 'N/A'} - Xếp loại: {activeRecord.classification}</span></p>
                      </>
                    )}
                  </div>

                  {activeRecord.notes && (
                    <div className="bg-slate-50 border border-slate-150 p-2.5 rounded-lg text-[11px] text-slate-500 italic mt-3">
                      Ghi chú cán bộ: {activeRecord.notes}
                    </div>
                  )}
                </div>
              </div>

              {/* Action buttons footer for quick processing */}
              <div className="pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 mt-4">
                <button
                  onClick={() => setShowApproveConfirm(true)}
                  className="flex items-center justify-center gap-1 px-3 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition cursor-pointer"
                >
                  <Check className="h-3.5 w-3.5" />
                  Xác minh
                </button>
                <button
                  onClick={() => setShowRejectModal(true)}
                  className="flex items-center justify-center gap-1 px-3 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg text-xs transition cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  Từ chối
                </button>
                <button
                  onClick={() => setShowMoreInfoModal(true)}
                  className="flex items-center justify-center gap-1 px-2 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-600 font-bold rounded-lg text-xs transition cursor-pointer"
                >
                  <HelpCircle className="h-3.5 w-3.5 text-[#1677FF]" />
                  Bổ sung
                </button>
              </div>

            </div>
          )}

        </div>

        {/* Right column: High Res Scan File Preview (7 Cols or 6) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div className="h-full flex flex-col space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-[#F1F5F9]">
              <div>
                <h3 className="text-xs font-bold text-[#1677FF] uppercase tracking-wider flex items-center gap-1.5">
                  <FileCheck className="h-4.5 w-4.5" />
                  2. File văn bằng gốc đính kèm (Đối chiếu)
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5">Sử dụng tệp kỹ thuật số để kiểm định trực diện dấu gốc</p>
              </div>

              {/* Interactive Zoom Control */}
              <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
                <button
                  onClick={() => setZoomScale(p => Math.max(0.6, p - 0.2))}
                  className="p-1 hover:bg-white rounded transition text-slate-600"
                  title="Thu nhỏ"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <span className="text-[10px] font-mono font-bold px-2 self-center text-slate-500">
                  {Math.round(zoomScale * 100)}%
                </span>
                <button
                  onClick={() => setZoomScale(p => Math.min(2, p + 0.2))}
                  className="p-1 hover:bg-white rounded transition text-slate-600"
                  title="Phóng to"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Scan Preview Iframe/Image Box inside Zoom container */}
            {activeRecord?.attachment ? (
              <div className="relative border border-slate-200 rounded-xl bg-slate-900/10 flex-1 min-h-[400px] overflow-auto flex items-center justify-center p-4">
                <div
                  className="transition-transform duration-100 origin-center ease-out"
                  style={{ transform: `scale(${zoomScale})` }}
                >
                  <img
                    src={activeRecord.attachment.url}
                    alt={activeRecord.attachment.name}
                    className="max-h-[380px] max-w-full rounded-lg shadow-2xl object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Secure Overlay Watermark */}
                <div className="absolute top-4 left-4 bg-red-600/15 border border-red-650/40 px-3 py-1.5 rounded-md text-[9px] font-bold text-red-700/80 tracking-widest uppercase pointer-events-none border-dashed">
                  Chỉ dùng đối chiếu hậu kiểm
                </div>

                <div className="absolute bottom-4 right-4 bg-slate-950/80 px-2.5 py-1 rounded text-[10px] text-slate-300 font-mono">
                  File: {activeRecord.attachment.name}
                </div>
              </div>
            ) : (
              <div className="bg-slate-100 flex-1 min-h-[380px] border border-slate-200 border-dashed rounded-xl flex flex-col items-center justify-center text-center p-6">
                <AlertOctagon className="h-10 w-10 text-slate-400 mb-3" />
                <span className="text-xs font-bold text-slate-700">Thiếu minh chứng ảnh quét</span>
                <p className="text-[10px] text-slate-500 mt-1 max-w-[250px]">
                  Bản đệ trình này thiếu tệp hình ảnh/PDF đính kèm để HR đối chiếu. Vui lòng ấn "Bổ sung" để yêu cầu nhân sự tải lại.
                </p>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Approve Confirm Modal */}
      {showApproveConfirm && activeRecord && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-50 mb-4 text-green-700 border border-green-205">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Xác thực phê duyệt hồ sơ?</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Bạn có chắc chắn phê duyệt và xác minh cho hồ sơ <span className="font-bold text-slate-800">"{activeRecord.title}"</span> của nhân sự <span className="font-bold text-slate-800">{activeRecord.employeeName}</span> là hoàn toàn hợp pháp và chính xác?
            </p>

            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-left space-y-1.5 text-[11px] text-slate-600 font-mono">
              <p>&bull; Mã số hiệu: {activeRecord.documentNumber}</p>
              <p>&bull; Tổ chức cấp: {activeRecord.issuer}</p>
              <p>&bull; Nhân viên duyệt: {currentRole.toUpperCase()}</p>
            </div>

            <div className="flex justify-center gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => setShowApproveConfirm(false)}
                className="px-4 py-2 border border-slate-300 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 transition"
              >
                Hủy bỏ
              </button>
              <button
                onClick={handleApprove}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition"
              >
                Đồng ý duyệt
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {showRejectModal && activeRecord && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
              <AlertOctagon className="h-5 w-5 text-red-650 text-red-650 text-red-600" />
              Từ chối hồ sơ & lý do từ chối (Bắt buộc)
            </h3>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Vui lòng nêu cụ thể lý do từ chối bằng tốt nghiệp hoặc chứng chỉ AWS/PMP này của nhân sự <span className="font-bold text-slate-800">{activeRecord.employeeName}</span> để họ kịp chỉnh sửa khai báo lại.
            </p>
            <div>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Yêu cầu: Số đăng ký mập mờ, bản quét ảnh bị lóa lấp mất dâu mộc, sai lệch ngày phát hành..."
                rows={4}
                className="w-full p-3 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1677FF] bg-slate-50"
              />
            </div>
            <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100">
              <button
                onClick={() => { setShowRejectModal(false); setRejectReason(''); }}
                className="px-4 py-2 border border-slate-300 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 transition"
              >
                Hủy bỏ
              </button>
              <button
                disabled={!rejectReason.trim()}
                onClick={handleReject}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg transition disabled:opacity-45"
              >
                Xác nhận từ chối
              </button>
            </div>
          </div>
        </div>
      )}

      {/* More Info Request modal */}
      {showMoreInfoModal && activeRecord && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
              Yêu cầu bổ sung chứng từ
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed font-semibold">
              Nhập nội dung hướng dẫn để ứng viên bổ sung thêm thông tin nhằm gia tốc quá trình hậu kiểm của HR.
            </p>
            <div>
              <textarea
                value={moreInfoText}
                onChange={(e) => setMoreInfoText(e.target.value)}
                placeholder="Ví dụ: Vui lòng cung cấp link verify chứng chỉ hoặc bổ sung ảnh thẻ sinh viên/nhân viên lúc đăng ký thi..."
                rows={4}
                className="w-full p-3 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1677FF] bg-slate-50"
              />
            </div>
            <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100">
              <button
                onClick={() => { setShowMoreInfoModal(false); setMoreInfoText(''); }}
                className="px-4 py-2 border border-slate-300 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 transition"
              >
                Hủy bỏ
              </button>
              <button
                disabled={!moreInfoText.trim()}
                onClick={handleRequestMoreInfo}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition disabled:opacity-40"
              >
                Gửi yêu cầu
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
