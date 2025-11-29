
import React, { useState, useRef, useMemo } from 'react';
import { EssayPolishResult } from '../types';
import { ArrowRight, Sparkles, Copy, Check, Split, FileText, Settings2 } from 'lucide-react';

interface PolishPanelProps {
  result: EssayPolishResult;
}

// --- Diff Algorithm Utilities ---

type DiffType = 'equal' | 'insert' | 'delete';
interface DiffPart {
  type: DiffType;
  value: string;
}

/**
 * A simplified Longest Common Subsequence (LCS) algorithm for character-level diffing.
 * Optimized for reasonable essay lengths (< 5000 chars).
 */
const calculateDiff = (oldText: string, newText: string): DiffPart[] => {
  // Safety check for performance on very large texts
  if (oldText.length * newText.length > 25000000) {
    return [
      { type: 'delete', value: oldText },
      { type: 'insert', value: newText }
    ];
  }

  const oldChars = Array.from(oldText);
  const newChars = Array.from(newText);
  const N = oldChars.length;
  const M = newChars.length;

  // 1. Compute LCS Length Matrix (using 1D array optimization is possible, but 2D is easier for backtracking)
  // We use Int32Array for better memory efficiency
  const dp = new Int32Array((N + 1) * (M + 1));
  const getDp = (i: number, j: number) => dp[i * (M + 1) + j];
  const setDp = (i: number, j: number, val: number) => { dp[i * (M + 1) + j] = val; };

  for (let i = 1; i <= N; i++) {
    for (let j = 1; j <= M; j++) {
      if (oldChars[i - 1] === newChars[j - 1]) {
        setDp(i, j, getDp(i - 1, j - 1) + 1);
      } else {
        setDp(i, j, Math.max(getDp(i - 1, j), getDp(i, j - 1)));
      }
    }
  }

  // 2. Backtrack to find the diff
  let i = N;
  let j = M;
  const parts: DiffPart[] = [];

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && oldChars[i - 1] === newChars[j - 1]) {
      parts.push({ type: 'equal', value: oldChars[i - 1] });
      i--;
      j--;
    } else if (j > 0 && (i === 0 || getDp(i, j - 1) >= getDp(i - 1, j))) {
      parts.push({ type: 'insert', value: newChars[j - 1] });
      j--;
    } else {
      parts.push({ type: 'delete', value: oldChars[i - 1] });
      i--;
    }
  }

  // 3. Reverse and Merge consecutive parts of same type
  parts.reverse();
  const merged: DiffPart[] = [];
  if (parts.length > 0) {
    let current = parts[0];
    for (let k = 1; k < parts.length; k++) {
      if (parts[k].type === current.type) {
        current.value += parts[k].value;
      } else {
        merged.push(current);
        current = parts[k];
      }
    }
    merged.push(current);
  }

  return merged;
};

// --- Sub-components ---

