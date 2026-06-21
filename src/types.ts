/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Role = 'employee' | 'manager' | 'hr' | 'admin';

export type AppView =
  | 'dashboard'
  | 'degree-list'
  | 'add-edit'
  | 'detail'
  | 'hr-verify'
  | 'expiring'
  | 'reports'
  | 'audit-log'
  | 'categories'
  | 'workflow';

export type DegreeLevel = 'Đại học' | 'Cao đẳng' | 'Thạc sĩ' | 'Tiến sĩ' | 'Chứng chỉ nghề nghiệp';

export interface EmployeeInfo {
  id: string;
  code: string;
  name: string;
  email: string;
  department: string;
  position: string;
  avatar?: string;
}

export interface FileAttachment {
  name: string;
  size: string;
  type: string; // 'pdf' | 'png' | 'jpg'
  url: string;
}

export interface DegreeRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeCode: string;
  department: string;
  type: 'degree' | 'certificate'; // Bằng cấp hoặc Chứng chỉ
  categoryName: string; // "Đại học", "AWS", "PMP", "TOEIC", etc.
  title: string; // Tên bằng/chứng chỉ
  major?: string; // Chuyên ngành
  issuer: string; // Nơi cấp
  country: string; // Quốc gia cấp
  trainingType?: string; // Hình thức đào tạo (Chính quy, Từ xa...)
  classification?: string; // Xếp loại (Xuất sắc, Giỏi, Khá...)
  gpa?: string; // GPA
  documentNumber: string; // Số hiệu văn bằng
  issueDate: string; // Ngày cấp
  expiryDate?: string; // Ngày hết hạn (null nếu vô thời hạn)
  notes?: string;
  attachment?: FileAttachment;
  appStatus: 'draft' | 'pending' | 'approved' | 'rejected' | 'more_info'; // Trạng thái phê duyệt
  verifyStatus: 'unverified' | 'verified' | 'failed'; // Xác minh bởi HR
  rejectReason?: string;
  moreInfoRequest?: string;
  createdAt: string;
  updatedAt: string;
  updatedBy: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  operatorName: string;
  operatorRole: string;
  action: string;
  targetId: string;
  targetName: string;
  oldData?: string;
  newData?: string;
  ipAddress: string;
}

export interface RecentActivity {
  id: string;
  timestamp: string;
  userName: string;
  userRole: string;
  actionText: string;
  type: 'info' | 'warning' | 'success' | 'danger';
}

export interface DegreeCategory {
  id: string;
  code: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
}

export interface CertificateCategory {
  id: string;
  code: string;
  name: string;
  version: string;
  defaultDurationMonths: number; // 0 if infinite
  issuer: string; // Tổ chức cấp mặc định
  status: 'active' | 'inactive';
}

export interface WorkflowStep {
  id: string;
  stepNumber: number;
  name: string;
  actor: 'Employee' | 'Manager' | 'HR' | 'Admin';
  description: string;
  isOptional: boolean;
}
