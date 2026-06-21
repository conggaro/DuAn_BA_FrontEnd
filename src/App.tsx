/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import DegreeListView from './components/DegreeListView';
import DegreeFormView from './components/DegreeFormView';
import DegreeDetailView from './components/DegreeDetailView';
import HRApprovalView from './components/HRApprovalView';
import ExpiryAlertsView from './components/ExpiryAlertsView';
import ReportsView from './components/ReportsView';
import AuditLogView from './components/AuditLogView';
import CategoriesView from './components/CategoriesView';
import WorkflowSettingsView from './components/WorkflowSettingsView';

import {
  Role,
  AppView,
  DegreeRecord,
  RecentActivity
} from './types';
import {
  mockDegreeRecords,
  mockRecentActivities
} from './mockData';

export default function App() {
  const [currentRole, setCurrentRole] = useState<Role>('hr'); // default to HR to showcase verification as requested
  const [currentView, setCurrentView] = useState<AppView>('dashboard');
  const [records, setRecords] = useState<DegreeRecord[]>([]);
  const [activities, setActivities] = useState<RecentActivity[]>([]);
  const [selectedRecordId, setSelectedRecordId] = useState<string | null>(null);
  const [editingRecordId, setEditingRecordId] = useState<string | null>(null);

  // Initialize and persist state with localStorage so demo edits work seamlessly
  useEffect(() => {
    const cachedRecords = localStorage.getItem('hcm_degrees');
    const cachedActivities = localStorage.getItem('hcm_activities');

    if (cachedRecords) {
      setRecords(JSON.parse(cachedRecords));
    } else {
      setRecords(mockDegreeRecords);
      localStorage.setItem('hcm_degrees', JSON.stringify(mockDegreeRecords));
    }

    if (cachedActivities) {
      setActivities(JSON.parse(cachedActivities));
    } else {
      setActivities(mockRecentActivities);
      localStorage.setItem('hcm_activities', JSON.stringify(mockRecentActivities));
    }
  }, []);

  const saveToStorage = (updatedRecords: DegreeRecord[], updatedActivities: RecentActivity[]) => {
    setRecords(updatedRecords);
    setActivities(updatedActivities);
    localStorage.setItem('hcm_degrees', JSON.stringify(updatedRecords));
    localStorage.setItem('hcm_activities', JSON.stringify(updatedActivities));
  };

  // 1. ADD / EDIT SAVE Record Action
  const handleSaveQualification = (payload: Partial<DegreeRecord>) => {
    let updatedRecords = [...records];
    let updatedActivities = [...activities];

    const operatorName = currentRole === 'employee' ? 'Nguyễn Văn A' : 'Trần Thị B (HR)';

    if (payload.id) {
      // Editing an existing record
      updatedRecords = records.map(record => {
        if (record.id === payload.id) {
          // If the record was previously approved, editing resets it to pending review
          const nextStatus = record.appStatus === 'approved' ? 'pending' : (payload.appStatus || record.appStatus);
          return {
            ...record,
            ...payload,
            appStatus: nextStatus,
            updatedAt: new Date().toISOString(),
            updatedBy: operatorName
          } as DegreeRecord;
        }
        return record;
      });

      // Insert system logs activity
      const activity: RecentActivity = {
        id: `act-${Date.now()}`,
        timestamp: 'Vừa xong',
        userName: operatorName,
        userRole: currentRole,
        actionText: `đã chỉnh sửa thông tin hồ sơ bằng cấp và chứng chỉ [${payload.title}].`,
        type: 'info'
      };
      updatedActivities = [activity, ...activities];
    } else {
      // Creating a new declaration record
      const newId = `DEG-2200-${Math.floor(100 + Math.random() * 900)}`;
      const newRecord: DegreeRecord = {
        id: newId,
        employeeId: payload.employeeId || 'EMP-001',
        employeeName: payload.employeeName || 'Cán bộ mới',
        employeeCode: payload.employeeCode || 'NV-2024-X',
        department: payload.department || 'Phòng ban công nghệ',
        type: payload.type || 'degree',
        categoryName: payload.categoryName || 'Đại học',
        title: payload.title || 'Văn bằng mới',
        major: payload.major,
        issuer: payload.issuer || 'Nơi cấp bằng',
        country: payload.country || 'Việt Nam',
        trainingType: payload.trainingType,
        classification: payload.classification,
        gpa: payload.gpa,
        documentNumber: payload.documentNumber || 'BK-10022',
        issueDate: payload.issueDate || '2025-01-01',
        expiryDate: payload.expiryDate,
        notes: payload.notes,
        appStatus: payload.appStatus || 'draft',
        verifyStatus: 'unverified',
        attachment: payload.attachment,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        updatedBy: operatorName
      };

      updatedRecords = [newRecord, ...records];

      const activity: RecentActivity = {
        id: `act-${Date.now()}`,
        timestamp: 'Vừa xong',
        userName: operatorName,
        userRole: currentRole,
        actionText: `đã khởi tạo báo cáo văn bằng mới [${payload.title}] lên trạng thái ${payload.appStatus === 'pending' ? 'Chờ duyệt' : 'Draft'}.`,
        type: payload.appStatus === 'pending' ? 'success' : 'info'
      };
      updatedActivities = [activity, ...activities];
    }

    saveToStorage(updatedRecords, updatedActivities);
    setCurrentView('degree-list');
    setEditingRecordId(null);
  };

  // 2. APPROVE Record Action (HR)
  const handleApproveRecord = (id: string) => {
    const updatedRecords = records.map(record => {
      if (record.id === id) {
        return {
          ...record,
          appStatus: 'approved',
          verifyStatus: 'verified',
          updatedAt: new Date().toISOString(),
          updatedBy: 'Trần Thị B (HR)'
        } as DegreeRecord;
      }
      return record;
    });

    const targetRecord = records.find(r => r.id === id);
    const activity: RecentActivity = {
      id: `act-${Date.now()}`,
      timestamp: 'Vừa xong',
      userName: 'Trần Thị B (HR)',
      userRole: 'hr',
      actionText: `đã PHÊ DUYỆT & XÁC MINH hợp lệ hồ sơ văn bằng [${targetRecord?.title}] của ${targetRecord?.employeeName}.`,
      type: 'success'
    };

    saveToStorage(updatedRecords, [activity, ...activities]);
  };

  // 3. REJECT Record Action (HR)
  const handleRejectRecord = (id: string, reason: string) => {
    const updatedRecords = records.map(record => {
      if (record.id === id) {
        return {
          ...record,
          appStatus: 'rejected',
          verifyStatus: 'failed',
          rejectReason: reason,
          updatedAt: new Date().toISOString(),
          updatedBy: 'Trần Thị B (HR)'
        } as DegreeRecord;
      }
      return record;
    });

    const targetRecord = records.find(r => r.id === id);
    const activity: RecentActivity = {
      id: `act-${Date.now()}`,
      timestamp: 'Vừa xong',
      userName: 'Trần Thị B (HR)',
      userRole: 'hr',
      actionText: `đã TỪ CHỐI DUYỆT hồ sơ văn bằng [${targetRecord?.title}] của ${targetRecord?.employeeName}. Lý do: ${reason}`,
      type: 'danger'
    };

    saveToStorage(updatedRecords, [activity, ...activities]);
  };

  // 4. REQUEST MORE INFO Record Action (HR)
  const handleRequestMoreInfo = (id: string, comment: string) => {
    const updatedRecords = records.map(record => {
      if (record.id === id) {
        return {
          ...record,
          appStatus: 'more_info',
          moreInfoRequest: comment,
          updatedAt: new Date().toISOString(),
          updatedBy: 'Trần Thị B (HR)'
        } as DegreeRecord;
      }
      return record;
    });

    const targetRecord = records.find(r => r.id === id);
    const activity: RecentActivity = {
      id: `act-${Date.now()}`,
      timestamp: 'Vừa xong',
      userName: 'Trần Thị B (HR)',
      userRole: 'hr',
      actionText: `đã gửi YÊU CẦU BỔ SUNG hỗ trợ hồ sơ cho [${targetRecord?.title}]. Nội dung: ${comment}`,
      type: 'warning'
    };

    saveToStorage(updatedRecords, [activity, ...activities]);
  };

  // 5. DELETE Record Action
  const handleDeleteRecord = (id: string) => {
    const targetRecord = records.find(r => r.id === id);
    const updatedRecords = records.filter(record => record.id !== id);

    const activity: RecentActivity = {
      id: `act-${Date.now()}`,
      timestamp: 'Vừa xong',
      userName: 'Hệ thống Admin',
      userRole: 'admin',
      actionText: `đã XÓA và HỦY BỎ tài liệu hồ sơ [${targetRecord?.title}] khỏi bộ lưu trữ dữ liệu nhân sự.`,
      type: 'danger'
    };

    // If currently viewing deleted detail, exit back to list
    if (selectedRecordId === id) {
      setSelectedRecordId(null);
    }

    saveToStorage(updatedRecords, [activity, ...activities]);
  };

  // Dynamic values counts for counts markers
  const pendingCountByRole = records.filter(r => r.appStatus === 'pending').length;
  const expiringCountByRole = records.filter(e => {
    if (!e.expiryDate) return false;
    const exp = new Date(e.expiryDate);
    const now = new Date('2026-06-21');
    const diffDays = Math.ceil((exp.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays > 0 && diffDays <= 90;
  }).length;

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100 text-slate-800 font-sans antialiased">
      
      {/* Side Bar Navigation & Simulation controllers */}
      <Sidebar
        currentRole={currentRole}
        setCurrentRole={setCurrentRole}
        currentView={currentView}
        setCurrentView={(view) => {
          setCurrentView(view);
          setSelectedRecordId(null);
          setEditingRecordId(null);
        }}
        pendingCount={pendingCountByRole}
        expiringCount={expiringCountByRole}
      />

      {/* Primary scroll canvas content */}
      <main className="flex-1 overflow-y-auto flex flex-col min-w-0">
        
        {/* Main Content Router */}
        {(() => {
          // Inner detail routing
          if (selectedRecordId) {
            const activeRecord = records.find(r => r.id === selectedRecordId);
            if (activeRecord) {
              return (
                <DegreeDetailView
                  record={activeRecord}
                  currentRole={currentRole}
                  onBack={() => setSelectedRecordId(null)}
                  onEdit={(id) => {
                    setEditingRecordId(id);
                    setSelectedRecordId(null);
                    setCurrentView('add-edit');
                  }}
                  onApprove={handleApproveRecord}
                  onReject={handleRejectRecord}
                />
              );
            }
          }

          switch (currentView) {
            case 'dashboard':
              return (
                <DashboardView
                  records={records}
                  activities={activities}
                  onNavigateToView={(view) => setCurrentView(view)}
                  onViewRecord={(id) => setSelectedRecordId(id)}
                />
              );

            case 'degree-list':
              return (
                <DegreeListView
                  records={records}
                  currentRole={currentRole}
                  onAddNew={() => {
                    setEditingRecordId(null);
                    setCurrentView('add-edit');
                  }}
                  onEditRecord={(id) => {
                    setEditingRecordId(id);
                    setCurrentView('add-edit');
                  }}
                  onViewDetail={(id) => setSelectedRecordId(id)}
                  onApproveRecord={handleApproveRecord}
                  onRejectRecord={handleRejectRecord}
                  onDeleteRecord={handleDeleteRecord}
                />
              );

            case 'add-edit':
              return (
                <DegreeFormView
                  currentRole={currentRole}
                  editingId={editingRecordId}
                  records={records}
                  onSave={handleSaveQualification}
                  onCancel={() => {
                    setEditingRecordId(null);
                    setCurrentView('degree-list');
                  }}
                />
              );

            case 'hr-verify':
              return (
                <HRApprovalView
                  records={records}
                  currentRole={currentRole}
                  onApprove={handleApproveRecord}
                  onReject={handleRejectRecord}
                  onRequestMoreInfo={handleRequestMoreInfo}
                />
              );

            case 'expiring':
              return <ExpiryAlertsView records={records} />;

            case 'reports':
              return <ReportsView />;

            case 'categories':
              return <CategoriesView />;

            case 'workflow':
              return <WorkflowSettingsView />;

            case 'audit-log':
              return <AuditLogView />;

            default:
              return (
                <div className="flex-1 p-6 flex items-center justify-center text-slate-500 text-sm">
                  Màn hình đang được xây dựng...
                </div>
              );
          }
        })()}

      </main>

    </div>
  );
}