const DiffViewer: React.FC<{ original: string; polished: string; mode: 'split' | 'unified'; showDiffHighlights: boolean }> = ({ 
  original, 
  polished, 
  mode,
  showDiffHighlights
}) => {
  const scrollRef1 = useRef<HTMLDivElement>(null);
  const scrollRef2 = useRef<HTMLDivElement>(null);
  const [isSyncing, setIsSyncing] = useState(false);

  // Compute diffs only when inputs change
  const diffParts = useMemo(() => {
    if (!showDiffHighlights) return null;
    return calculateDiff(original, polished);
  }, [original, polished, showDiffHighlights]);

  // Sync scrolling logic
  const handleScroll = (source: 'left' | 'right') => (e: React.UIEvent<HTMLDivElement>) => {
    if (mode !== 'split') return;
    if (isSyncing) return;
    
    setIsSyncing(true);
    const target = source === 'left' ? scrollRef2.current : scrollRef1.current;
    const src = e.currentTarget;
    
    if (target) {
        const percentage = src.scrollTop / (src.scrollHeight - src.clientHeight);
        if (!isNaN(percentage)) {
             target.scrollTop = percentage * (target.scrollHeight - target.clientHeight);
        }
    }
    
    requestAnimationFrame(() => setIsSyncing(false));
  };

  // Helper to render diff parts text with highlights
  const renderDiffText = (parts: DiffPart[], view: 'original' | 'polished') => {
     return parts.map((part, idx) => {
       if (part.type === 'equal') {
         return <span key={idx} className="text-slate-600">{part.value}</span>;
       }
       if (view === 'original') {
          // In original view: Show deletions (Red), Hide insertions
          if (part.type === 'delete') {
            return (
              <span key={idx} className="bg-red-100 text-red-800 line-through decoration-red-400 decoration-2">
                {part.value}
              </span>
            );
          }
       } else {
          // In polished view: Show insertions (Green), Hide deletions
          if (part.type === 'insert') {
             return (
               <span key={idx} className="bg-emerald-100 text-emerald-800 font-medium box-decoration-clone">
                 {part.value}
               </span>
             );
          }
       }
       return null;
     });
  };

  if (mode === 'split') {
      return (
        <div className="flex gap-4 h-full">
            {/* Left Column: Original */}
            <div className="flex-1 flex flex-col min-w-0">
                <div className="flex justify-between items-center mb-2 pl-1">
                    <span className="text-xs font-bold text-slate-400 uppercase">原文 (Original)</span>
                    {showDiffHighlights && <span className="text-[10px] px-2 py-0.5 bg-red-50 text-red-600 rounded-full">红色删除</span>}
                </div>
                <div 
                    ref={scrollRef1}
                    onScroll={handleScroll('left')}
                    className="flex-1 bg-white border border-slate-200 rounded-xl p-5 shadow-sm overflow-y-auto custom-scrollbar"
                >
                    <div className="text-base text-slate-800 leading-8 whitespace-pre-wrap font-serif text-justify">
                        {showDiffHighlights && diffParts ? (
                           renderDiffText(diffParts, 'original')
                        ) : (
                           original
                        )}
                    </div>
                </div>
            </div>

            {/* Middle Divider */}
            <div className="hidden md:flex flex-col justify-center items-center text-slate-300 shrink-0 w-8">
                <div className="h-full w-[1px] bg-slate-100 my-2 relative">
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-1 rounded-full border border-slate-200 shadow-sm z-10 text-blue-400">
                        <ArrowRight size={16} />
                     </div>
                </div>
            </div>

            {/* Right Column: Polished */}
            <div className="flex-1 flex flex-col min-w-0">
                 <div className="flex justify-between items-center mb-2 pl-1">
                    <span className="text-xs font-bold text-indigo-600 uppercase">润色后 (Polished)</span>
                    {showDiffHighlights && <span className="text-[10px] px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full">绿色新增</span>}
                </div>
                <div 
                    ref={scrollRef2}
                    onScroll={handleScroll('right')}
                    className="flex-1 bg-indigo-50/30 border-2 border-indigo-100 rounded-xl p-5 shadow-md overflow-y-auto custom-scrollbar relative"
                >
                    <div className="text-base text-slate-800 leading-8 whitespace-pre-wrap font-serif text-justify">
                         {showDiffHighlights && diffParts ? (
                           renderDiffText(diffParts, 'polished')
                        ) : (
                           polished
                        )}
                    </div>
                </div>
            </div>
        </div>
      );
  }

  // Unified / Diff Mode
  return (
      <div className="h-full flex justify-center">
          <div className="w-full max-w-3xl flex flex-col min-w-0">
             <div className="text-xs font-bold text-indigo-600 uppercase mb-2 pl-1">
                 AI 智能润色结果
             </div>
             <div className="flex-1 bg-white border-2 border-indigo-100 rounded-xl p-6 md:p-8 shadow-lg overflow-y-auto relative">
                <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
                     <Sparkles className="text-indigo-600" size={80} />
                </div>
                <div className="text-lg text-slate-800 leading-9 whitespace-pre-wrap font-serif text-justify">
                    {polished.split('\n').map((paragraph, idx) => (
                        <p key={idx} className="mb-6 last:mb-0 hover:bg-indigo-50/50 transition-colors rounded px-2 -mx-2">
                            {paragraph}
                        </p>
                    ))}
                </div>
             </div>
          </div>
      </div>
  );
};

