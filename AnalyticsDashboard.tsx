import React, { useEffect, useState } from 'react';
import { BarChart3, TrendingUp, Award, Users, Target } from 'lucide-react';

interface AnalyticsDashboardProps {
  userId: string;
  communityId: string;
  userRole: string;
}

export function AnalyticsDashboard({ userId, communityId, userRole }: AnalyticsDashboardProps) {
  const [userStats, setUserStats] = useState<any>(null);
  const [communityStats, setCommunityStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, [userId, communityId]);

  const loadAnalytics = async () => {
    try {
      const userResponse = await fetch(`http://localhost:5000/api/analytics/user/${userId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      if (userResponse.ok) {
        const userData = await userResponse.json();
        setUserStats(userData.summary);
      } else {
        // Fallback data if no attempts yet
        setUserStats({
          totalAttempts: 0,
          averageScore: 0,
          totalPoints: 0,
          improvementTrend: []
        });
      }

      if (userRole !== 'Participant') {
        const communityResponse = await fetch(`http://localhost:5000/api/analytics/community/${communityId}`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        
        if (communityResponse.ok) {
          const communityData = await communityResponse.json();
          setCommunityStats(communityData);
        }
      }
    } catch (error) {
      console.error('Error loading analytics:', error);
      // Set fallback data
      setUserStats({
        totalAttempts: 0,
        averageScore: 0,
        totalPoints: 0,
        improvementTrend: []
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-600">Loading analytics...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Learning Analytics</h2>
        <p className="text-gray-600">Track your progress and community performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Quiz Attempts</p>
              <p className="text-3xl font-bold text-gray-900">{userStats.totalAttempts}</p>
            </div>
            <Target className="w-10 h-10 text-blue-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Average Score</p>
              <p className="text-3xl font-bold text-gray-900">{userStats.averageScore}%</p>
            </div>
            <BarChart3 className="w-10 h-10 text-green-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Points</p>
              <p className="text-3xl font-bold text-gray-900">{userStats.totalPoints}</p>
            </div>
            <Award className="w-10 h-10 text-purple-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Improvement</p>
              <p className="text-3xl font-bold text-green-600">+12%</p>
            </div>
            <TrendingUp className="w-10 h-10 text-green-600 opacity-20" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Score Progression</h3>
        <div className="flex items-end space-x-2 h-32">
          {userStats.improvementTrend.map((score: number, index: number) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div 
                className="bg-blue-600 rounded-t w-full"
                style={{ height: `${(score / 100) * 100}%` }}
              ></div>
              <span className="text-xs text-gray-600 mt-1">{score}%</span>
            </div>
          ))}
        </div>
      </div>

      {userRole !== 'Participant' && communityStats && (
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900">Community Performance</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{communityStats.totalUsers}</p>
                <p className="text-sm text-gray-600">Total Users</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{communityStats.communityAverage}%</p>
                <p className="text-sm text-gray-600">Average Score</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600">{communityStats.totalAttempts}</p>
                <p className="text-sm text-gray-600">Total Attempts</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}