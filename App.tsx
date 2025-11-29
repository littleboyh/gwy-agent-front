
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { EssayEditor } from './components/EssayEditor';
import { ReviewPanel } from './components/ReviewPanel';
import { PolishPanel } from './components/PolishPanel';
import { LoginPage } from './components/LoginPage';
import { ProfilePage } from './components/ProfilePage';
import { SettingsPage } from './components/SettingsPage';
import { LoadingOverlay } from './components/LoadingOverlay';
import { analyzeEssay, polishEssay } from './services/geminiService';
import { authService } from './services/authService';
import { AppState, EssayData, EssayReviewResult, EssayPolishResult, User, ViewState, QuestionType } from './types';
import { BarChart3, Wand2, Layout, Crown, Menu, Maximize2, Minimize2, PanelRightClose, PanelRightOpen, Loader2 } from 'lucide-react';

const MOCK_HISTORY: EssayData[] = [
  { id: '1', title: '数字政府建设', question: '请结合给定资料，谈谈对数字政府建设的理解。', content: '近年来，数字技术飞速发展...', date: '2023-10-24', score: 85, questionType: QuestionType.ESSAY },
  { id: '2', title: '基层治理效能', question: '如何提升基层治理效能？', content: '基层治理是国家治理的基石...', date: '2023-10-22', score: 78, questionType: QuestionType.SOLUTION },
];

