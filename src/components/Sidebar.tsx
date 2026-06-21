/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  Role,
  AppView
} from '../types';
import {
  LayoutDashboard,
  GraduationCap,
  FilePlus2,
  FolderTree,
  FileClock,
  ShieldCheck,
  AlertTriangle,
  History,
  GitBranch,
  UserCheck,
  Menu,
  X,
  Bell
} from 'lucide-react';

interface SidebarProps {
  currentRole: Role;
  setCurrentRole: (role: Role) => void;
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  pendingCount: number;
  expiringCount: number;
}

export default function Sidebar({
  currentRole,
  setCurrentRole,
  currentView,
  setCurrentView,
  pendingCount,
  expiringCount
}: SidebarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const getRoleLabel = (role: Role) => {
    switch (role) {
      case 'employee': return 'Nhân viên (Employee)';
      case 'manager': return 'Quản lý (Manager)';
      case 'hr': return 'Quản trị Nhân sự (HR)';
      case 'admin': return 'Hệ thống (Admin)';
    }
  };

  const getRoleBadgeColor = (role: Role) => {
    switch (role) {
      case 'employee': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'manager': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'hr': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'admin': return 'bg-purple-50 text-purple-700 border-purple-200';
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard Tổng quan', icon: LayoutDashboard, roles: ['employee', 'manager', 'hr', 'admin'] },
    { id: 'degree-list', label: 'Tra cứu Bằng cấp', icon: GraduationCap, roles: ['employee', 'manager', 'hr', 'admin'] },
    { id: 'add-edit', label: 'Khai báo Mới', icon: FilePlus2, roles: ['employee', 'admin'] },
    { id: 'hr-verify', label: 'HR Phê duyệt & Xác minh', icon: ShieldCheck, roles: ['hr', 'admin'], count: pendingCount },
    { id: 'expiring', label: 'Chứng chỉ sắp hết hạn', icon: AlertTriangle, roles: ['manager', 'hr', 'admin'], count: expiringCount, color: 'text-amber-500' },
    { id: 'reports', label: 'Thống kê & Báo cáo', icon: FileClock, roles: ['manager', 'hr', 'admin'] },
    { id: 'categories', label: 'Quản lý Danh mục', icon: FolderTree, roles: ['admin'] },
    { id: 'workflow', label: 'Cấu hình Workflow', icon: GitBranch, roles: ['admin'] },
    { id: 'audit-log', label: 'Nhật ký Audit Log', icon: History, roles: ['admin'] },
  ];

  const visibleMenuItems = menuItems.filter(item => item.roles.includes(currentRole));

  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-900 text-white">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800 flex items-center gap-3">
        <div className="bg-[#1677FF] p-2 rounded-lg text-white">
          <GraduationCap className="h-6 w-6" id="logo-icon" />
        </div>
        <div>
          <h1 className="font-sans font-bold text-lg tracking-tight leading-none text-white">HCM Certify</h1>
          <p className="font-mono text-xs text-slate-400 mt-1">Enterprise B2B B&C</p>
        </div>
      </div>

      {/* Role Switcher Sandbox */}
      <div className="p-4 mx-4 my-3 bg-slate-800/60 border border-slate-700 rounded-xl">
        <div className="flex items-center justify-between mb-2">
          <span className="font-sans text-xs font-semibold text-slate-400 uppercase tracking-widest">
            Giả lập Vai trò (Role)
          </span>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
          </span>
        </div>
        <div className="relative">
          <select
            id="role-selector"
            className="w-full text-xs font-medium rounded-lg bg-slate-900 border border-slate-700 text-slate-200 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-[#1677FF] transition cursor-pointer"
            value={currentRole}
            onChange={(e) => {
              const nextRole = e.target.value as Role;
              setCurrentRole(nextRole);
              // Fallback view redirection if new role doesn't have privileges
              const supportedViews = menuItems.filter(i => i.roles.includes(nextRole)).map(i => i.id);
              if (!supportedViews.includes(currentView)) {
                setCurrentView('dashboard');
              }
            }}
          >
            <option value="employee">👨‍💻 Employee (Nguyễn Văn A)</option>
            <option value="manager">💼 Manager (Phạm Minh C)</option>
            <option value="hr">🕵️‍♀️ HR Manager (Trần Thị B)</option>
            <option value="admin">⚙️ Global Admin</option>
          </select>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="text-[10px] text-slate-400">Đang đóng vai:</span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getRoleBadgeColor(currentRole)}`}>
            {getRoleLabel(currentRole)}
          </span>
        </div>
      </div>

      {/* Navigation Menus */}
      <div className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <span className="px-4 py-2 block text-[10px] font-bold text-slate-500 uppercase tracking-widest">
          Phân hệ Quản trị
        </span>
        {visibleMenuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              id={`nav-item-${item.id}`}
              key={item.id}
              onClick={() => {
                setCurrentView(item.id as AppView);
                setMobileOpen(false);
              }}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition text-left text-sm ${
                isActive
                  ? 'bg-[#1677FF] text-white font-medium shadow-lg shadow-blue-900/40'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`h-4 w-4 ${item.color || 'text-current'}`} />
                <span>{item.label}</span>
              </div>
              {item.count !== undefined && item.count > 0 && (
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                  isActive ? 'bg-white text-[#1677FF]' : 'bg-rose-550 text-white bg-red-650 bg-red-600'
                }`}>
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Connected Status Footer */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/60 text-xs text-slate-400 space-y-2">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-green-500"></div>
          <span>Kết nối: Workday API / SAP SF</span>
        </div>
        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span>Enterprise Portal v3.1</span>
          <span>SSL Secure</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Left-positioned persistent) */}
      <aside className="hidden lg:block w-72 h-screen shrink-0 sticky top-0 bg-slate-900 border-r border-slate-800">
        {sidebarContent}
      </aside>

      {/* Mobile Top Header Ribbon */}
      <header className="lg:hidden w-full h-16 bg-slate-900 text-white flex items-center justify-between px-4 sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-3">
          <button
            id="mobile-menu-trigger"
            onClick={() => setMobileOpen(true)}
            className="p-1 hover:bg-slate-800 rounded-md transition"
          >
            <Menu className="h-6 w-6 text-white" />
          </button>
          <div className="bg-[#1677FF] p-1.5 rounded text-white flex items-center justify-center">
            <GraduationCap className="h-4 w-4" />
          </div>
          <span className="font-bold text-sm tracking-tight">HCM Certify</span>
        </div>

        <div className="flex items-center gap-3">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getRoleBadgeColor(currentRole)}`}>
            {currentRole.toUpperCase()}
          </span>
          <button className="relative p-1 hover:bg-slate-800 rounded-full text-slate-300">
            <Bell className="h-5 w-5" />
            {(pendingCount + expiringCount) > 0 && (
              <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden bg-black/60 backdrop-blur-xs transition">
          <div className="relative w-72 max-w-sm h-full shadow-2xl animate-in slide-in-from-left duration-200">
            {sidebarContent}
            <button
              id="mobile-menu-close"
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 p-2 bg-slate-800 hover:bg-slate-700 text-white rounded-full transition"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex-1" onClick={() => setMobileOpen(false)}></div>
        </div>
      )}
    </>
  );
}
