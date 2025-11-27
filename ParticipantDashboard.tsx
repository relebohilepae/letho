import React, { useEffect, useState } from 'react';
import { quizAPI } from '../../lib/api';
import { Quiz, Attempt } from '../../lib/types';
import { BookOpen, Clock, CheckCircle, Play } from 'lucide-react';

interface ParticipantDashboardProps {
  userId: string;
  onStartQuiz: (quizId: string) => void;
}

export function ParticipantDashboard({ userId, onStartQuiz }: ParticipantDashboardProps) {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQuizzes();
  }, [userId]);

  const loadQuizzes = async () => {
    try {
      const response = await quizAPI.getQuizzes();
      setQuizzes(response.data);
    } catch (error) {
      console.error('Error loading quizzes:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-600">Loading quizzes...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Available Quizzes</h2>
        <p className="text-gray-600">
          Test your cybersecurity knowledge with our interactive quizzes
        </p>
      </div>

      {quizzes.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600">No quizzes available at the moment</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {quizzes.map((quiz) => (
            <div
              key={quiz._id}
              className="bg-white rounded-lg shadow hover:shadow-md transition-shadow p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {quiz.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{quiz.description}</p>

                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-1 text-gray-600">
                      <BookOpen className="w-4 h-4" />
                      <span>{quiz.difficulty_level}</span>
                    </div>
                    {quiz.time_limit_seconds && (
                      <div className="flex items-center gap-1 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{quiz.time_limit_seconds / 60} minutes</span>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => onStartQuiz(quiz._id)}
                  className="ml-4 px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  <Play className="w-4 h-4" />
                  Start
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}