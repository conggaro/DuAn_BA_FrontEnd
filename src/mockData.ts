/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  DegreeRecord,
  AuditLogEntry,
  RecentActivity,
  DegreeCategory,
  CertificateCategory,
  WorkflowStep,
  EmployeeInfo
} from './types';

export const mockEmployees: EmployeeInfo[] = [
  {
    id: 'EMP-001',
    code: 'NV-2024-009',
    name: 'Nguyễn Văn A',
    email: 'nva.tech@enterprise.com',
    department: 'Phòng Công nghệ & Phần mềm',
    position: 'Senior Software Engineer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
  },
  {
    id: 'EMP-002',
    code: 'NV-2023-045',
    name: 'Trần Thị B',
    email: 'ttb.hr@enterprise.com',
    department: 'Phòng Nhân sự (HR)',
    position: 'HR Administrator',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
  },
  {
    id: 'EMP-003',
    code: 'NV-2022-112',
    name: 'Phạm Minh C',
    email: 'pmc.leader@enterprise.com',
    department: 'Phòng Quản lý Dự án (PMO)',
    position: 'Chief Project Manager',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
  }
];

export const mockCertificates: CertificateCategory[] = [
  { id: '1', code: 'AWS-SA', name: 'AWS Certified Solutions Architect', version: 'Associate v3', defaultDurationMonths: 36, issuer: 'Amazon Web Services', status: 'active' },
  { id: '2', code: 'PMP', name: 'Project Management Professional', version: 'PMBOK v7', defaultDurationMonths: 36, issuer: 'Project Management Institute (PMI)', status: 'active' },
  { id: '3', code: 'CCNA', name: 'Cisco Certified Network Associate', version: 'v1.1', defaultDurationMonths: 36, issuer: 'Cisco Systems', status: 'active' },
  { id: '4', code: 'IELTS', name: 'International English Language Testing System', version: 'Academic', defaultDurationMonths: 24, issuer: 'British Council & IDP', status: 'active' },
  { id: '5', code: 'TOEIC', name: 'Test of English for International Communication', version: 'L&R', defaultDurationMonths: 24, issuer: 'ETS', status: 'active' },
  { id: '6', code: 'GCP-PCA', name: 'Google Cloud Professional Cloud Architect', version: '2025', defaultDurationMonths: 24, issuer: 'Google Cloud Platform', status: 'active' }
];

export const mockDegreeCategories: DegreeCategory[] = [
  { id: '1', code: 'DH', name: 'Đại học', description: 'Trình độ cử nhân, kỹ sư chính quy hoặc liên kết', status: 'active' },
  { id: '2', code: 'CH', name: 'Cao đẳng', description: 'Hệ cao đẳng nghề nghiệp hoặc chuyên nghiệp', status: 'active' },
  { id: '3', code: 'TS', name: 'Thạc sĩ', description: 'Trình độ thạc sĩ chuyên ngành sau đại học', status: 'active' },
  { id: '4', code: 'TSI', name: 'Tiến sĩ', description: 'Trình độ tiến sĩ học thuật cao cấp nhất', status: 'active' },
  { id: '5', code: 'CCNN', name: 'Chứng chỉ nghề nghiệp', description: 'Các chứng chỉ đào tạo nghiệp vụ ngắn hạn khác', status: 'active' }
];

