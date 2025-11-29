
import { User } from '../types';
import { API_ENDPOINTS, ApiResponse, BASE_URL } from './apiDefinitions';

export interface LoginParams {
  email: string;
  password: string;
}

export interface RegisterParams {
  nickName: string;
  email: string;
  password: string;
  inviteCode: string;
}

interface LoginResponseData {
  userId: string;
  token: string;
  tokenExpiration: number;
}

interface UserProfileData {
  userId: number;
  nickName: string;
  avatar: string;
  email: string;
  isPro: boolean;
  proExpireTime: number | null;
  examsCount: number;
  avgScore: number;
  daysActive: number;
}

// Mock user for offline/guest mode
export const GUEST_USER: User = {
  id: 'guest',
  name: '游客用户',
  email: 'guest@example.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Guest',
  isPro: false,
  examsCount: 0,
  avgScore: 0,
  daysActive: 1
};

export const authService = {
  async login(params: LoginParams): Promise<User> {
    try {
      const response = await fetch(`${BASE_URL}${API_ENDPOINTS.LOGIN}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        if (response.status === 403) {
          throw new Error("登录被拒绝 (403): 可能是后端 CORS 跨域配置未允许 OPTIONS 请求。");
        }
        throw new Error(`登录失败: 服务器返回 ${response.status}`);
      }

      const result: ApiResponse<LoginResponseData> = await response.json();

      if (!result.success) {
        throw new Error(result.message || 'Login failed');
      }

      // Save token
      localStorage.setItem('satoken', result.data.token);
      
      // Fetch profile immediately to return User object
      return this.getProfile();
    } catch (error: any) {
      console.error('Login error:', error);
      throw error;
    }
  },

  async register(params: RegisterParams): Promise<boolean> {
    try {
      const response = await fetch(`${BASE_URL}${API_ENDPOINTS.REGISTER}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        if (response.status === 403) {
          throw new Error("注册请求被拦截 (403): 您的后端可能未放行跨域 OPTIONS 请求，导致请求无法到达 Controller。");
        }
        throw new Error(`注册失败: 服务器返回 ${response.status}`);
      }

      const result: ApiResponse<boolean> = await response.json();
      
      if (!result.success) {
        throw new Error(result.message || 'Registration failed');
      }

      return true;
    } catch (error: any) {
      console.error('Registration error:', error);
      throw error;
    }
  },

  async getProfile(): Promise<User> {
    const token = localStorage.getItem('satoken');
    if (!token) throw new Error('No token found');

    try {
      const response = await fetch(`${BASE_URL}${API_ENDPOINTS.USER_PROFILE}`, {
        method: 'GET',
        headers: {
          'satoken': token,
          'Content-Type': 'application/json'
        },
      });

      if (response.status === 401) {
         localStorage.removeItem('satoken');
         throw new Error('Session expired');
      }
      
      if (!response.ok) {
         throw new Error(`Fetch profile failed: ${response.status}`);
      }

      const result: ApiResponse<UserProfileData> = await response.json();

      if (!result.success) {
        throw new Error(result.message || 'Failed to fetch profile');
      }

      const data = result.data;

      // Map backend data to User interface
      return {
        id: data.userId.toString(),
        name: data.nickName,
        email: data.email,
        avatar: data.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.nickName}`,
        isPro: data.isPro,
        examsCount: data.examsCount || 0,
        avgScore: data.avgScore || 0,
        daysActive: data.daysActive || 0
      };
    } catch (error) {
      console.error('Get profile error:', error);
      throw error;
    }
  },

  logout() {
    localStorage.removeItem('satoken');
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem('satoken');
  }
};
