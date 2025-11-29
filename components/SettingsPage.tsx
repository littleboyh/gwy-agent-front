
import React from 'react';
import { ArrowLeft, Bell, Lock, Monitor, User, ToggleLeft, ToggleRight } from 'lucide-react';

interface SettingsPageProps {
  onBack: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ onBack }) => {
  return (
    <div className="flex-1 h-full bg-slate-50 overflow-y-auto p-6 md:p-10 animate-in slide-in-from-right-4 duration-300">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button onClick={onBack} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-600">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold text-slate-800">系统设置</h1>
        </div>

        {/* Profile Settings */}
        <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
            <User size={18} className="text-blue-600" />
            <h3 className="font-bold text-slate-700">个人资料</h3>
          </div>
          <div className="p-6 space-y-6">
            <div className="flex items-center gap-6">
               <div className="w-20 h-20 rounded-full bg-slate-100 border-2 border-slate-200 flex items-center justify-center overflow-hidden">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" className="w-full h-full" />
               </div>
               <button className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                 更换头像
               </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">昵称</label>
                <input type="text" defaultValue="陆行止" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
               <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">邮箱</label>
                <input type="email" defaultValue="candidate@example.com" disabled className="w-full p-3 bg-slate-100 border border-slate-200 rounded-lg text-sm text-slate-500 cursor-not-allowed" />
              </div>
            </div>
          </div>
        </section>

        {/* Display Settings */}
        <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
            <Monitor size={18} className="text-indigo-600" />
            <h3 className="font-bold text-slate-700">界面显示</h3>
          </div>
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-slate-800">申论正文字号</div>
                <div className="text-xs text-slate-500 mt-1">调整阅读和编辑时的字体大小</div>
              </div>
              <div className="flex bg-slate-100 p-1 rounded-lg">
                <button className="px-4 py-1.5 text-xs font-medium text-slate-600 hover:bg-white hover:shadow-sm rounded-md transition-all">小</button>
                <button className="px-4 py-1.5 text-xs font-medium bg-white shadow-sm text-slate-900 rounded-md transition-all">中</button>
                <button className="px-4 py-1.5 text-xs font-medium text-slate-600 hover:bg-white hover:shadow-sm rounded-md transition-all">大</button>
              </div>
            </div>
            <div className="flex items-center justify-between">
               <div>
                <div className="font-medium text-slate-800">紧凑模式</div>
                <div className="text-xs text-slate-500 mt-1">减少页面留白，显示更多内容</div>
              </div>
              <button className="text-slate-300 hover:text-blue-600 transition-colors">
                 <ToggleLeft size={36} />
              </button>
            </div>
          </div>
        </section>

        {/* Security Settings */}
        <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
            <Lock size={18} className="text-emerald-600" />
            <h3 className="font-bold text-slate-700">安全中心</h3>
          </div>
          <div className="p-6 space-y-4">
             <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">当前密码</label>
                <input type="password" placeholder="••••••••" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">新密码</label>
                <input type="password" placeholder="••••••••" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
              </div>
               <div className="pt-2">
                 <button className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-sm font-medium transition-colors">
                   更新密码
                 </button>
               </div>
          </div>
        </section>

        {/* Notifications */}
         <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
            <Bell size={18} className="text-orange-500" />
            <h3 className="font-bold text-slate-700">通知偏好</h3>
          </div>
          <div className="divide-y divide-slate-50">
             <div className="p-6 flex items-center justify-between">
               <div>
                 <div className="font-medium text-slate-800">评审完成通知</div>
                 <div className="text-xs text-slate-500 mt-1">当AI完成申论批改时发送提醒</div>
               </div>
               <button className="text-blue-600">
                  <ToggleRight size={36} />
               </button>
             </div>
             <div className="p-6 flex items-center justify-between">
               <div>
                 <div className="font-medium text-slate-800">考试倒计时提醒</div>
                 <div className="text-xs text-slate-500 mt-1">模拟考试结束前5分钟提醒</div>
               </div>
               <button className="text-blue-600">
                  <ToggleRight size={36} />
               </button>
             </div>
          </div>
        </section>

      </div>
    </div>
  );
};
