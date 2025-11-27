import React, { useEffect, useState } from 'react';
import { quizAPI } from '../../lib/api';
import { Quiz, Community } from '../../lib/types';
import { BarChart3, Users, BookOpen, TrendingUp } from 'lucide-react';

interface FacilitatorDashboardProps {
  userId: string;
  community: Community;
}

export function FacilitatorDashboard({ userId, community }: FacilitatorDashboardProps) {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [stats, setStats] = useState({
    totalQuizzes: 0,
    totalParticipants: 5,
    completedAttempts: 12,
    avgScore: 85,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, [community.id]);

  const loadDashboardData = async () => {
    try {
      const response = await quizAPI.getQuizzes();
      setQuizzes(response.data);
      setStats(prev => ({ ...prev, totalQuizzes: response.data.length }));
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-600">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Community Dashboard</h2>
        <p className="text-gray-600">{community.name} - {community.location}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Quizzes</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalQuizzes}</p>
            </div>
            <BookOpen className="w-10 h-10 text-blue-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Participants</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalParticipants}</p>
            </div>
            <Users className="w-10 h-10 text-green-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Completed Attempts</p>
              <p className="text-3xl font-bold text-gray-900">{stats.completedAttempts}</p>
            </div>
            <TrendingUp className="w-10 h-10 text-purple-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Average Score</p>
              <p className="text-3xl font-bold text-gray-900">{stats.avgScore}%</p>
            </div>
            <BarChart3 className="w-10 h-10 text-orange-600 opacity-20" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold text-gray-900">Quizzes</h3>
        </div>
        <div className="divide-y">
          {quizzes.length === 0 ? (
            <div className="p-8 text-center text-gray-600">
              No quizzes created yet
            </div>
          ) : (
            quizzes.map((quiz) => (
              <div key={quiz._id} className="p-6 flex items-center justify-between hover:bg-gray-50">
                <div>
                  <p className="font-semibold text-gray-900">{quiz.title}</p>
                  <p className="text-sm text-gray-600">{quiz.description}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      {quiz.is_published ? 'Published' : 'Draft'}
                    </p>
                    <p className="text-xs text-gray-500">{quiz.difficulty_level}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}