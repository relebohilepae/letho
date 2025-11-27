// Mock API functions for frontend-only application

export const authAPI = {
  login: async (email: string, password: string) => {
    // Mock login - check demo credentials
    if ((email === 'admin@example.com' && password === 'admin123') ||
        (email === 'user@example.com' && password === 'user123')) {
      const user = {
        id: '1',
        email,
        role: email.includes('admin') ? 'Admin' : 'Participant',
        community_id: 'comm1',
        age_group: 'Adults'
      };
      return { data: { user, token: 'mock-token' } };
    }
    throw new Error('Invalid credentials');
  },
  
  register: async (userData: any) => {
    // Mock registration
    return { data: { message: 'Registration successful' } };
  },
};

export const quizAPI = {
  getQuizzes: async () => ({ data: [] }),
  getQuiz: async (id: string) => ({ data: null }),
  createAttempt: async (quizId: string) => ({ data: { id: 'attempt1' } }),
  submitAnswers: async (attemptId: string, answers: any[]) => ({ data: { score: 80 } }),
};

export const analyticsAPI = {
  getUserAnalytics: async (userId: string) => ({ data: {} }),
  getCommunityAnalytics: async (communityId: string) => ({ data: {} }),
};

export const gamificationAPI = {
  getUserProfile: async (userId: string) => ({ data: {} }),
  getLeaderboard: async (communityId: string) => ({ data: [] }),
  awardPoints: async (userId: string, points: number, quizId: string) => ({ data: {} }),
};