export default function App() {
  // Auth State
  const [user, setUser] = useState<User | null>(null);
  const [isAuthChecking, setIsAuthChecking] = useState(true);

  // App Data State
  const [history, setHistory] = useState<EssayData[]>(MOCK_HISTORY);
  const [selectedId, setSelectedId] = useState<string>('1');
  const [question, setQuestion] = useState('请结合材料，论述数字化转型在基层治理中的作用与挑战。');
  const [questionType, setQuestionType] = useState<QuestionType>(QuestionType.ESSAY);
  const [content, setContent] = useState('近年来，随着数字技术的迅速发展，上海在各领域都积极推进数字化探索，特别是在基层治理方面投入了大量精力和资源。数字化不仅提高了政府的办事效率，也让市民的生活更加便捷。然而，在实践中我们也发现，数字化并不是万能钥匙，基层治理要真正做好，还需要多方努力、系统推进。\n\n首先，数字化手段确实在某些方面提高了基层治理的效率。例如，很多社区已经启用了线上预约、线上报修、小区治理数据平台等工具，居民足不出户就能完成诉求提报。这些举措大大节省了居民的时间，也减轻了社区工作人员的负担。\n\n但是，仅靠数字化无法解决所有问题。比如，一部分老年居民不熟悉智能手机操作，他们在通过数字服务时常常遇到困难。社区志愿者虽然提供了一些帮助，但仍然无法从根本上解决“数字鸿沟”问题。');
  
  // View Layout State
  const [activeView, setActiveView] = useState<ViewState>('EDITOR');
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [reviewResult, setReviewResult] = useState<EssayReviewResult | null>(null);
  const [polishResult, setPolishResult] = useState<EssayPolishResult | null>(null);
  const [activeTab, setActiveTab] = useState<'review' | 'polish'>('review');
  
  // Collapse States
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Mobile sidebar
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false); // Desktop sidebar
  const [isEditorCollapsed, setIsEditorCollapsed] = useState(false); // Right panel fullscreen mode

  // Initialize Auth
  useEffect(() => {
    const initAuth = async () => {
      if (authService.isAuthenticated()) {
        try {
          const userData = await authService.getProfile();
          setUser(userData);
        } catch (error) {
          console.error("Auth check failed:", error);
          authService.logout();
        }
      }
      setIsAuthChecking(false);
    };
    initAuth();
  }, []);

  // Auth Handlers
  const handleLogin = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    setActiveView('EDITOR');
  };

  // Editor Handlers
  const handleNew = () => {
    const newId = Date.now().toString();
    const newEntry: EssayData = { id: newId, title: '未命名答卷', question: '', content: '', date: new Date().toLocaleDateString(), questionType: QuestionType.ESSAY };
    setHistory([newEntry, ...history]);
    setSelectedId(newId);
    setQuestion('');
    setContent('');
    setQuestionType(QuestionType.ESSAY);
    setAppState(AppState.IDLE);
    setReviewResult(null);
    setPolishResult(null);
    setActiveView('EDITOR');
    setIsEditorCollapsed(false); // Reset layout
    if (window.innerWidth < 768) setIsSidebarOpen(false);
  };

  const handleSelect = (id: string) => {
    setSelectedId(id);
    const item = history.find(h => h.id === id);
    if (item) {
      setQuestion(item.question);
      setContent(item.content);
      setQuestionType(item.questionType || QuestionType.ESSAY);
      setAppState(AppState.IDLE);
      setReviewResult(null);
      // Don't necessarily reset polish result, maybe they want to see it
    }
    if (window.innerWidth < 768) setIsSidebarOpen(false);
  };

  // Logic for Smart Review
  const handleAnalyze = async () => {
    setAppState(AppState.ANALYZING);
    setActiveTab('review');
    
    // Auto focus mode for immersive experience
    if (window.innerWidth >= 1024) {
      setIsEditorCollapsed(true);
    }
    
    if (window.innerWidth < 1024) {
      document.getElementById('result-panel')?.scrollIntoView({ behavior: 'smooth' });
    }
    
    try {
      const result = await analyzeEssay(question, content, questionType);
      setReviewResult(result);
      setAppState(AppState.REVIEW_READY);
      setHistory(prev => prev.map(h => h.id === selectedId ? { 
        ...h, 
        score: result.totalScore, 
        title: question.substring(0, 10) || '未命名', 
        questionType 
      } : h));
    } catch (e) {
      console.error(e);
      setAppState(AppState.ERROR);
    }
  };

  // Logic for Polish
  const handlePolish = async () => {
    setAppState(AppState.POLISHING);
    setActiveTab('polish');
    
    // Auto focus mode
    if (window.innerWidth >= 1024) {
      setIsEditorCollapsed(true);
    }

    if (window.innerWidth < 1024) {
      document.getElementById('result-panel')?.scrollIntoView({ behavior: 'smooth' });
    }

    try {
      const result = await polishEssay(question, content, questionType);
      setPolishResult(result);
      setAppState(AppState.POLISH_READY);
    } catch (e) {
      console.error(e);
      setAppState(AppState.ERROR);
    }
  };

  if (isAuthChecking) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center">
          <Loader2 size={40} className="text-blue-600 animate-spin mb-4" />
          <p className="text-slate-500 text-sm font-medium">正在加载...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen w-full bg-slate-100 overflow-hidden text-slate-800 font-sans relative">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar (Responsive) */}
      <div className={`fixed inset-y-0 left-0 z-40 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Sidebar 
          history={history} 
          onSelect={handleSelect} 
          onNew={handleNew} 
          selectedId={selectedId}
          activeView={activeView}
          onChangeView={(v) => { setActiveView(v); if(window.innerWidth < 768) setIsSidebarOpen(false); }}
          isCollapsed={isSidebarCollapsed}
          toggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-full transition-all duration-300">
        
        {/* Header */}
        <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-6 shadow-sm z-20 shrink-0">
          <div className="flex items-center gap-3">
             <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
               <Menu size={20} />
             </button>
             <Layout className="text-slate-400 hidden md:block" size={20} />
             <h1 className="font-semibold text-lg text-slate-800 truncate max-w-[200px] md:max-w-md">
               {activeView === 'PROFILE' && '个人中心'}
               {activeView === 'SETTINGS' && '系统设置'}
               {activeView === 'EDITOR' && (history.find(h => h.id === selectedId)?.title || '新答卷')}
             </h1>
          </div>
          <div className="flex items-center gap-3 md:gap-4">
             <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-blue-50 to-indigo-50 text-indigo-700 rounded-full text-xs font-medium border border-indigo-100">
               {user.isPro ? <Crown size={12} className="text-yellow-500 fill-yellow-500" /> : <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>}
               <span className="hidden lg:inline">{user.isPro ? 'Pro Member' : 'Free'}</span>
             </div>
             
             <button 
               onClick={() => setActiveView('PROFILE')}
               className="w-8 h-8 rounded-full overflow-hidden border border-slate-300 hover:ring-2 hover:ring-blue-400 transition-all"
             >
               <img src={user.avatar} alt="User" />
             </button>
          </div>
        </header>

        {/* View Router */}
        {activeView === 'PROFILE' ? (
          <ProfilePage 
            user={user} 
            onLogout={handleLogout} 
            onBack={() => setActiveView('EDITOR')} 
            onNavigateToSettings={() => setActiveView('SETTINGS')}
          />
        ) : activeView === 'SETTINGS' ? (
          <SettingsPage onBack={() => setActiveView('PROFILE')} />
        ) : (
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden md:p-3 gap-3 relative">
            
            {/* Left: Input Editor (Collapsible) */}
            <div 
              className={`
                transition-all duration-500 ease-in-out h-full overflow-hidden flex flex-col
                ${isEditorCollapsed ? 'lg:w-0 lg:opacity-0 lg:pointer-events-none absolute lg:relative hidden lg:flex' : 'lg:flex-1 w-full'}
              `}
            >
              <div className="flex-1 min-w-0 h-full">
                <EssayEditor 
                  question={question} 
                  setQuestion={setQuestion} 
                  questionType={questionType}
                  setQuestionType={setQuestionType}
                  content={content} 
                  setContent={setContent}
                  onAnalyze={handleAnalyze}
                  onPolish={handlePolish}
                  isProcessing={appState === AppState.ANALYZING || appState === AppState.POLISHING}
                />
              </div>
            </div>

            {/* Right: Results / Output (Expandable) */}
            <div 
              id="result-panel" 
              className={`
                flex-col bg-white rounded-none md:rounded-xl shadow-md border-t md:border border-slate-200 overflow-hidden relative shrink-0 transition-all duration-500 ease-in-out
                ${isEditorCollapsed ? 'lg:w-full flex-1' : 'lg:flex-1 h-[500px] lg:h-auto flex'}
              `}
            >
              {/* Result Header & Tabs */}
              <div className="flex items-center justify-between border-b border-slate-100 bg-white z-10 shrink-0">
                <div className="flex flex-1">
                  <button 
                    onClick={() => setActiveTab('review')}
                    className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-all relative ${
                      activeTab === 'review' ? 'text-blue-600 bg-blue-50/50' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <BarChart3 size={18} />
                    <span className="hidden sm:inline">智能评审</span>
                    {activeTab === 'review' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600"></div>}
                  </button>
                  <button 
                    onClick={() => setActiveTab('polish')}
                    className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-all relative ${
                      activeTab === 'polish' ? 'text-indigo-600 bg-indigo-50/50' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Wand2 size={18} />
                    <span className="hidden sm:inline">润色建议</span>
                    {activeTab === 'polish' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600"></div>}
                  </button>
                </div>
                
                {/* Expand/Collapse Toggle (Desktop Only) */}
                <div className="hidden lg:flex items-center px-2 border-l border-slate-100 bg-slate-50 h-full">
                  <button 
                    onClick={() => setIsEditorCollapsed(!isEditorCollapsed)}
                    className="p-2 text-slate-500 hover:text-blue-600 hover:bg-white rounded-lg transition-all"
                    title={isEditorCollapsed ? "恢复分栏" : "专注模式"}
                  >
                    {isEditorCollapsed ? <PanelRightClose size={20} /> : <PanelRightOpen size={20} />}
                  </button>
                </div>
              </div>

              {/* Result Viewport */}
              <div className="flex-1 relative bg-slate-50/30 overflow-hidden">
                
                {/* IDLE State */}
                {appState === AppState.IDLE && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 p-8 text-center animate-in fade-in zoom-in-95 duration-500">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-white shadow-sm border border-slate-100 rounded-full flex items-center justify-center mb-6 relative group">
                      <div className="absolute inset-0 bg-blue-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity animate-pulse"></div>
                      <BarChart3 size={28} className="text-slate-300 group-hover:text-blue-400 transition-colors z-10" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-600 mb-2">准备就绪</h3>
                    <p className="max-w-xs text-sm text-slate-500">
                      填写左侧答卷后，点击下方功能按钮开始分析。
                    </p>
                    {/* Quick Tips */}
                    <div className="mt-8 grid grid-cols-2 gap-3 text-xs text-slate-400 max-w-sm">
                      <div className="bg-white p-2 rounded border border-slate-100 flex items-center gap-2">
                         <Layout size={14} /> 
                         <span>支持左右分屏</span>
                      </div>
                      <div className="bg-white p-2 rounded border border-slate-100 flex items-center gap-2">
                         <Maximize2 size={14} /> 
                         <span>沉浸式阅读</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Loading State Overlay */}
                {(appState === AppState.ANALYZING || appState === AppState.POLISHING) && (
                   <LoadingOverlay type={appState === AppState.ANALYZING ? 'REVIEW' : 'POLISH'} />
                )}

                {/* Error State */}
                {appState === AppState.ERROR && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-red-500 p-4 text-center animate-in fade-in">
                    <p className="font-semibold mb-2">处理请求时发生错误</p>
                    <button 
                      onClick={() => setAppState(AppState.IDLE)} 
                      className="mt-4 px-4 py-2 bg-white border border-red-100 text-red-600 rounded-lg text-sm hover:bg-red-50 shadow-sm"
                    >
                      重试
                    </button>
                  </div>
                )}

                {/* Result Content */}
                <div className="h-full w-full overflow-hidden">
                  {activeTab === 'review' && reviewResult && (
                    <ReviewPanel result={reviewResult} />
                  )}
                  {activeTab === 'polish' && polishResult && (
                     <PolishPanel result={polishResult} />
                  )}
                  
                  {/* Empty States */}
                   {activeTab === 'review' && !reviewResult && appState !== AppState.ANALYZING && appState !== AppState.IDLE && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400">
                       <BarChart3 size={48} className="opacity-20 mb-4" />
                       <p>暂无评审结果</p>
                    </div>
                  )}
                  {activeTab === 'polish' && !polishResult && appState !== AppState.POLISHING && appState !== AppState.IDLE && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400">
                       <Wand2 size={48} className="opacity-20 mb-4" />
                       <p>暂无润色结果</p>
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