export const mockAuditLogs: AuditLogEntry[] = [
  {
    id: 'LOG-001',
    timestamp: '2026-06-20T09:15:30Z',
    operatorName: 'Trần Thị B',
    operatorRole: 'HR Administrator',
    action: 'Duyệt hồ sơ bằng cấp',
    targetId: 'CERT-2025-002',
    targetName: 'Bằng Thạc sĩ Quản trị Kinh doanh - MBA',
    oldData: 'Trạng thái: Chờ duyệt (Pending)',
    newData: 'Trạng thái: Đã duyệt (Approved) | Xác minh: Thành công (Verified)',
    ipAddress: '192.168.1.45'
  },
  {
    id: 'LOG-002',
    timestamp: '2026-06-20T14:22:11Z',
    operatorName: 'Nguyễn Văn A',
    operatorRole: 'Employee',
    action: 'Khai báo bằng cấp mới',
    targetId: 'CERT-2025-001',
    targetName: 'AWS Certified Solutions Architect',
    oldData: 'Hồ sơ chưa được khởi tạo',
    newData: 'Khởi tạo hồ sơ mới | Trạng thái: Chờ duyệt (Pending)',
    ipAddress: '10.20.14.88'
  },
  {
    id: 'LOG-003',
    timestamp: '2026-06-19T10:05:00Z',
    operatorName: 'Phạm Minh C',
    operatorRole: 'Manager',
    action: 'Chỉnh sửa thông tin nội bộ',
    targetId: 'DEG-2025-004',
    targetName: 'Chứng chỉ Project Management Professional (PMP)',
    oldData: 'Mã số hiệu: PMP-99812-OLD',
    newData: 'Mã số hiệu: PMP-100223-NEW',
    ipAddress: '172.16.89.201'
  },
  {
    id: 'LOG-004',
    timestamp: '2026-06-18T16:40:55Z',
    operatorName: 'Hệ thống tự động',
    operatorRole: 'System Cron',
    action: 'Cập nhật trạng thái hết hạn',
    targetId: 'CERT-2023-019',
    targetName: 'TOEIC L&R 750',
    oldData: 'Trạng thái: Đã duyệt (Approved) | Hạn dùng: 2026-06-15',
    newData: 'Trạng thái: Đã hết hạn (Expired)',
    ipAddress: '127.0.0.1'
  }
];

export const mockRecentActivities: RecentActivity[] = [
  { id: 'act-1', timestamp: '15 phút trước', userName: 'Trần Thị B (HR)', userRole: 'HR', actionText: 'đã phê duyệt hồ sơ bằng cử nhân CNTT của Phạm Văn D.', type: 'success' },
  { id: 'act-2', timestamp: '2 giờ trước', userName: 'Nguyễn Văn A', userRole: 'Employee', actionText: 'đã nộp hồ sơ AWS Solution Architect mới và đang chờ duyệt.', type: 'info' },
  { id: 'act-3', timestamp: '1 ngày trước', userName: 'Hệ thống tự động', userRole: 'System', actionText: 'vừa gửi email cảnh báo 12 chứng chỉ sắp hết hạn trong 30 ngày.', type: 'warning' },
  { id: 'act-4', timestamp: '2 ngày trước', userName: 'Phạm Minh C (Manager)', userRole: 'Manager', actionText: 'đã yêu cầu bổ sung thông tin cho hồ sơ TOEIC của Lê Quốc T.', type: 'danger' }
];

