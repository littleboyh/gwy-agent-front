
import React from 'react';
import { User } from '../types';
import { Crown, TrendingUp, Clock, Settings, LogOut, FileText, ChevronRight, Bell } from 'lucide-react';

interface ProfilePageProps {
  user: User;
  onLogout: () => void;
  onBack: () => void;
  onNavigateToSettings: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ user, onLogout, onBack, onNavigateToSettings }) => {
  return (
    <div className="flex-1 h-full bg-slate-50 overflow-y-auto p-6 md:p-10 animate-in slide-in-from-right-4 duration-300">
      
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header & Membership Card */}
        <div className="relative rounded-2xl overflow-hidden shadow-xl bg-slate-900 text-white p-8">
           <div className="absolute top-0 right-0 p-48 bg-blue-600 rounded-full blur-[100px] opacity-30 -mr-20 -mt-20 pointer-events-none"></div>
           
           <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
             <div className="flex items-center gap-6">
               <div className="w-20 h-20 rounded-full border-4 border-slate-800 bg-slate-700 overflow-hidden shadow-lg">
                 <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
               </div>
               <div>
                 <h1 className="text-2xl font-bold flex items-center gap-2">
                   {user.name}
                   {user.isPro && <Crown size={20} className="text-yellow-400 fill-yellow-400" />}
                 </h1>
                 <p className="text-slate-400 mt-1">{user.email}</p>
                 <div className="mt-3 inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-yellow-600/20 to-yellow-400/20 border border-yellow-500/30 text-yellow-400 text-xs font-bold uppercase tracking-wider">
                   {user.isPro ? 'Pro 专业会员' : '免费用户'}
                 </div>
               </div>
             </div>

             <div className="flex flex-col items-end gap-3">
               <div className="text-right">
                 <div className="text-xs text-slate-400 uppercase tracking-wider">会员有效期至</div>
                 <div className="text-sm font-medium">2024年12月31日</div>
               </div>
               <button className="px-5 py-2 bg-white text-slate-900 rounded-lg text-sm font-bold hover:bg-slate-200 transition-colors shadow-lg">
                 续费会员
               </button>
             </div>
           </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
              <FileText size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-800">{user.examsCount}</div>
              <div className="text-xs text-slate-500 font-medium uppercase">累计批改篇数</div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-lg">
              <TrendingUp size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-800">{user.avgScore}</div>
              <div className="text-xs text-slate-500 font-medium uppercase">平均得分</div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
              <Clock size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-800">{user.daysActive}</div>
              <div className="text-xs text-slate-500 font-medium uppercase">坚持练习天数</div>
            </div>
          </div>
        </div>

        {/* Settings List */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <h3 className="font-bold text-slate-700">账户设置</h3>
          </div>
          <div className="divide-y divide-slate-100">
            <button 
              onClick={onNavigateToSettings}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3 text-slate-700">
                <Bell size={20} />
                <span className="font-medium">通知提醒</span>
              </div>
              <ChevronRight size={18} className="text-slate-400" />
            </button>
            <button 
              onClick={onNavigateToSettings}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3 text-slate-700">
                <Settings size={20} />
                <span className="font-medium">偏好设置</span>
              </div>
              <ChevronRight size={18} className="text-slate-400" />
            </button>
          </div>
        </div>

        {/* Logout */}
        <div className="flex justify-center pt-4">
          <button 
            onClick={onLogout}
            className="flex items-center gap-2 text-red-500 font-medium px-6 py-3 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut size={18} />
            退出登录
          </button>
        </div>

      </div>
    </div>
  );
};