export const PolishPanel: React.FC<PolishPanelProps> = ({ result }) => {
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<'split' | 'unified'>('split');
  const [showDiffHighlights, setShowDiffHighlights] = useState(true);

  const handleCopy = () => {
    navigator.clipboard.writeText(result.polishedEssay);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-full flex flex-col overflow-hidden animate-in fade-in duration-500">
      
      {/* 1. Top Section: Analysis & Chips */}
      <div className="p-4 md:p-6 bg-white border-b border-slate-100 shrink-0 z-10 shadow-[0_4px_20px_-12px_rgba(0,0,0,0.1)]">
        <div className="flex flex-col gap-4">
          <div className="flex-1">
             <div className="flex items-center gap-2 text-indigo-700 mb-2 font-semibold animate-in slide-in-from-left-2">
              <Sparkles size={18} className="text-indigo-500" />
              <span>总体润色思路</span>
            </div>
            
            {/* Strategy Display */}
            <div className="bg-indigo-50/60 p-4 rounded-lg border border-indigo-100/80 relative overflow-hidden group">
               <div className="absolute -right-4 -top-4 bg-indigo-100 w-16 h-16 rounded-full opacity-20 group-hover:scale-150 transition-transform duration-700"></div>
               <p className="text-sm text-slate-700 font-medium mb-3 leading-relaxed">
                 {result.polishStrategy.summary}
               </p>
               <ul className="space-y-2">
                 {result.polishStrategy.keyPoints.map((point, idx) => (
                   <li key={idx} className="flex gap-2 text-xs text-slate-600">
                     <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-1.5 shrink-0"></span>
                     <span>{point}</span>
                   </li>
                 ))}
               </ul>
            </div>
          </div>
        </div>

        {/* Dynamic Aspect Pills */}
        <div className="flex flex-wrap gap-2 mt-4">
          {Object.entries(result.polishAspects).map(([key, items], idx) => (
            <div 
                key={key} 
                className="group relative animate-in zoom-in-50 duration-300"
                style={{ animationDelay: `${idx * 100}ms` }}
            >
               <div className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-indigo-100 text-indigo-700 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all cursor-help select-none">
                 <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full mr-2"></span>
                 {key}
               </div>
               
               {/* Enhanced Tooltip */}
               <div className="absolute left-0 bottom-full mb-2 w-72 bg-slate-800/95 backdrop-blur-sm text-white text-xs p-4 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30 transform translate-y-2 group-hover:translate-y-0 pointer-events-none">
                 <div className="font-bold mb-2 border-b border-white/10 pb-1 text-indigo-200">{key}</div>
                 <ul className="space-y-2">
                   {items.map((item, i) => (
                       <li key={i} className="flex gap-2">
                           <span className="text-indigo-400 shrink-0">•</span>
                           <span className="opacity-90">{item}</span>
                       </li>
                   ))}
                 </ul>
                 <div className="absolute bottom-[-6px] left-6 w-3 h-3 bg-slate-800 rotate-45"></div>
               </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Toolbar */}
      <div className="px-4 py-2 border-b border-slate-100 bg-slate-50/80 backdrop-blur-sm flex flex-col sm:flex-row justify-between items-center shrink-0 z-10 gap-2">
         <div className="flex gap-1 bg-slate-200/60 p-1 rounded-lg">
           <button 
             onClick={() => setViewMode('split')}
             className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${viewMode === 'split' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'}`}
             title="左右分栏对照"
           >
             <Split size={14} />
             <span className="hidden sm:inline">左右对照</span>
           </button>
           <button 
             onClick={() => setViewMode('unified')}
             className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${viewMode === 'unified' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'}`}
             title="阅读润色后版本"
           >
             <FileText size={14} />
             <span className="hidden sm:inline">纯净阅读</span>
           </button>
         </div>
         
         <div className="flex items-center gap-3">
             {viewMode === 'split' && (
                <button 
                  onClick={() => setShowDiffHighlights(!showDiffHighlights)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors border ${showDiffHighlights ? 'bg-indigo-50 text-indigo-600 border-indigo-200' : 'bg-white text-slate-500 border-slate-200'}`}
                  title="显示/隐藏修改痕迹"
                >
                   <Settings2 size={14} />
                   <span>{showDiffHighlights ? '隐藏痕迹' : '显示痕迹'}</span>
                </button>
             )}

             <button 
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-indigo-600 hover:bg-white rounded-md transition-colors border border-transparent hover:border-indigo-100 hover:shadow-sm"
              >
                {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                <span>{copied ? '已复制' : '复制全文'}</span>
              </button>
         </div>
      </div>

      {/* 3. Main Content (Diff/Split View) */}
      <div className="flex-1 overflow-hidden p-4 md:p-6 bg-slate-100/50">
         <DiffViewer 
            original={result.originalEssay || ''} 
            polished={result.polishedEssay} 
            mode={viewMode}
            showDiffHighlights={showDiffHighlights}
         />
      </div>
    </div>
  );
};
