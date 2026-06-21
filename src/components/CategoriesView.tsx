/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  DegreeCategory,
  CertificateCategory
} from '../types';
import {
  mockDegreeCategories,
  mockCertificates
} from '../mockData';
import {
  GraduationCap,
  Award,
  Plus,
  Trash2,
  Edit2,
  FolderTree,
  CheckCircle,
  ToggleLeft,
  X,
  Search
} from 'lucide-react';

export default function CategoriesView() {
  const [activeTab, setActiveTab] = useState<'degrees' | 'certs'>('degrees');
  const [degreeCats, setDegreeCats] = useState<DegreeCategory[]>(mockDegreeCategories);
  const [certCats, setCertCats] = useState<CertificateCategory[]>(mockCertificates);

  const [searchTerm, setSearchTerm] = useState('');

  // CRUD Modals State
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [targetId, setTargetId] = useState<string | null>(null);

  // Form Fields State
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [descOrVersion, setDescOrVersion] = useState('');
  const [defaultDuration, setDefaultDuration] = useState(36);
  const [defaultIssuer, setDefaultIssuer] = useState('');

  const handleOpenCreate = () => {
    setModalMode('create');
    setTargetId(null);
    setCode('');
    setName('');
    setDescOrVersion('');
    setDefaultDuration(36);
    setDefaultIssuer('');
    setShowModal(true);
  };

  const handleOpenEdit = (item: any) => {
    setModalMode('edit');
    setTargetId(item.id);
    setCode(item.code);
    setName(item.name);
    if (activeTab === 'degrees') {
      setDescOrVersion(item.description || '');
    } else {
      setDescOrVersion(item.version || '');
      setDefaultDuration(item.defaultDurationMonths || 36);
      setDefaultIssuer(item.issuer || '');
    }
    setShowModal(true);
  };

  const handleToggleStatus = (id: string) => {
    if (activeTab === 'degrees') {
      setDegreeCats(prev => prev.map(item =>
        item.id === id ? { ...item, status: item.status === 'active' ? 'inactive' : 'active' } : item
      ));
    } else {
      setCertCats(prev => prev.map(item =>
        item.id === id ? { ...item, status: item.status === 'active' ? 'inactive' : 'active' } : item
      ));
    }
  };

  const handleDeleteItem = (id: string) => {
    if (confirm('Bạn có đồng ý xóa mục danh mục này? Hành động có thể ảnh hưởng tới các tờ khai đang sử dụng.')) {
      if (activeTab === 'degrees') {
        setDegreeCats(prev => prev.filter(item => item.id !== id));
      } else {
        setCertCats(prev => prev.filter(item => item.id !== id));
      }
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !name.trim()) {
      alert('Vui lòng điền mã danh mục và tên mô tả.');
      return;
    }

    if (activeTab === 'degrees') {
      if (modalMode === 'create') {
        const payload: DegreeCategory = {
          id: `degcat-${Date.now()}`,
          code,
          name,
          description: descOrVersion,
          status: 'active'
        };
        setDegreeCats(p => [...p, payload]);
      } else {
        setDegreeCats(p => p.map(item =>
          item.id === targetId ? { ...item, code, name, description: descOrVersion } : item
        ));
      }
    } else {
      if (modalMode === 'create') {
        const payload: CertificateCategory = {
          id: `certcat-${Date.now()}`,
          code,
          name,
          version: descOrVersion || 'v1.0',
          defaultDurationMonths: defaultDuration,
          issuer: defaultIssuer || 'Tổ chức chuyên nghiệp',
          status: 'active'
        };
        setCertCats(p => [...p, payload]);
      } else {
        setCertCats(p => p.map(item =>
          item.id === targetId ? { ...item, code, name, version: descOrVersion, defaultDurationMonths: defaultDuration, issuer: defaultIssuer } : item
        ));
      }
    }

    setShowModal(false);
    alert('Đã cập nhật danh mục thành công.');
  };

  return (
    <div className="flex-1 p-6 lg:p-10 bg-slate-50 space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <FolderTree className="h-6.5 w-6.5 text-[#1677FF]" />
            Quản trị Danh mục Bằng cấp & Chứng chỉ
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Cấu hình phân quyền hệ học vị và các chứng chỉ chuyên nghiệp bắt buộc trong chương trình đào tạo của doanh nghiệp.
          </p>
        </div>

        {/* Create CTAs */}
        <button
          onClick={handleOpenCreate}
          className="flex items-center gap-2 p-3 text-xs font-bold bg-[#1677FF] hover:bg-[#0050B3] text-white rounded-lg transition shadow-lg shadow-blue-500/10 cursor-pointer"
        >
          <Plus className="h-4.5 w-4.5" />
          <span>Thêm Danh mục Mới</span>
        </button>
      </div>

      {/* Dual Tabs Selector & Search */}
      <div className="flex flex-col sm:flex-row justify-between items-center bg-white border border-slate-200 p-2.5 rounded-2xl gap-4">
        
        {/* Toggle subtabs */}
        <div className="flex gap-1 p-1 bg-slate-100 rounded-xl w-full sm:w-auto">
          <button
            onClick={() => { setActiveTab('degrees'); setSearchTerm(''); }}
            className={`flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-lg transition w-full sm:w-auto ${
              activeTab === 'degrees' ? 'bg-[#1677FF] text-white shadow-xs' : 'text-slate-500'
            }`}
          >
            <GraduationCap className="h-4.5 w-4.5" />
            Trình độ Học vị / Học hàm (Đại học...)
          </button>
          <button
            onClick={() => { setActiveTab('certs'); setSearchTerm(''); }}
            className={`flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-lg transition w-full sm:w-auto ${
              activeTab === 'certs' ? 'bg-[#1677FF] text-white shadow-xs' : 'text-slate-500'
            }`}
          >
            <Award className="h-4.5 w-4.5" />
            Chứng chỉ chuyên nghiệp (AWS, PMP...)
          </button>
        </div>

        {/* Category search bar */}
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Tìm mã hoặc tên danh mục..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1677FF] bg-slate-50/60"
          />
        </div>

      </div>

      {/* Categories table directory rendering */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden animate-in fade-in">
        
        {activeTab === 'degrees' ? (
          /* TABLE 1: Degrees catalog */
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                  <th className="py-3 px-6">Mã danh mục</th>
                  <th className="py-3 px-6">Tên học vị học hàm chính xác</th>
                  <th className="py-3 px-6 text-left">Đặc tả mô tả nội hàm</th>
                  <th className="py-3 px-6 text-center w-28">Vận hành</th>
                  <th className="py-3 px-6 text-center w-28">Tác vụ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                {degreeCats
                  .filter(item => item.code.toLowerCase().includes(searchTerm.toLowerCase()) || item.name.toLowerCase().includes(searchTerm.toLowerCase()))
                  .map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition duration-150">
                      <td className="py-3 px-6 font-mono font-bold text-[#1677FF]">
                        {item.code}
                      </td>
                      <td className="py-3 px-6 font-bold text-slate-900">
                        {item.name}
                      </td>
                      <td className="py-3 px-6 text-slate-500 truncate max-w-sm" title={item.description}>
                        {item.description}
                      </td>
                      <td className="py-3 px-6 text-center">
                        <button
                          onClick={() => handleToggleStatus(item.id)}
                          className={`px-3 py-1 rounded text-[10px] font-bold border transition ${
                            item.status === 'active'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-red-50 text-red-650 border-red-200'
                          }`}
                        >
                          {item.status === 'active' ? 'Đang kích hoạt' : 'Ngừng hoạt động'}
                        </button>
                      </td>
                      <td className="py-3 px-6 text-center">
                        <div className="flex justify-center gap-1.5">
                          <button
                            onClick={() => handleOpenEdit(item)}
                            className="p-1 hover:bg-slate-100 text-yellow-600 rounded transition"
                            title="Sửa danh mục"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteItem(item.id)}
                            className="p-1 hover:bg-slate-100 text-red-650 text-red-600 rounded transition"
                            title="Xóa danh mục"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* TABLE 2: Certifications catalog */
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-bold text-slate-300 uppercase tracking-widest border-b border-slate-100 text-slate-400">
                  <th className="py-3 px-6">Mã chứng chỉ</th>
                  <th className="py-3 px-6">Tên đầy đủ (Chứng chỉ)</th>
                  <th className="py-3 px-6">Chứng chỉ / Phiên bản</th>
                  <th className="py-3 px-6">Tổ chức cấp (Mặc định)</th>
                  <th className="py-3 px-6 text-center">Thời hạn áp đặt (tháng)</th>
                  <th className="py-3 px-6 text-center">Vận hành</th>
                  <th className="py-3 px-6 text-center">Tác vụ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                {certCats
                  .filter(item => item.code.toLowerCase().includes(searchTerm.toLowerCase()) || item.name.toLowerCase().includes(searchTerm.toLowerCase()))
                  .map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition duration-150">
                      <td className="py-3 px-6 font-mono font-bold text-purple-600">
                        {item.code}
                      </td>
                      <td className="py-3 px-6 font-bold text-slate-900">
                        {item.name}
                      </td>
                      <td className="py-3 px-6 text-slate-500 font-medium font-sans">
                        {item.version}
                      </td>
                      <td className="py-3 px-6 text-slate-500">
                        {item.issuer}
                      </td>
                      <td className="py-3 px-6 text-center font-mono font-semibold text-slate-800">
                        {item.defaultDurationMonths > 0 ? `${item.defaultDurationMonths} tháng` : 'Vĩnh viễn'}
                      </td>
                      <td className="py-3 px-6 text-center">
                        <button
                          onClick={() => handleToggleStatus(item.id)}
                          className={`px-3 py-1 rounded text-[10px] font-bold border transition ${
                            item.status === 'active'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-red-50 text-red-650 border-red-200'
                          }`}
                        >
                          {item.status === 'active' ? 'Đang hoạt động' : 'Ngừng hoạt động'}
                        </button>
                      </td>
                      <td className="py-3 px-6 text-center">
                        <div className="flex justify-center gap-1.5">
                          <button
                            onClick={() => handleOpenEdit(item)}
                            className="p-1 hover:bg-slate-100 text-yellow-600 rounded transition"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteItem(item.id)}
                            className="p-1 hover:bg-slate-100 text-red-601 text-red-600 rounded transition"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

      {/* CRUD Overlay Dialog Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50">
          <form onSubmit={handleSave} className="bg-white border border-slate-200 rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-4 animate-in zoom-in-95 duration-150">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2 flex justify-between">
              <span>{modalMode === 'create' ? 'Tạo mới danh vị đào tạo' : 'Cập nhật mục danh mục'}</span>
              <button type="button" onClick={() => setShowModal(false)} className="text-slate-400 hover:text-red-651"><X className="h-4.5 w-4.5" /></button>
            </h3>

            <div className="space-y-3 text-xs">
              
              <div>
                <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Mã danh mục (Mã rút gọn) *</label>
                <input
                  type="text"
                  placeholder="e.g. AWS-SA hoặc DH"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF] font-mono font-bold"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Tên danh mục đầy đủ *</label>
                <input
                  type="text"
                  placeholder="e.g. Đại Học hoặc AWS Certified Cloud Practitioner"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
                />
              </div>

              {activeTab === 'degrees' ? (
                <div>
                  <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Mô tả đặc tả lớp học trình</label>
                  <input
                    type="text"
                    placeholder="e.g. Trình thạc sĩ thạc học sau đại học chuyên ngành"
                    value={descOrVersion}
                    onChange={(e) => setDescOrVersion(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
                  />
                </div>
              ) : (
                <>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Phiên bản đào tạo (Version)</label>
                    <input
                      type="text"
                      placeholder="e.g. PMBOK v7"
                      value={descOrVersion}
                      onChange={(e) => setDescOrVersion(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Tổ chức cấp (Mặc định)</label>
                    <input
                      type="text"
                      value={defaultIssuer}
                      onChange={(e) => setDefaultIssuer(e.target.value)}
                      placeholder="e.g. Amazon Web Services (AWS)"
                      className="w-full p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase">Thời hạn mặc định hiệu lực (tháng)</label>
                    <input
                      type="number"
                      value={defaultDuration}
                      onChange={(e) => setDefaultDuration(Number(e.target.value))}
                      className="w-full p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1677FF] font-mono"
                    />
                  </div>
                </>
              )}

            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 text-xs">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 font-semibold hover:bg-slate-50 transition"
              >
                Hủy bỏ
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#1677FF] hover:bg-[#0050B3] text-white text-xs font-bold rounded-lg transition"
              >
                Lưu danh mục
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
