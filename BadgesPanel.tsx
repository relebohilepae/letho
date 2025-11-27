import React, { useEffect, useState } from 'react';
import { Award, Star, Trophy, Target, Shield, Lock, Users, Zap } from 'lucide-react';

interface BadgesPanelProps {
  userId: string;
}

export function BadgesPanel({ userId }: BadgesPanelProps) {
  const [userProfile, setUserProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const getBadgeIcon = (badgeName: string) => {
    const iconProps = { className: 'w-12 h-12' };
    switch (badgeName) {
      case 'First Steps': return <Target {...iconProps} />;
      case 'Phishing Expert': return <Shield {...iconProps} />;
      case 'Password Guardian': return <Lock {...iconProps} />;
      case 'Cyber Champion': return <Trophy {...iconProps} />;
      default: return <Award {...iconProps} />;
    }
  };

  useEffect(() => {
    loadUserProfile();
  }, [userId]);

  const loadUserProfile = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/gamification/profile/${userId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setUserProfile({
          points: data.points,
          level: data.level,
          nextLevelPoints: data.nextLevelPoints,
          badges: data.badges.map((badge: any) => ({
            ...badge,
            earned: true
          }))
        });
      } else {
        // Fallback for new users
        setUserProfile({
          points: 0,
          level: 1,
          nextLevelPoints: 100,
          badges: []
        });
      }
    } catch (error) {
      console.error('Error loading user profile:', error);
      setUserProfile({
        points: 0,
        level: 1,
        nextLevelPoints: 100,
        badges: []
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-600">Loading profile...</p>
      </div>
    );
  }

  const progressPercentage = ((userProfile.points % 100) / 100) * 100;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Achievements</h2>
        <p className="text-gray-600">Track your progress and earn badges</p>
      </div>

      {/* Level and Points */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold">Level {userProfile.level}</h3>
            <p className="text-blue-100">{userProfile.points} Total Points</p>
          </div>
          <Trophy className="w-12 h-12 text-yellow-300" />
        </div>
        
        <div className="mb-2">
          <div className="flex justify-between text-sm">
            <span>Progress to Level {userProfile.level + 1}</span>
            <span>{userProfile.points % 100}/100 points</span>
          </div>
        </div>
        
        <div className="w-full bg-blue-800 rounded-full h-3">
          <div 
            className="bg-yellow-300 h-3 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {userProfile.badges.map((badge: any, index: number) => (
          <div 
            key={index}
            className={`p-6 rounded-lg border-2 transition-all ${
              badge.earned 
                ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200' 
                : 'bg-gray-50 border-gray-200 opacity-60'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`${badge.earned ? 'text-blue-600' : 'text-gray-400'}`}>
                {getBadgeIcon(badge.name)}
              </div>
              <div className="flex-1">
                <h4 className={`font-bold ${badge.earned ? 'text-gray-900' : 'text-gray-500'}`}>
                  {badge.name}
                </h4>
                <p className={`text-sm ${badge.earned ? 'text-gray-600' : 'text-gray-400'}`}>
                  {badge.description}
                </p>
                {badge.earned && (
                  <div className="flex items-center gap-1 mt-2">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-xs text-yellow-700 font-medium">Earned!</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Next Goals */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-blue-600" />
          Next Goals
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
            <span className="text-sm text-gray-700">Reach Level {userProfile.level + 1}</span>
            <span className="text-sm font-medium text-blue-600">
              {100 - (userProfile.points % 100)} points to go
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
            <span className="text-sm text-gray-700">Earn Password Guardian badge</span>
            <span className="text-sm font-medium text-purple-600">Complete password quiz</span>
          </div>
        </div>
      </div>
    </div>
  );
}