import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/Auth/LoginPage';
import { RegisterPage } from './components/Auth/RegisterPage';
import { ForgotPasswordPage } from './components/Auth/ForgotPasswordPage';
import { Navbar } from './components/Navbar';
import { ParticipantDashboard } from './components/Dashboard/ParticipantDashboard';
import { FacilitatorDashboard } from './components/Dashboard/FacilitatorDashboard';
import { QuizPlayer } from './components/Quiz/QuizPlayer';
import { AnalyticsDashboard } from './components/Analytics/AnalyticsDashboard';
import { BadgesPanel } from './components/Gamification/BadgesPanel';
import { Leaderboard } from './components/Gamification/Leaderboard';
import { LearningModules } from './components/Learning/LearningModules';
import { BarChart3, TrendingUp, Award, Trophy, BookOpen } from 'lucide-react';

import { Community } from './lib/types';

function AppContent() {
  const { user, loading } = useAuth();
  const [community, setCommunity] = useState<Community | null>(null);
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [loadingCommunity, setLoadingCommunity] = useState(true);
  const [currentPage, setCurrentPage] = useState<'landing' | 'login' | 'register' | 'forgot-password'>('landing');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'learning' | 'analytics' | 'badges' | 'leaderboard'>('dashboard');

  const getTabIcon = (iconName: string) => {
    switch (iconName) {
      case 'BarChart3': return BarChart3;
      case 'BookOpen': return BookOpen;
      case 'TrendingUp': return TrendingUp;
      case 'Award': return Award;
      case 'Trophy': return Trophy;
      default: return BarChart3;
    }
  };

  const loadCommunity = React.useCallback(async () => {
    if (!user) return;
    try {
      // Mock community data for now
      setCommunity({
        id: user.community_id,
        name: 'Sample Community',
        location: 'Sample Location',
        population_estimate: 1000,
        description: 'A sample community for testing',
        contact_person: 'John Doe',
        contact_email: 'john@example.com',
        awareness_level: 'Medium',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error loading community:', error);
    } finally {
      setLoadingCommunity(false);
    }
  }, [user]);

  React.useEffect(() => {
    if (user) {
      loadCommunity();
    }
  }, [user, loadCommunity]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  if (!user) {
    if (currentPage === 'login') {
      return (
        <LoginPage 
          onSuccess={() => setCurrentPage('landing')} 
          onBackToHome={() => setCurrentPage('landing')}
          onRegister={() => setCurrentPage('register')}
          onForgotPassword={() => setCurrentPage('forgot-password')}
        />
      );
    }
    if (currentPage === 'register') {
      return (
        <RegisterPage 
          onSuccess={() => setCurrentPage('landing')} 
          onBackToLogin={() => setCurrentPage('login')}
          onBackToHome={() => setCurrentPage('landing')}
        />
      );
    }
    if (currentPage === 'forgot-password') {
      return (
        <ForgotPasswordPage 
          onBackToLogin={() => setCurrentPage('login')}
          onBackToHome={() => setCurrentPage('landing')}
        />
      );
    }
    return (
      <LandingPage 
        onLogin={() => setCurrentPage('login')}
        onRegister={() => setCurrentPage('register')}
      />
    );
  }

  if (loadingCommunity || !community) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-600">Loading community data...</p>
      </div>
    );
  }

  const renderTabContent = () => {
    if (activeQuizId) {
      return (
        <QuizPlayer
          quizId={activeQuizId}
          userId={user.id}
          onComplete={() => setActiveQuizId(null)}
          onExit={() => setActiveQuizId(null)}
        />
      );
    }

    switch (activeTab) {
      case 'learning':
        return <LearningModules userAgeGroup={user.age_group || 'Adults'} />;
      case 'analytics':
        return <AnalyticsDashboard userId={user.id} communityId={user.community_id} userRole={user.role} />;
      case 'badges':
        return <BadgesPanel userId={user.id} />;
      case 'leaderboard':
        return <Leaderboard communityId={user.community_id} currentUserId={user.id} />;
      default:
        return user.role === 'Participant' ? (
          <ParticipantDashboard userId={user.id} onStartQuiz={setActiveQuizId} />
        ) : (
          <FacilitatorDashboard userId={user.id} community={community} />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {!activeQuizId && (
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex space-x-8">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: 'BarChart3' },
                { id: 'learning', label: 'Learn', icon: 'BookOpen' },
                { id: 'analytics', label: 'Analytics', icon: 'TrendingUp' },
                { id: 'badges', label: 'Achievements', icon: 'Award' },
                { id: 'leaderboard', label: 'Leaderboard', icon: 'Trophy' }
              ].map((tab) => {
                const IconComponent = getTabIcon(tab.icon);
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as 'dashboard' | 'learning' | 'analytics' | 'badges' | 'leaderboard')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderTabContent()}
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;