export const mockDegreeRecords: DegreeRecord[] = [
  {
    id: 'DEG-2025-001',
    employeeId: 'EMP-001',
    employeeName: 'Nguyễn Văn A',
    employeeCode: 'NV-2024-009',
    department: 'Phòng Công nghệ & Phần mềm',
    type: 'certificate',
    categoryName: 'AWS',
    title: 'AWS Certified Solutions Architect',
    major: 'Cloud Engineering',
    issuer: 'Amazon Web Services (AWS)',
    country: 'Mỹ',
    documentNumber: 'AWS-SA-9018274',
    issueDate: '2025-01-10',
    expiryDate: '2028-01-10',
    notes: 'Bằng cấp học tập chuyên nghiệp phục vụ triển khai server cloud.',
    attachment: {
      name: 'aws_solutions_architect_scan.jpg',
      size: '2.4 MB',
      type: 'jpg',
      url: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=800'
    },
    appStatus: 'pending',
    verifyStatus: 'unverified',
    createdAt: '2025-01-12T08:30:00Z',
    updatedAt: '2025-01-12T08:30:00Z',
    updatedBy: 'Nguyễn Văn A'
  },
  {
    id: 'DEG-2025-002',
    employeeId: 'EMP-001',
    employeeName: 'Nguyễn Văn A',
    employeeCode: 'NV-2024-009',
    department: 'Phòng Công nghệ & Phần mềm',
    type: 'degree',
    categoryName: 'Đại học',
    title: 'Bằng Kỹ sư Công nghệ Thông tin',
    major: 'Khoa học Máy tính',
    issuer: 'Đại học Bách Khoa Hà Nội',
    country: 'Việt Nam',
    trainingType: 'Chính quy',
    classification: 'Giỏi',
    gpa: '3.45 / 4.00',
    documentNumber: 'BK-55291-CC',
    issueDate: '2020-07-15',
    expiryDate: undefined,
    notes: 'Bằng tốt nghiệp đại học chính quy 5 năm.',
    attachment: {
      name: 'bang_dai_hoc_bach_khoa_NVA.pdf',
      size: '12.8 MB',
      type: 'pdf',
      url: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=800'
    },
    appStatus: 'approved',
    verifyStatus: 'verified',
    createdAt: '2024-11-01T04:12:00Z',
    updatedAt: '2024-11-04T09:15:30Z',
    updatedBy: 'Trần Thị B'
  },
  {
    id: 'DEG-2025-003',
    employeeId: 'EMP-002',
    employeeName: 'Trần Thị B',
    employeeCode: 'NV-2023-045',
    department: 'Phòng Nhân sự (HR)',
    type: 'degree',
    categoryName: 'Thạc sĩ',
    title: 'Thạc sĩ Quản trị Nhân sự quốc tế',
    major: 'Quản trị nguồn nhân lực (HRM)',
    issuer: 'Đại học Quốc gia Hà Nội',
    country: 'Việt Nam',
    trainingType: 'Chính quy',
    classification: 'Xuất sắc',
    gpa: '3.85 / 4.00',
    documentNumber: 'VNU-MA-10552',
    issueDate: '2023-11-20',
    expiryDate: undefined,
    notes: 'Bằng sau đại học được hỗ trợ kinh phí đào tạo từ tập đoàn.',
    attachment: {
      name: 'thac_si_human_resources_signed.pdf',
      size: '8.1 MB',
      type: 'pdf',
      url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=800'
    },
    appStatus: 'approved',
    verifyStatus: 'verified',
    createdAt: '2023-12-05T03:00:00Z',
    updatedAt: '2023-12-10T11:20:00Z',
    updatedBy: 'Hệ thống tự động'
  },
  {
    id: 'DEG-2025-004',
    employeeId: 'EMP-003',
    employeeName: 'Phạm Minh C',
    employeeCode: 'NV-2022-112',
    department: 'Phòng Quản lý Dự án (PMO)',
    type: 'certificate',
    categoryName: 'PMP',
    title: 'Project Management Professional (PMP)',
    major: 'Project Management',
    issuer: 'Project Management Institute (PMI)',
    country: 'Mỹ',
    documentNumber: 'PMP-100223-NEW',
    issueDate: '2024-04-18',
    expiryDate: '2026-07-15', // Sắp hết hạn trong khoảng 25 ngày! < 30 ngày (Đỏ)
    notes: 'Chứng chỉ PM quốc tế duy trì năng lực quản lý dự án Agile/Waterfall.',
    attachment: {
      name: 'pmi_pmp_official_certificate_PMC.png',
      size: '4.5 MB',
      type: 'png',
      url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800'
    },
    appStatus: 'approved',
    verifyStatus: 'verified',
    createdAt: '2024-04-20T10:00:00Z',
    updatedAt: '2024-04-20T14:30:00Z',
    updatedBy: 'Trần Thị B'
  },
  {
    id: 'DEG-2025-005',
    employeeId: 'EMP-001',
    employeeName: 'Nguyễn Văn A',
    employeeCode: 'NV-2024-009',
    department: 'Phòng Công nghệ & Phần mềm',
    type: 'certificate',
    categoryName: 'TOEIC',
    title: 'Chứng chỉ Tiếng Anh TOEIC L&R 850',
    issuer: 'ETS (Educational Testing Service)',
    country: 'Mỹ',
    documentNumber: 'TOEIC-22589211',
    issueDate: '2024-08-10',
    expiryDate: '2026-08-10', // Còn khoảng 50 ngày! < 60 ngày (Cam)
    notes: 'Dùng phục vụ giao tiếp đối tác quốc tế.',
    attachment: {
      name: 'toeic_score_report_nva_signed.pdf',
      size: '1.2 MB',
      type: 'pdf',
      url: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800'
    },
    appStatus: 'approved',
    verifyStatus: 'unverified',
    createdAt: '2024-08-15T09:00:00Z',
    updatedAt: '2024-08-15T09:00:00Z',
    updatedBy: 'Nguyễn Văn A'
  },
  {
    id: 'DEG-2025-006',
    employeeId: 'EMP-002',
    employeeName: 'Trần Thị B',
    employeeCode: 'NV-2023-045',
    department: 'Phòng Nhân sự (HR)',
    type: 'certificate',
    categoryName: 'IELTS',
    title: 'Chứng chỉ Tiếng Anh IELTS Academic 7.5',
    issuer: 'IDP Education',
    country: 'Australia',
    documentNumber: 'IELTS-90182-AU',
    issueDate: '2023-02-01',
    expiryDate: '2025-02-01', // Đã hết hạn (Expired)
    notes: 'Cần đăng ký thi lại để duy trì tiêu chuẩn làm việc cùng chi nhánh ngoại quốc.',
    attachment: {
      name: 'ielts_report_card_ttb.jpg',
      size: '3.1 MB',
      type: 'jpg',
      url: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800'
    },
    appStatus: 'approved',
    verifyStatus: 'verified',
    createdAt: '2023-02-05T07:12:00Z',
    updatedAt: '2023-02-12T10:40:00Z',
    updatedBy: 'Hệ thống tự động'
  },
  {
    id: 'DEG-2025-007',
    employeeId: 'EMP-003',
    employeeName: 'Phạm Minh C',
    employeeCode: 'NV-2022-112',
    department: 'Phòng Quản lý Dự án (PMO)',
    type: 'certificate',
    categoryName: 'CCNA',
    title: 'Cisco Routing and Switching CCNA',
    issuer: 'Cisco Systems Inc',
    country: 'Mỹ',
    documentNumber: 'CCNA-812003A',
    issueDate: '2025-05-12',
    expiryDate: '2028-05-12',
    notes: 'Chứng nhận hạ tầng mạng chuẩn Cisco.',
    attachment: {
      name: 'cisco_ccna_pminhc.pdf',
      size: '6.7 MB',
      type: 'pdf',
      url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800'
    },
    appStatus: 'rejected',
    verifyStatus: 'failed',
    rejectReason: 'Bản file scan quá mờ và bị mất góc dấu đỏ xác thực. Vui lòng chụp lại bản gốc sắc nét phẳng phiu hơn.',
    createdAt: '2025-05-15T02:00:00Z',
    updatedAt: '2025-05-17T11:45:00Z',
    updatedBy: 'Trần Thị B'
  },
  {
    id: 'DEG-2025-008',
    employeeId: 'EMP-001',
    employeeName: 'Nguyễn Văn A',
    employeeCode: 'NV-2024-009',
    department: 'Phòng Công nghệ & Phần mềm',
    type: 'certificate',
    categoryName: 'GCP-PCA',
    title: 'Google Cloud Professional Cloud Architect',
    issuer: 'Google Cloud',
    country: 'Mỹ',
    documentNumber: 'GCP-PCA-771120',
    issueDate: '2025-03-01',
    expiryDate: '2027-03-01',
    notes: 'Khai báo bổ sung để lấy thưởng chứng chỉ kỹ thuật từ bộ phận PM.',
    attachment: {
      name: 'gcp_pca_scan_original.pdf',
      size: '5.2 MB',
      type: 'pdf',
      url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800'
    },
    appStatus: 'more_info',
    verifyStatus: 'unverified',
    moreInfoRequest: 'Vui lòng cung cấp link verify chứng chỉ hoặc bổ sung ảnh thẻ sinh viên/nhân viên lúc đăng ký thi.',
    createdAt: '2025-03-05T01:30:00Z',
    updatedAt: '2025-03-07T08:12:00Z',
    updatedBy: 'Trần Thị B'
  }
];

export const mockDefaultWorkflow: WorkflowStep[] = [
  { id: 'wf-1', stepNumber: 1, name: 'Employee Submit', actor: 'Employee', description: 'Nhân viên hoàn thiện thông tin, tải văn bằng gốc lên hệ thống và ấn Gửi duyệt.', isOptional: false },
  { id: 'wf-2', stepNumber: 2, name: 'Manager Feedback', actor: 'Manager', description: 'Trưởng bộ phận duyệt chuyên môn, thống kê định hướng phát triển năng lực nội bộ.', isOptional: true },
  { id: 'wf-3', stepNumber: 3, name: 'HR Verification', actor: 'HR', description: 'Phòng nhân sự xác minh văn bằng thật/giả với số hiệu hồ sơ, đối sánh, phê duyệt lưu trữ.', isOptional: false },
  { id: 'wf-4', stepNumber: 4, name: 'System Archived', actor: 'Admin', description: 'Chứng chỉ được tự động lưu kho dữ liệu số của tập đoàn, kích hoạt theo dõi hết hạn định kỳ.', isOptional: false }
];
