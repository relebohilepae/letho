import React, { useEffect, useState } from 'react';
import { Trophy, Medal, Award, Crown } from 'lucide-react';

interface LeaderboardProps {
  communityId: string;
  currentUserId: string;
}

export function Leaderboard({ communityId, currentUserId }: LeaderboardProps) {
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard();
  }, [communityId]);

  const loadLeaderboard = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/gamification/leaderboard/${communityId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setLeaderboard(data);
      } else {
        setLeaderboard([]);
      }
    } catch (error) {
      console.error('Error loading leaderboard:', error);
      setLeaderboard([]);
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2: return <Medal className="w-6 h-6 text-gray-400" />;
      case 3: return <Award className="w-6 h-6 text-orange-500" />;
      default: return <span className="w-6 h-6 flex items-center justify-center text-gray-600 font-bold">#{rank}</span>;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
      case 2: return 'bg-gradient-to-r from-gray-300 to-gray-500';
      case 3: return 'bg-gradient-to-r from-orange-400 to-orange-600';
      default: return 'bg-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-600">Loading leaderboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Community Leaderboard</h2>
        <p className="text-gray-600">See how you rank among your peers</p>
      </div>

      {/* Top 3 Podium */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">Top Performers</h3>
        <div className="flex justify-center items-end space-x-4">
          {leaderboard.slice(0, 3).map((user, index) => {
            const rank = index + 1;
            const isCurrentUser = user._id === currentUserId;
            
            return (
              <div key={user._id} className="text-center">
                <div className={`${getRankColor(rank)} rounded-lg p-4 mb-2 ${isCurrentUser ? 'ring-4 ring-blue-300' : ''}`}>
                  <div className="flex justify-center mb-2">
                    {getRankIcon(rank)}
                  </div>
                  <p className={`font-bold text-sm ${rank === 1 ? 'text-white' : rank <= 3 ? 'text-white' : 'text-gray-900'}`}>
                    {user.first_name} {user.last_name}
                  </p>
                  <p className={`text-xs ${rank === 1 ? 'text-yellow-100' : rank <= 3 ? 'text-gray-100' : 'text-gray-600'}`}>
                    Level {user.level}
                  </p>
                </div>
                <p className="text-lg font-bold text-gray-900">{user.points} pts</p>
                <div className="flex justify-center space-x-1 mt-1">
                  {user.badges.slice(0, 3).map((badge: string, i: number) => (
                    <Award key={i} className="w-3 h-3 text-yellow-500" />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full Leaderboard */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold text-gray-900">Full Rankings</h3>
        </div>
        <div className="divide-y">
          {leaderboard.map((user, index) => {
            const rank = index + 1;
            const isCurrentUser = user._id === currentUserId;
            
            return (
              <div 
                key={user._id} 
                className={`p-4 flex items-center justify-between hover:bg-gray-50 ${
                  isCurrentUser ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-8 h-8">
                    {getRankIcon(rank)}
                  </div>
                  <div>
                    <p className={`font-semibold ${isCurrentUser ? 'text-blue-900' : 'text-gray-900'}`}>
                      {user.first_name} {user.last_name}
                      {isCurrentUser && <span className="ml-2 text-xs text-blue-600">(You)</span>}
                    </p>
                    <p className="text-sm text-gray-600">Level {user.level}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="flex space-x-1">
                    {user.badges.slice(0, 3).map((badge: string, i: number) => (
                      <Award key={i} className="w-4 h-4 text-yellow-500" />
                    ))}
                    {user.badges.length > 3 && (
                      <span className="text-xs text-gray-500">+{user.badges.length - 3}</span>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{user.points}</p>
                    <p className="text-xs text-gray-600">points</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}