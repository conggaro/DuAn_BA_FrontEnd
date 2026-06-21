/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  WorkflowStep
} from '../types';
import {
  mockDefaultWorkflow
} from '../mockData';
import {
  GitBranch,
  Plus,
  Trash2,
  Settings,
  ArrowRight,
  ShieldAlert,
  UserCheck2,
  CheckCircle,
  Clock,
  GitMerge
} from 'lucide-react';

export default function WorkflowSettingsView() {
  const [steps, setSteps] = useState<WorkflowStep[]>(mockDefaultWorkflow);

  const handleAddStep = () => {
    const nextNum = steps.length + 1;
    const newStep: WorkflowStep = {
      id: `step-${Date.now()}`,
      stepNumber: nextNum,
      name: `Custom Review Step ${nextNum}`,
      actor: 'HR',
      description: 'Cán bộ hậu kiểm kiểm tra nội dung trước khi chuyển sang kho lưu trữ chính thức.',
      isOptional: true
    };
    setSteps([...steps, newStep]);
    alert('Đã bổ sung lớp phê duyệt thành công vào tuyến trình.');
  };

  const handleDeleteStep = (id: string) => {
    if (steps.length <= 2) {
      alert('Không thể xóa! Luồng phê duyệt cơ bản bắt buộc phải có ít nhất 2 bước.');
      return;
    }
    const filtered = steps.filter(s => s.id !== id);
    // Re-index step numbers
    const reindexed = filtered.map((step, idx) => ({
      ...step,
      stepNumber: idx + 1
    }));
    setSteps(reindexed);
    alert('Đã loại bỏ bước khỏi tuyến trình xử lý.');
  };

  const handleUpdateStepActor = (id: string, actor: any) => {
    setSteps(prev => prev.map(s => s.id === id ? { ...s, actor } : s));
  };

  const handleToggleOptional = (id: string) => {
    setSteps(prev => prev.map(s => s.id === id ? { ...s, isOptional: !s.isOptional } : s));
  };

  const handleUpdateStepName = (id: string, name: string) => {
    setSteps(prev => prev.map(s => s.id === id ? { ...s, name } : s));
  };

  const handleUpdateStepDesc = (id: string, description: string) => {
    setSteps(prev => prev.map(s => s.id === id ? { ...s, description } : s));
  };

  const getActorIcon = (actor: string) => {
    switch (actor) {
      case 'Employee': return '👨‍💻';
      case 'Manager': return '💼';
      case 'HR': return '🕵️‍♀️';
      case 'Admin': return '⚙️';
      default: return '👤';
    }
  };

  return (
    <div className="flex-1 p-6 lg:p-10 bg-slate-50 space-y-6 animate-in fade-in duration-200">
      
      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <GitBranch className="h-6.5 w-6.5 text-[#1677FF]" />
            Cấu hình Tuyến trình duyệt (Workflow Builder)
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Thiết kế chuỗi kiểm duyệt động theo quy trình nghiệm thu bằng cấp. Thêm bớt và phân định quyền quyết định cho từng vị trí phòng ban.
          </p>
        </div>

        {/* Append button */}
        <button
          onClick={handleAddStep}
          className="flex items-center gap-2 p-3 text-xs font-bold bg-[#1677FF] hover:bg-[#0050B3] text-white rounded-lg transition shadow-lg shadow-blue-500/10 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Thêm Bước Phê Duyệt</span>
        </button>
      </div>

      {/* Graphical Flow chart connections */}
      <div className="bg-slate-900 p-6 rounded-2xl text-slate-100 space-y-4 shadow-xl">
        <h3 className="text-xs font-bold text-amber-500 uppercase tracking-widest flex items-center gap-2">
          <GitMerge className="h-4.5 w-4.5" />
          Sơ đồ tuyến trình phân rã dữ liệu
        </h3>

        <div className="flex flex-wrap items-center justify-start gap-3 md:gap-5 overflow-x-auto py-3">
          {steps.map((step, idx) => {
            const isLast = idx === steps.length - 1;
            return (
              <React.Fragment key={step.id}>
                
                {/* Node Box card layout */}
                <div className="bg-slate-800 border-2 border-slate-700 hover:border-[#1677FF] rounded-xl p-4 w-52 shrink-0 space-y-2 transition shadow-lg text-left">
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-slate-400 font-bold">BƯỚC 0{step.stepNumber}</span>
                    <span className="px-2 py-0.5 rounded-full font-bold bg-slate-900/60 text-slate-350">
                      {step.isOptional ? 'Optional' : 'Bắt buộc'}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-xs truncate" title={step.name}>{step.name}</h4>
                    <p className="text-[10px] text-slate-400 truncate mt-0.5">{step.description}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-705 flex items-center gap-1.5 text-xs text-slate-100 border-slate-700">
                    <span className="text-sm">{getActorIcon(step.actor)}</span>
                    <span className="font-bold underline">{step.actor} Node</span>
                  </div>
                </div>

                {/* Arrow connector */}
                {!isLast && (
                  <div className="flex items-center shrink-0">
                    <ArrowRight className="h-5 w-5 text-[#1677FF]/80 hidden md:block" />
                    <span className="text-xs font-mono text-slate-600 block md:hidden">↳</span>
                  </div>
                )}

              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Detailed Node adjustments listings Grid */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-900">Chi tiết cấu hình phân rã bước:</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {steps.map((step) => {
            return (
              <div key={step.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4 flex flex-col justify-between hover:shadow-md transition">
                
                <div className="space-y-3.5">
                  
                  {/* Step Title & Node Number */}
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <span className="bg-[#1677FF] text-white font-mono font-bold text-xs h-6 w-6 rounded-full flex items-center justify-center">
                        {step.stepNumber}
                      </span>
                      <input
                        type="text"
                        value={step.name}
                        onChange={(e) => handleUpdateStepName(step.id, e.target.value)}
                        className="font-bold text-slate-900 text-xs border-b border-transparent focus:border-[#1677FF] bg-transparent focus:outline-none focus:bg-slate-50 rounded px-1.5 py-0.5 w-48"
                      />
                    </div>

                    {/* Delete node option */}
                    <button
                      onClick={() => handleDeleteStep(step.id)}
                      className="p-1 hover:bg-red-50 text-slate-400 hover:text-red-650 text-red-600 rounded transition"
                      title="Xóa bước duyệt này"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Description adjustment input */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 block mb-1 uppercase">Mô tả tác vụ phê duyệt</label>
                    <textarea
                      value={step.description}
                      onChange={(e) => handleUpdateStepDesc(step.id, e.target.value)}
                      rows={2}
                      className="w-full p-2 text-[11px] border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-[#1677FF]"
                    />
                  </div>

                </div>

                {/* Actor details Selection bottom bar */}
                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                  
                  {/* Select Actor Dropdown */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Đối tượng xử lý:</span>
                    <select
                      value={step.actor}
                      onChange={(e) => handleUpdateStepActor(step.id, e.target.value as any)}
                      className="p-1 text-xs border border-slate-300 rounded bg-slate-50 focus:outline-none cursor-pointer"
                    >
                      <option value="Employee">Employee (Mã tự động)</option>
                      <option value="Manager">Manager (Quản lý trực tiếp)</option>
                      <option value="HR">HR Manager (Bộ kỹ thuật duyệt)</option>
                      <option value="Admin">Admin (Hạ quản trị cấu hình)</option>
                    </select>
                  </div>

                  {/* Toggle Required vs Optional status */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Kiểu kiểm tra:</span>
                    <button
                      type="button"
                      onClick={() => handleToggleOptional(step.id)}
                      className={`text-[10px] font-bold px-2 py-1 rounded transition ${
                        step.isOptional
                          ? 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          : 'bg-[#1677FF]/10 text-[#1677FF] hover:bg-[#1677FF]/25'
                      }`}
                    >
                      {step.isOptional ? 'Không bắt buộc' : 'Bắt buộc'}
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
}
