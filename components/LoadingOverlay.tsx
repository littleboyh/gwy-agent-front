
import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingOverlayProps {
  type: 'REVIEW' | 'POLISH';
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ type }) => {
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState('');

  const reviewMessages = [
    "正在解析文章结构...",
    "正在分析观点与政治站位...",
    "正在评估逻辑严密性...",
    "正在审核语言规范性...",
    "正在生成综合评分报告..."
  ];

  const polishMessages = [
    "正在通读全文...",
    "正在识别口语化表达...",
    "正在提升理论深度与政治高度...",
    "正在优化段落逻辑与过渡...",
    "正在生成润色对比建议..."
  ];

  useEffect(() => {
    const messages = type === 'REVIEW' ? reviewMessages : polishMessages;
    let currentMessageIndex = 0;
    setMessage(messages[0]);

    // Progress bar simulation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) return prev;
        const increment = Math.random() * 5 + 1; // Random increment
        return Math.min(prev + increment, 95);
      });
    }, 200);

    // Message rotation
    const messageInterval = setInterval(() => {
      currentMessageIndex = (currentMessageIndex + 1) % messages.length;
      setMessage(messages[currentMessageIndex]);
    }, 2000);

    return () => {
      clearInterval(interval);
      clearInterval(messageInterval);
    };
  }, [type]);

  return (
    <div className="absolute inset-0 z-50 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center p-8 animate-in fade-in duration-300">
      <div className="w-full max-w-sm flex flex-col items-center">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-blue-500 blur-xl opacity-20 rounded-full animate-pulse"></div>
          <Loader2 size={48} className="text-blue-600 animate-spin relative z-10" />
        </div>
        
        <h3 className="text-xl font-bold text-slate-800 mb-2">
          {type === 'REVIEW' ? '智能评审中' : '深度润色中'}
        </h3>
        
        <p className="text-slate-500 text-sm mb-8 h-6 text-center animate-fade-in-up transition-all">
          {message}
        </p>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-600 transition-all duration-300 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="flex justify-between w-full text-xs text-slate-400 mt-2 font-mono">
          <span>{Math.floor(progress)}%</span>
          <span>预计剩余 {Math.max(1, Math.floor((100-progress)/15))} 秒</span>
        </div>
      </div>
    </div>
  );
};
