
import React, { useState } from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';
import { EssayReviewResult } from '../types';
import { 
  Trophy, 
  Target, 
  Zap, 
  Lightbulb, 
  MessageSquare, 
  Layout, 
  ChevronDown, 
  ChevronUp, 
  ThumbsUp, 
  AlertTriangle,
  Quote,
  CheckCircle2,
  TrendingUp
} from 'lucide-react';

interface ReviewPanelProps {
  result: EssayReviewResult;
}

// Map dimension keys to Chinese labels and styling
const DIMENSION_CONFIG: Record<string, { label: string; icon: any; color: string; bg: string }> = {
  IDEA: { label: '观点主旨', icon: Lightbulb, color: '#eab308', bg: 'bg-yellow-50' },     // Yellow
  LOGIC: { label: '逻辑思维', icon: Zap, color: '#3b82f6', bg: 'bg-blue-50' },          // Blue
  LANGUAGE: { label: '语言表达', icon: MessageSquare, color: '#ec4899', bg: 'bg-pink-50' }, // Pink
  STRUCTURE: { label: '结构层次', icon: Layout, color: '#8b5cf6', bg: 'bg-purple-50' }    // Purple
};

// Reusable Collapsible Section Component
const CollapsibleSection: React.FC<{
  title: string;
  count: number;
  icon: any;
  theme: 'green' | 'orange';
  defaultOpen?: boolean;
  children: React.ReactNode;
}> = ({ title, count, icon: Icon, theme, defaultOpen = true, children }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const themeStyles = {
    green: {
      border: 'border-emerald-200',
      bgHeader: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      textColor: 'text-emerald-900',
      badge: 'bg-emerald-200 text-emerald-800'
    },
    orange: {
      border: 'border-orange-200',
      bgHeader: 'bg-orange-50',
      iconColor: 'text-orange-600',
      textColor: 'text-orange-900',
      badge: 'bg-orange-200 text-orange-800'
    }
  }[theme];

  return (
    <div className={`rounded-xl border ${themeStyles.border} overflow-hidden bg-white shadow-sm transition-all duration-300 mb-4`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between p-4 ${themeStyles.bgHeader} hover:opacity-90 transition-opacity`}
      >
        <div className="flex items-center gap-3">
           <div className={`p-2 rounded-lg bg-white ${themeStyles.iconColor} shadow-sm`}>
             <Icon size={20} />
           </div>
           <div className={`font-bold text-base ${themeStyles.textColor} flex items-center gap-2`}>
             {title}
             <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${themeStyles.badge}`}>
               {count}
             </span>
           </div>
        </div>
        <div className={`p-1 rounded-full hover:bg-black/5 ${themeStyles.textColor}`}>
          {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </button>
      
      <div 
        className={`transition-all duration-300 ease-in-out origin-top ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}
      >
         <div className="p-5">
           {children}
         </div>
      </div>
    </div>
  );
};

// New "Tile Style" Score Display (replacing the Ring)
const ScoreCardTile: React.FC<{ score: number }> = ({ score }) => {
  // Config based on score ranges
  let theme = {
    bg: "bg-gradient-to-br from-slate-600 to-slate-800",
    shadow: "shadow-slate-500/20",
    label: "基础",
    textColor: "text-slate-100"
  };

  if (score >= 85) {
    theme = {
      bg: "bg-gradient-to-br from-amber-400 to-orange-600",
      shadow: "shadow-orange-500/40",
      label: "卓越",
      textColor: "text-white"
    };
  } else if (score >= 75) {
     theme = {
      bg: "bg-gradient-to-br from-blue-500 to-indigo-600",
      shadow: "shadow-blue-500/40",
      label: "优秀",
      textColor: "text-white"
    };
  } else if (score >= 60) {
     theme = {
      bg: "bg-gradient-to-br from-emerald-500 to-teal-600",
      shadow: "shadow-emerald-500/40",
      label: "良好",
      textColor: "text-white"
    };
  }

  return (
    <div className={`
      w-36 h-36 shrink-0 rounded-2xl ${theme.bg} ${theme.shadow} shadow-xl 
      flex flex-col items-center justify-center relative overflow-hidden select-none
      ring-1 ring-white/10 group
    `}>
       {/* Glassy decorative blobs */}
       <div className="absolute top-0 right-0 w-24 h-24 bg-white opacity-10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
       <div className="absolute bottom-0 left-0 w-20 h-20 bg-black opacity-10 rounded-full blur-2xl -ml-6 -mb-6 pointer-events-none"></div>
       
       <div className="relative z-10 flex flex-col items-center">
         <span className={`text-[10px] font-bold uppercase tracking-widest mb-1 opacity-90 ${theme.textColor}`}>综合得分</span>
         <span className={`text-6xl font-black tracking-tighter leading-none font-sans drop-shadow-sm ${theme.textColor}`}>{score}</span>
         
         <div className={`mt-3 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full border border-white/10 ${theme.textColor}`}>
           <span className="text-xs font-bold tracking-wider">{theme.label}</span>
         </div>
       </div>
    </div>
  );
};

export const ReviewPanel: React.FC<ReviewPanelProps> = ({ result }) => {
  // Transform dimension data for Radar Chart (English keys -> Chinese labels)
  const radarData = Object.entries(result.dimensionScores).map(([key, value]) => ({
    subject: DIMENSION_CONFIG[key]?.label || key,
    A: value.score,
    fullMark: 100,
  }));

  const advantagesList = Object.entries(result.advantages);
  const disadvantagesList = Object.entries(result.disadvantages);

  return (
    <div className="h-full overflow-y-auto bg-slate-50/50 p-4 md:p-6 space-y-6 custom-scrollbar font-sans">
      
      {/* 1. Score Card (Redesigned with Tile) */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 relative overflow-hidden group">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 p-32 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full blur-3xl opacity-50 -mr-16 -mt-16 pointer-events-none"></div>
        
        {/* Subtle Background Trophy Watermark - Kept as requested (Faint only) */}
        <Trophy 
          className="absolute right-[-10px] bottom-[-20px] w-48 h-48 text-slate-100 opacity-60 transform -rotate-12 group-hover:rotate-0 group-hover:scale-105 transition-all duration-700 pointer-events-none" 
        />

        <div className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-start">
          {/* Left: Score Tile */}
          <ScoreCardTile score={result.totalScore} />

          {/* Right: Summary */}
          <div className="flex-1 py-1">
            <h3 className="flex items-center gap-2 text-lg font-bold text-slate-800 mb-3">
              <div className="p-1.5 bg-blue-100 rounded-lg">
                <Quote className="text-blue-600 fill-blue-600/20" size={18} />
              </div>
              <span>总体评价</span>
            </h3>
            <p className="text-slate-600 leading-7 text-sm md:text-base text-justify">
              {result.overallComment}
            </p>
            
            {/* Quick Status Bar */}
            <div className="flex flex-wrap gap-4 mt-5 pt-4 border-t border-slate-50/80">
               <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <div className={`w-2 h-2 rounded-full ${result.totalScore >= 80 ? 'bg-amber-400' : 'bg-slate-300'}`}></div>
                  <span>竞争力: {result.totalScore >= 80 ? '强' : '中等'}</span>
               </div>
               <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <div className={`w-2 h-2 rounded-full ${result.level === 'A' || result.level === 'B' ? 'bg-blue-400' : 'bg-slate-300'}`}></div>
                  <span>评级: {result.level || 'B'}</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Dimensions Analysis Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Radar Chart */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 flex flex-col items-center justify-center min-h-[300px]">
          <h4 className="w-full text-left font-bold text-slate-700 mb-2 pl-2 border-l-4 border-blue-500 text-sm">能力维度模型</h4>
          <div className="w-full h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <PolarAngleAxis 
                  dataKey="subject" 
                  tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} 
                />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="我的得分"
                  dataKey="A"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fill="#3b82f6"
                  fillOpacity={0.2}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  itemStyle={{ color: '#3b82f6', fontWeight: 'bold' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Dimension Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Object.entries(result.dimensionScores).map(([key, value]) => {
             const config = DIMENSION_CONFIG[key] || { label: key, icon: Target, color: '#94a3b8', bg: 'bg-slate-50' };
             const Icon = config.icon;
             return (
               <div key={key} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col gap-3 hover:shadow-md transition-shadow group">
                 <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <div className={`p-2 rounded-lg ${config.bg} group-hover:scale-110 transition-transform`} style={{ color: config.color }}>
                        <Icon size={18} />
                      </div>
                      <span className="font-bold text-slate-700 text-sm">{config.label}</span>
                    </div>
                    <span className="text-xl font-bold" style={{ color: config.color }}>{value.score}</span>
                 </div>
                 <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-50 pt-2">
                   {value.comment}
                 </p>
               </div>
             );
          })}
        </div>
      </div>

      {/* 3. Collapsible Details: Advantages & Disadvantages */}
      <div>
        {/* Advantages */}
        <CollapsibleSection 
          title="亮点与优势" 
          count={advantagesList.length} 
          icon={ThumbsUp} 
          theme="green"
        >
          <div className="grid grid-cols-1 gap-4">
             {advantagesList.map(([key, desc], idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    <CheckCircle2 className="text-emerald-500" size={18} />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-800 mb-1">{key}</h5>
                    <p className="text-sm text-slate-600 leading-relaxed text-justify">{desc}</p>
                  </div>
                </div>
             ))}
          </div>
        </CollapsibleSection>

        {/* Disadvantages */}
        <CollapsibleSection 
          title="不足与建议" 
          count={disadvantagesList.length} 
          icon={AlertTriangle} 
          theme="orange"
        >
           <div className="grid grid-cols-1 gap-4">
             {disadvantagesList.map(([key, desc], idx) => (
                <div key={idx} className="flex gap-4 group">
                   <div className="shrink-0 mt-1 p-1 bg-orange-100 rounded text-orange-600 group-hover:bg-orange-200 transition-colors">
                      <Target size={14} />
                   </div>
                   <div>
                      <h5 className="text-sm font-bold text-slate-800 mb-1">{key}</h5>
                      <p className="text-sm text-slate-600 leading-relaxed text-justify">{desc}</p>
                   </div>
                </div>
             ))}
           </div>
        </CollapsibleSection>
      </div>
      
      {/* 4. Actionable Suggestions (Simple List) */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
         <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-4 pb-3 border-b border-slate-100">
           <Zap className="text-indigo-500" size={20} />
           <span>提分锦囊</span>
         </h4>
         <ul className="space-y-3">
           {result.improvementSuggestions.map((suggestion, idx) => (
             <li key={idx} className="flex gap-3 text-sm text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-100">
               <span className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-600 text-white text-xs font-bold shrink-0">
                 {idx + 1}
               </span>
               <span className="leading-relaxed">{suggestion}</span>
             </li>
           ))}
         </ul>
      </div>

    </div>
  );
};
