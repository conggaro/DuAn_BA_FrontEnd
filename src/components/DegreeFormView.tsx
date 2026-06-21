/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  DegreeRecord,
  Role,
  DegreeCategory,
  CertificateCategory,
  EmployeeInfo
} from '../types';
import {
  mockEmployees,
  mockCertificates,
  mockDegreeCategories
} from '../mockData';
import {
  Save,
  Send,
  X,
  UploadCloud,
  FileText,
  AlertOctagon,
  Image as ImageIcon,
  Check,
  AlertCircle
} from 'lucide-react';

interface DegreeFormViewProps {
  currentRole: Role;
  editingId: string | null;
  records: DegreeRecord[];
  onSave: (record: Partial<DegreeRecord>) => void;
  onCancel: () => void;
}

export default function DegreeFormView({
  currentRole,
  editingId,
  records,
  onSave,
  onCancel
}: DegreeFormViewProps) {
  // Find editing record if exists
  const isEditing = !!editingId;
  const editingRecord = isEditing ? records.find(r => r.id === editingId) : null;

  // Personnel Info Form Fields
  const [selectedEmpId, setSelectedEmpId] = useState('EMP-001');
  const [empCode, setEmpCode] = useState('NV-2024-009');
  const [empDept, setEmpDept] = useState('Phòng Công nghệ & Phần mềm');

  // Qualification Details Form Fields
  const [type, setType] = useState<'degree' | 'certificate'>('certificate');
  const [categoryName, setCategoryName] = useState('AWS');
  const [title, setTitle] = useState('');
  const [major, setMajor] = useState('');
  const [issuer, setIssuer] = useState('');
  const [country, setCountry] = useState('Việt Nam');
  const [trainingType, setTrainingType] = useState('Chính quy');
  const [classification, setClassification] = useState('Khá');
  const [gpa, setGpa] = useState('');
  const [documentNumber, setDocumentNumber] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [notes, setNotes] = useState('');

  // Attachment State
  const [attachmentName, setAttachmentName] = useState('');
  const [attachmentSize, setAttachmentSize] = useState('');
  const [attachmentType, setAttachmentType] = useState('');
  const [attachmentUrl, setAttachmentUrl] = useState('');
  const [dragOver, setDragOver] = useState(false);

  // Validation / Error States
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  // Sync details from Employee selection change
  useEffect(() => {
    const emp = mockEmployees.find(e => e.id === selectedEmpId);
    if (emp) {
      setEmpCode(emp.code);
      setEmpDept(emp.department);
    }
  }, [selectedEmpId]);

  // Sync data if editing
  useEffect(() => {
    if (editingRecord) {
      setSelectedEmpId(editingRecord.employeeId);
      setEmpCode(editingRecord.employeeCode);
      setEmpDept(editingRecord.department);
      setType(editingRecord.type);
      setCategoryName(editingRecord.categoryName);
      setTitle(editingRecord.title);
      setMajor(editingRecord.major || '');
      setIssuer(editingRecord.issuer);
      setCountry(editingRecord.country);
      setTrainingType(editingRecord.trainingType || 'Chính quy');
      setClassification(editingRecord.classification || 'Khá');
      setGpa(editingRecord.gpa || '');
      setDocumentNumber(editingRecord.documentNumber);
      setIssueDate(editingRecord.issueDate);
      setExpiryDate(editingRecord.expiryDate || '');
      setNotes(editingRecord.notes || '');
      if (editingRecord.attachment) {
        setAttachmentName(editingRecord.attachment.name);
        setAttachmentSize(editingRecord.attachment.size);
        setAttachmentType(editingRecord.attachment.type);
        setAttachmentUrl(editingRecord.attachment.url);
      }
    }
  }, [editingRecord]);

  // Handle mock file generation
  const handleMockUpload = (fileName: string, typeStr: string) => {
    setAttachmentName(fileName);
    setAttachmentSize('3.4 MB');
    setAttachmentType(typeStr);
    // Provide a nice premium decorative placeholder background image
    if (typeStr === 'pdf') {
      setAttachmentUrl('https://images.unsplash.com/photo-1626244661279-645d867e64a3?w=800');
    } else {
      setAttachmentUrl('https://images.unsplash.com/photo-1544717305-2782549b5136?w=800');
    }
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!selectedEmpId) errors.employee = 'Nhân sự khai báo không được để trống';
    if (!categoryName) errors.categoryName = 'Danh mục chứng chỉ/bằng cấp bắt buộc phải chọn';
    if (!title.trim()) errors.title = 'Tên bằng cấp/chứng chỉ không được để trống';
    if (!issuer.trim()) errors.issuer = 'Tổ chức hoặc Trường cấp không được để trống';
    if (!documentNumber.trim()) errors.documentNumber = 'Số hiệu văn bằng chứng chỉ bắt buộc nhập';
    if (!issueDate) errors.issueDate = 'Ngày cấp chứng nhận là bắt buộc';
    
    if (!attachmentName) {
      errors.attachment = 'Tài liệu scan đính kèm là bắt buộc để HR hậu kiểm';
    }

    if (issueDate && expiryDate) {
      if (new Date(expiryDate) < new Date(issueDate)) {
        errors.expiryDate = 'Ngày hết hạn không được xảy ra trước ngày cấp phát';
      }
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      alert('Vui lòng hoàn thành chính xác các trường bắt buộc màu đỏ.');
      return;
    }

    const payload: Partial<DegreeRecord> = {
      ...(editingRecord ? { id: editingRecord.id } : {}),
      employeeId: selectedEmpId,
      employeeName: mockEmployees.find(e => e.id === selectedEmpId)?.name || 'Nhân sự',
      employeeCode: empCode,
      department: empDept,
      type,
      categoryName,
      title,
      major,
      issuer,
      country,
      trainingType,
      classification,
      gpa,
      documentNumber,
      issueDate,
      expiryDate: expiryDate || undefined,
      notes,
      appStatus: 'draft', // Saved as Draft
      verifyStatus: 'unverified',
      attachment: attachmentName ? {
        name: attachmentName,
        size: attachmentSize,
        type: attachmentType,
        url: attachmentUrl
      } : undefined,
    };

    onSave(payload);
    alert('Hồ sơ đã được lưu trữ dưới dạng Bản nháp.');
  };

  const handleSubmitApproval = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      alert('Vui lòng điền đủ thông tin và tải lên file đính kèm hợp lệ.');
      return;
    }

    const payload: Partial<DegreeRecord> = {
      ...(editingRecord ? { id: editingRecord.id } : {}),
      employeeId: selectedEmpId,
      employeeName: mockEmployees.find(e => e.id === selectedEmpId)?.name || 'Nhân sự',
      employeeCode: empCode,
      department: empDept,
      type,
      categoryName,
      title,
      major,
      issuer,
      country,
      trainingType,
      classification,
      gpa,
      documentNumber,
      issueDate,
      expiryDate: expiryDate || undefined,
      notes,
      appStatus: 'pending', // Sent directly for approval
      verifyStatus: 'unverified',
      attachment: attachmentName ? {
        name: attachmentName,
        size: attachmentSize,
        type: attachmentType,
        url: attachmentUrl
      } : undefined,
    };

    onSave(payload);
    alert('Hồ sơ văn bằng đã được chuyển tới Hội đồng Nhân sự để kiểm định.');
  };

  return (
    <div className="flex-1 p-6 lg:p-10 bg-slate-50 space-y-6 animate-in fade-in duration-200">
      
      {/* Upper header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            {isEditing ? `Chỉnh sửa: ${editingRecord?.title}` : 'Khai báo Văn bằng & Chứng chỉ Mới'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Nhân viên điền thông tin học vị học trình, văn bằng, chứng chỉ và tải bản số hóa để hậu kiểm.
          </p>
        </div>
        <button
          onClick={onCancel}
          className="p-2 border border-slate-300 text-slate-600 rounded-lg hover:bg-slate-100 transition"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Warning Banner for Approved Revision */}
      {isEditing && editingRecord?.appStatus === 'approved' && (
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wide">Cảnh báo cập nhật chứng nhận</h4>
            <p className="text-xs text-amber-700 mt-0.5 font-medium">
              Thay đổi sẽ yêu cầu phê duyệt lại để đảm bảo tính xác thực pháp lý của tài liệu.
            </p>
          </div>
        </div>
      )}

      {/* Main 2-Column Form */}
      <form className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Forms Field (Left 8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Section A: Personnel Info */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-[#1677FF] border-b border-slate-150 pb-2">
              Section A: Thông tin nhân sự khai báo
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              <div>
                <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Họ và tên nhân viên</label>
                <select
                  value={selectedEmpId}
                  onChange={(e) => setSelectedEmpId(e.target.value)}
                  disabled={isEditing}
                  className="w-full p-2.5 text-xs rounded-lg border border-slate-300 bg-slate-50/60 focus:outline-none focus:ring-2 focus:ring-[#1677FF] disabled:opacity-75"
                >
                  {mockEmployees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                </select>
                {validationErrors.employee && (
                  <p className="text-[10px] text-red-600 font-semibold mt-1">{validationErrors.employee}</p>
                )}
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Mã nhân sự</label>
                <input
                  type="text"
                  value={empCode}
                  disabled
                  className="w-full p-2.5 text-xs rounded-lg border border-slate-300 bg-slate-100 text-slate-500 font-mono"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Đơn vị / Phòng ban</label>
                <input
                  type="text"
                  value={empDept}
                  disabled
                  className="w-full p-2.5 text-xs rounded-lg border border-slate-300 bg-slate-100 text-slate-500"
                />
              </div>

            </div>
          </div>

          {/* Section B: Qualification Settings */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
            <div className="flex justify-between items-center border-b border-slate-150 pb-2">
              <h3 className="text-sm font-bold text-[#1677FF]">
                Section B: Đặc điểm và thông tin Bằng cấp / Chứng chỉ
              </h3>
              
              {/* Toggle Degree vs Certificate */}
              <div className="flex gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => { setType('degree'); setCategoryName('Đại học'); }}
                  className={`px-3 py-1 text-[10px] font-bold rounded ${
                    type === 'degree' ? 'bg-[#1677FF] text-white shadow-xs' : 'text-slate-500'
                  }`}
                >
                  Bằng cấp
                </button>
                <button
                  type="button"
                  onClick={() => { setType('certificate'); setCategoryName('AWS'); }}
                  className={`px-3 py-1 text-[10px] font-bold rounded ${
                    type === 'certificate' ? 'bg-[#1677FF] text-white shadow-xs' : 'text-slate-500'
                  }`}
                >
                  Chứng chỉ
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Category Name selection */}
              <div>
                <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">
                  {type === 'degree' ? 'Học vị / Cấp học' : 'Hãng chứng chỉ (Category)'}
                </label>
                <select
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF] bg-slate-50 cursor-pointer"
                >
                  {type === 'degree' ? (
                    mockDegreeCategories.map(cat => <option key={cat.id} value={cat.name}>{cat.name}</option>)
                  ) : (
                    mockCertificates.map(cat => <option key={cat.id} value={cat.code}>{cat.name} ({cat.code})</option>)
                  )}
                </select>
                {validationErrors.categoryName && (
                  <p className="text-[10px] text-red-601 text-red-600 font-semibold mt-1">{validationErrors.categoryName}</p>
                )}
              </div>

              {/* Title Input */}
              <div>
                <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">
                  Tên chính xác văn bằng / ngành học <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder={type === 'degree' ? 'e.g. Cử nhân Công nghệ Thông tin' : 'e.g. AWS Solution Architect Associate'}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
                />
                {validationErrors.title && (
                  <p className="text-[10px] text-red-600 font-semibold mt-1">{validationErrors.title}</p>
                )}
              </div>

              {/* Major specialization */}
              {type === 'degree' && (
                <>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Chuyên ngành đào tạo</label>
                    <input
                      type="text"
                      placeholder="e.g. Khoa học máy tính"
                      value={major}
                      onChange={(e) => setMajor(e.target.value)}
                      className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Hình thức đào tạo</label>
                    <select
                      value={trainingType}
                      onChange={(e) => setTrainingType(e.target.value)}
                      className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF] bg-slate-50 cursor-pointer"
                    >
                      <option value="Chính quy">Chính quy tập trung</option>
                      <option value="Từ xa">Đào tạo từ xa / Online</option>
                      <option value="Chuyên tu">Chuyên tu / Tại chức</option>
                      <option value="Liên kết">Đào tạo liên kết nước ngoài</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Xếp loại tốt nghiệp</label>
                    <select
                      value={classification}
                      onChange={(e) => setClassification(e.target.value)}
                      className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF] bg-slate-50 cursor-pointer"
                    >
                      <option value="Xuất sắc">Xuất sắc (Excellent)</option>
                      <option value="Giỏi">Giỏi (Very Good)</option>
                      <option value="Khá">Khá (Good)</option>
                      <option value="Trung bình">Trung bình khá</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Điểm GPA / Điểm cuối khóa</label>
                    <input
                      type="text"
                      placeholder="e.g. 3.65 / 4.00 hoặc 8.2 / 10"
                      value={gpa}
                      onChange={(e) => setGpa(e.target.value)}
                      className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
                    />
                  </div>
                </>
              )}

              {/* Issuer */}
              <div>
                <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Trường đại học / Tổ chức cấp phát <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  placeholder="e.g. Đại Học Bách Khoa Hà Nội hoặc Pearson VUE"
                  value={issuer}
                  onChange={(e) => setIssuer(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
                />
                {validationErrors.issuer && (
                  <p className="text-[10px] text-red-600 font-semibold mt-1">{validationErrors.issuer}</p>
                )}
              </div>

              {/* Country */}
              <div>
                <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Quốc gia cấp phát</label>
                <input
                  type="text"
                  placeholder="e.g. Việt Nam, Mỹ, Singapore"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
                />
              </div>

              {/* Document/Serial Numbers */}
              <div>
                <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Số hiệu văn bằng / Mã tra cứu (Serial) <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  placeholder="e.g. BK-552912 hoặc PMI-SA-9011"
                  value={documentNumber}
                  onChange={(e) => setDocumentNumber(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF] font-mono"
                />
                {validationErrors.documentNumber && (
                  <p className="text-[10px] text-red-650 text-red-600 font-semibold mt-1">{validationErrors.documentNumber}</p>
                )}
              </div>

              {/* Date issue / Expiration limits */}
              <div>
                <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Ngày cấp văn bằng chứng chỉ <span className="text-red-500">*</span></label>
                <input
                  type="date"
                  value={issueDate}
                  onChange={(e) => setIssueDate(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
                />
                {validationErrors.issueDate && (
                  <p className="text-[10px] text-red-600 font-semibold mt-1">{validationErrors.issueDate}</p>
                )}
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Ngày hết hạn (Có thể để trống)</label>
                <input
                  type="date"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
                />
                {validationErrors.expiryDate && (
                  <p className="text-[10px] text-red-601 text-red-650 text-red-600 font-semibold mt-1">{validationErrors.expiryDate}</p>
                )}
              </div>

            </div>

            {/* Notes */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Ghi chú bổ sung</label>
              <textarea
                placeholder="Thông tin ghi chú nội bộ cho phòng HR kiểm duyệt (ví dụ: Địa chỉ tra cứu online...)"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
              />
            </div>
          </div>

        </div>

        {/* Section C: File Subdivisions (Right 4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-[#1677FF] border-b border-slate-150 pb-2">
              Section C: Tài liệu scan đính kèm <span className="text-red-500">*</span>
            </h3>

            {/* Custom drag & drop area */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                handleMockUpload('van_bang_scan_signed.pdf', 'pdf');
              }}
              className={`p-6 border-2 border-dashed rounded-xl text-center transition cursor-pointer flex flex-col items-center justify-center min-h-[220px] ${
                dragOver
                  ? 'border-[#1677FF] bg-blue-50'
                  : 'border-slate-300 hover:border-[#1677FF] hover:bg-slate-50'
              }`}
            >
              <UploadCloud className="h-10 w-10 text-slate-400 mb-3" />
              <span className="text-xs font-bold text-slate-700">Kéo thả file scan văn bằng vào đây</span>
              <span className="text-[10px] text-slate-400 mt-1 block">Hỗ trợ PDF, PNG, JPG (Tối đa 20MB)</span>
              
              <div className="mt-4 flex flex-wrap gap-2 justify-center">
                <button
                  type="button"
                  onClick={() => handleMockUpload('chung_chi_AWS_scan_signed.jpg', 'jpg')}
                  className="px-2.5 py-1 text-[10px] font-bold bg-slate-200/80 hover:bg-slate-300 rounded text-slate-700 transition"
                >
                  + Giả lập nạp Ảnh (JPG)
                </button>
                <button
                  type="button"
                  onClick={() => handleMockUpload('bang_dai_hoc_scan.pdf', 'pdf')}
                  className="px-2.5 py-1 text-[10px] font-bold bg-slate-200/80 hover:bg-slate-300 rounded text-slate-700 transition"
                >
                  + Giả lập nạp Sách (PDF)
                </button>
              </div>
            </div>

            {/* Attachment preview / properties */}
            {attachmentName ? (
              <div className="bg-slate-50 p-3.5 border border-slate-200 rounded-lg space-y-2 animate-in slide-in-from-bottom duration-150">
                <div className="flex items-start gap-2 justify-between">
                  <div className="flex items-center gap-2">
                    {attachmentType === 'pdf' ? (
                      <FileText className="h-8 w-8 text-red-600" />
                    ) : (
                      <ImageIcon className="h-8 w-8 text-blue-500" />
                    )}
                    <div className="truncate max-w-[150px]">
                      <p className="text-xs font-bold text-slate-800 truncate" title={attachmentName}>{attachmentName}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{attachmentSize}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setAttachmentName('');
                      setAttachmentSize('');
                      setAttachmentType('');
                      setAttachmentUrl('');
                    }}
                    className="p-1 hover:bg-slate-200 rounded-full text-slate-400 transition"
                    title="Xóa tệp đính kèm này"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Simulated file download URL */}
                <div className="pt-2 border-t border-slate-150 flex justify-between items-center text-[10px]">
                  <span className="text-green-600 font-bold flex items-center gap-1">
                    <Check className="h-3 w-3" />
                    Đã tải lên
                  </span>
                  <a
                    href={attachmentUrl}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="text-[#1677FF] font-bold hover:underline"
                  >
                    Xem trước bản quét
                  </a>
                </div>
              </div>
            ) : (
              validationErrors.attachment && (
                <p className="text-[10px] text-red-600 font-semibold text-center mt-1">{validationErrors.attachment}</p>
              )
            )}

            {/* Compliance guidance */}
            <div className="p-3.5 bg-blue-50 rounded-xl text-[11px] text-slate-500 leading-relaxed border border-blue-105">
              <span className="font-bold text-blue-800">Quy chuẩn chống gian lận:</span> Để hệ thống kiểm định và dán nhãn <span className="font-semibold text-slate-700">Đã xác minh (Verified)</span>, file gốc bắt buộc chụp vuông góc phẳng, không bị lóa và hiển thị rõ nét con dấu của đơn vị cấp phát.
            </div>
          </div>

          {/* Action Submits */}
          <div className="space-y-3 bg-white p-6 border border-slate-200 rounded-2xl">
            <button
              type="button"
              onClick={handleSubmitApproval}
              className="w-full flex items-center justify-center gap-2 py-3 bg-[#1677FF] hover:bg-[#0050B3] text-white text-xs font-bold rounded-lg shadow-md transition active:scale-95 cursor-pointer"
            >
              <Send className="h-4 w-4" />
              Gửi yêu cầu Phê duyệt
            </button>
            <button
              type="button"
              onClick={handleSaveDraft}
              className="w-full flex items-center justify-center gap-2 py-3 border border-slate-300 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-50 transition active:scale-95 cursor-pointer"
            >
              <Save className="h-4 w-4" />
              Lưu dưới dạng bản nháp
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="w-full text-center py-2.5 text-xs text-slate-400 hover:text-red-650 font-bold transition cursor-pointer"
            >
              Hủy bỏ khai báo
            </button>
          </div>

        </div>

      </form>

    </div>
  );
}
