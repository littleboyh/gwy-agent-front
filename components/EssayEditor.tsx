
import React, { useState, useEffect } from 'react';
import { Clock, Type, Eraser, PlayCircle, Sparkles, ChevronDown } from 'lucide-react';
import { QuestionType } from '../types';

interface EssayEditorProps {
  question: string;
  setQuestion: (q: string) => void;
  questionType: QuestionType;
  setQuestionType: (t: QuestionType) => void;
  content: string;
  setContent: (c: string) => void;
  onAnalyze: () => void;
  onPolish: () => void;
  isProcessing: boolean;
}

export const EssayEditor: React.FC<EssayEditorProps> = ({
  question,
  setQuestion,
  questionType,
  setQuestionType,
  content,
  setContent,
  onAnalyze,
  onPolish,
  isProcessing
}) => {
  const [wordCount, setWordCount] = useState(0);
  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  useEffect(() => {
    setWordCount(content.length);
  }, [content]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col h-full bg-white md:rounded-xl shadow-sm border-x md:border border-slate-200 overflow-hidden relative">
      {/* Header / Tools */}
      <div className="flex flex-col md:flex-row md:items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50/50 gap-3">
        <div className="flex items-center gap-2 text-slate-700 font-semibold w-full md:w-auto">
          <div className="p-1.5 bg-blue-100 text-blue-600 rounded-md">
            <Type size={18} />
          </div>
          <select 
            value={questionType}
            onChange={(e) => setQuestionType(e.target.value as QuestionType)}
            className="bg-transparent border-none outline-none font-semibold text-slate-800 cursor-pointer hover:text-blue-600 transition-colors"
          >
            {Object.values(QuestionType).map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <ChevronDown size={14} className="text-slate-400 -ml-1" />
        </div>
        
        <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-4 text-sm">
          <div 
            className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-full text-slate-600 cursor-pointer hover:border-blue-400 transition-colors"
            onClick={() => setIsTimerRunning(!isTimerRunning)}
          >
            <Clock size={14} className={isTimerRunning ? "text-blue-500 animate-pulse" : ""} />
            <span className="font-mono">{formatTime(timer)}</span>
          </div>
          <div className="px-3 py-1.5 bg-white border border-slate-200 rounded-full text-slate-600 font-mono text-xs md:text-sm">
            字数: <span className={wordCount > 1200 ? "text-red-500" : "text-slate-900"}>{wordCount}</span>
          </div>
        </div>
      </div>

      {/* Inputs */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6 bg-slate-50/30">
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider pl-1">题目 / 作答要求</label>
          <textarea 
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="w-full p-4 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-slate-700 text-sm resize-none transition-all shadow-sm"
            rows={3}
            placeholder={`请输入${questionType}的具体题目及要求 (例如：请根据给定资料1，归纳...)`}
          />
        </div>

        <div className="space-y-2 flex-1 flex flex-col min-h-[400px]">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider pl-1">
            正文内容 <span className="font-normal text-slate-300 ml-2">建议分段书写，保持卷面整洁</span>
          </label>
          {/* Simulated Paper Background */}
          <textarea 
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full flex-1 p-5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-slate-800 text-base leading-8 resize-none shadow-inner font-serif"
            style={{
               backgroundImage: 'linear-gradient(transparent 31px, #f1f5f9 32px)',
               backgroundSize: '100% 32px',
               lineHeight: '32px',
               paddingTop: '0px'
            }}
            placeholder="在此处作答。上海市考建议：观点明确、逻辑清晰、语言规范..."
            spellCheck={false}
          />
        </div>
      </div>

      {/* Action Bar */}
      <div className="p-3 md:p-4 border-t border-slate-100 bg-white flex items-center justify-between gap-2 md:gap-4 sticky bottom-0 z-10">
        <button 
          onClick={() => setContent('')}
          className="text-slate-400 hover:text-red-500 flex items-center gap-2 px-2 py-2 text-sm transition-colors"
          title="清空内容"
        >
          <Eraser size={18} />
          <span className="hidden md:inline">清空</span>
        </button>

        <div className="flex items-center gap-2 md:gap-3 flex-1 justify-end">
           <button 
            disabled={isProcessing || !content}
            onClick={onPolish}
            className="flex items-center gap-2 px-3 md:px-5 py-2.5 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium border border-indigo-100 text-sm md:text-base whitespace-nowrap"
          >
            <Sparkles size={18} />
            <span>一键润色</span>
          </button>

          <button 
            disabled={isProcessing || !content}
            onClick={onAnalyze}
            className="flex items-center gap-2 px-4 md:px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium text-sm md:text-base whitespace-nowrap"
          >
            <PlayCircle size={18} />
            <span>智能评审</span>
          </button>
        </div>
      </div>
    </div>
  );
};
