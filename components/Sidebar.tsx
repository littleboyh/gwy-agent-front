
import React from 'react';
import { FileText, Plus, Settings, User as UserIcon, ChevronLeft, ChevronRight, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { EssayData, ViewState } from '../types';

interface SidebarProps {
  history: EssayData[];
  onSelect: (id: string) => void;
  onNew: () => void;
  selectedId: string;
  activeView: ViewState;
  onChangeView: (view: ViewState) => void;
  isCollapsed: boolean;
  toggleCollapse: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  history, 
  onSelect, 
  onNew, 
  selectedId, 
  activeView,
  onChangeView,
  isCollapsed,
  toggleCollapse
}) => {
  return (
    <div 
      className={`${isCollapsed ? 'w-16' : 'w-64'} bg-slate-900 text-slate-300 flex flex-col h-full border-r border-slate-800 flex-shrink-0 shadow-2xl transition-all duration-300 ease-in-out relative`}
    >
      {/* Collapse Toggle (Desktop) */}
      <button 
        onClick={toggleCollapse}
        className="absolute -right-3 top-6 w-6 h-6 bg-slate-800 border border-slate-700 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 transition-colors z-20 hidden md:flex"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Header */}
      <div className={`p-4 border-b border-slate-800 flex items-center ${isCollapsed ? 'justify-center' : 'gap-2'} transition-all`}>
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shrink-0 shadow-lg shadow-blue-900/40">
          沪
        </div>
        {!isCollapsed && (
          <div className="animate-in fade-in duration-200 overflow-hidden whitespace-nowrap">
            <div className="font-semibold text-white tracking-wide leading-tight">申论智评</div>
            <div className="text-[10px] text-blue-400 uppercase tracking-widest">Shanghai Pro</div>
          </div>
        )}
      </div>

      {/* New Button */}
      <div className="p-3">
        <button 
          onClick={() => {
            onChangeView('EDITOR');
            onNew();
          }}
          className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'justify-center gap-2'} bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-lg transition-colors font-medium shadow-lg shadow-blue-900/20`}
          title="新答卷"
        >
          <Plus size={20} />
          {!isCollapsed && <span>新答卷</span>}
        </button>
      </div>

      {/* History List */}
      <div className="flex-1 overflow-y-auto py-2 px-2 space-y-1 scrollbar-thin scrollbar-thumb-slate-700">
        {!isCollapsed && (
          <div className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider animate-in fade-in">
            最近练习
          </div>
        )}
        {history.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              onChangeView('EDITOR');
              onSelect(item.id);
            }}
            className={`w-full text-left flex items-center gap-3 p-2.5 rounded-lg transition-all group ${
              selectedId === item.id && activeView === 'EDITOR'
                ? 'bg-slate-800 text-white border-l-2 border-blue-500 shadow-md' 
                : 'hover:bg-slate-800/50 hover:text-slate-200'
            } ${isCollapsed ? 'justify-center' : ''}`}
            title={isCollapsed ? item.title : ''}
          >
            <FileText size={18} className={`flex-shrink-0 ${selectedId === item.id ? 'text-blue-400' : 'opacity-70 group-hover:text-blue-400'}`} />
            
            {!isCollapsed && (
              <div className="overflow-hidden w-full min-w-0 animate-in fade-in">
                <div className="truncate text-sm font-medium">{item.title}</div>
                <div className="text-xs text-slate-500 mt-0.5 flex justify-between items-center">
                  <span>{item.date.substring(5)}</span>
                  {item.score && (
                    <span className={`px-1.5 py-0.5 rounded text-[10px] ${item.score >= 80 ? 'bg-green-900/30 text-green-400' : 'bg-slate-700 text-slate-400'}`}>
                      {item.score}
                    </span>
                  )}
                </div>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Footer Actions */}
      <div className="p-2 border-t border-slate-800 space-y-1">
        <button 
          onClick={() => onChangeView('PROFILE')}
          className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} text-sm transition-colors w-full p-2.5 rounded-lg ${
            activeView === 'PROFILE' 
            ? 'bg-slate-800 text-white font-medium' 
            : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
          title="我的账户"
        >
          <UserIcon size={20} />
          {!isCollapsed && <span>我的账户</span>}
        </button>
        <button 
          onClick={() => onChangeView('SETTINGS')}
          className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} text-sm transition-colors w-full p-2.5 rounded-lg ${
            activeView === 'SETTINGS'
            ? 'bg-slate-800 text-white font-medium'
            : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
          title="系统设置"
        >
          <Settings size={20} />
          {!isCollapsed && <span>系统设置</span>}
        </button>
      </div>
    </div>
  );
};
