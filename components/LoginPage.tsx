
import React, { useState } from 'react';
import { ShieldCheck, ArrowRight, User, Lock, Mail, Ticket, AlertCircle, VenetianMask } from 'lucide-react';
import { authService, GUEST_USER } from '../services/authService';
import { User as UserType } from '../types';

interface LoginPageProps {
  onLogin: (user: UserType) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [nickName, setNickName] = useState('');
  const [inviteCode, setInviteCode] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isRegister) {
        if (password !== confirmPassword) {
          throw new Error("两次输入的密码不一致");
        }
        if (!inviteCode) {
          throw new Error("请输入邀请码");
        }
        
        await authService.register({
          nickName,
          email,
          password,
          inviteCode
        });
        
        // Auto login or prompt user
        alert("注册成功！请登录。");
        setIsRegister(false);
        setPassword('');
        setConfirmPassword('');
      } else {
        const user = await authService.login({ email, password });
        onLogin(user);
      }
    } catch (err: any) {
      setError(err.message || "操作失败，请重试");
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = () => {
    // Direct login with guest mock data
    onLogin(GUEST_USER);
  };

  return (
    <div className="min-h-screen w-full flex bg-white font-sans">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative overflow-hidden flex-col justify-between p-12 text-white">
        <div className="absolute top-0 right-0 p-32 bg-blue-600 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 p-32 bg-indigo-600 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>
        
        <div className="z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-blue-900/50">
              沪
            </div>
            <span className="text-2xl font-bold tracking-wide">申论智评 Pro</span>
          </div>
          <h1 className="text-5xl font-bold leading-tight mb-6">
            专为<span className="text-blue-400">上海市公务员考试</span><br />
            打造的智能评审系统
          </h1>
          <p className="text-slate-400 text-lg max-w-md leading-relaxed">
            严格遵循上海市考A类/B类大纲。基于大语言模型，精准把握政治站位、逻辑架构与海派公文风格，助您成功上岸。
          </p>
        </div>

        <div className="z-10 flex gap-8 text-sm text-slate-500 font-medium">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-blue-500" size={18} />
            <span>沪考标准库</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-blue-500" size={18} />
            <span>隐私加密</span>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-8 bg-slate-50">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 p-8 md:p-10">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold text-slate-800">
              {isRegister ? '考生注册' : '欢迎回来'}
            </h2>
            <p className="text-slate-500 mt-2">
              {isRegister ? '填写信息开启您的公考进阶之旅' : '请登录您的账户开始练习'}
            </p>
          </div>
          
          {error && (
             <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-lg flex items-start gap-3 text-red-600 text-sm animate-in fade-in">
                <AlertCircle size={18} className="shrink-0 mt-0.5" />
                <span className="leading-snug">{error}</span>
             </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div className="space-y-1.5 animate-in fade-in slide-in-from-top-2 duration-300">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">用户名</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    value={nickName}
                    onChange={(e) => setNickName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-sm font-medium text-slate-800"
                    placeholder="请输入您的昵称"
                    required
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">邮箱账号</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-sm font-medium text-slate-800"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">密码</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-sm font-medium text-slate-800"
                  placeholder="••••••••"
                  required
                />
              </div>
              {!isRegister && (
                <div className="flex justify-end">
                  <a href="#" className="text-xs text-blue-600 hover:text-blue-700 font-medium">忘记密码?</a>
                </div>
              )}
            </div>

            {isRegister && (
              <>
                <div className="space-y-1.5 animate-in fade-in slide-in-from-top-2 duration-300">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">确认密码</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="password" 
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-sm font-medium text-slate-800"
                      placeholder="请再次输入密码"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5 animate-in fade-in slide-in-from-top-2 duration-300">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">邀请码</label>
                  <div className="relative">
                    <Ticket className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="text" 
                      value={inviteCode}
                      onChange={(e) => setInviteCode(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-sm font-medium text-slate-800"
                      placeholder="请输入邀请码"
                      required
                    />
                  </div>
                </div>
              </>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-lg font-bold transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 group mt-2"
            >
              {loading ? (
                <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
              ) : (
                <>
                  {isRegister ? '立即注册' : '立即登录'}
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Guest Mode Button */}
          <div className="mt-4 pt-4 border-t border-slate-100">
             <button 
               onClick={handleGuestLogin}
               className="w-full py-2.5 rounded-lg border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 hover:text-slate-900 transition-colors flex items-center justify-center gap-2"
             >
                <VenetianMask size={16} />
                <span>游客访问 (离线/Mock模式)</span>
             </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-slate-500">
              {isRegister ? '已有账号? ' : '还没有账号? '}
              <button 
                onClick={() => {
                  setIsRegister(!isRegister);
                  setError(null);
                }} 
                className="text-blue-600 font-bold hover:underline focus:outline-none"
              >
                {isRegister ? '直接登录' : '立即注册'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
