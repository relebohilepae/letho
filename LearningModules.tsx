import React, { useState } from 'react';
import { BookOpen, Shield, Lock, Users, Eye, AlertTriangle, Smartphone } from 'lucide-react';

interface LearningModulesProps {
  userAgeGroup: string;
}

export function LearningModules({ userAgeGroup }: LearningModulesProps) {
  const [activeModule, setActiveModule] = useState<string | null>(null);

  const modules = [
    {
      id: 'phishing',
      title: 'Phishing Awareness',
      icon: Shield,
      description: 'Learn to identify and avoid phishing attacks',
      content: {
        threats: [
          'Email phishing targeting personal information',
          'SMS phishing (smishing) on mobile devices',
          'Social media phishing through fake profiles'
        ],
        safeguards: [
          'Verify sender identity through official channels',
          'Never click suspicious links or download attachments',
          'Check URL spelling and domain authenticity',
          'Report phishing attempts to authorities'
        ],
        communityTips: [
          'Share phishing alerts with family and neighbors',
          'Educate elderly community members about phone scams',
          'Create community WhatsApp groups for security alerts'
        ]
      }
    },
    {
      id: 'passwords',
      title: 'Password Security',
      icon: Lock,
      description: 'Master strong password practices',
      content: {
        threats: [
          'Password cracking through brute force attacks',
          'Credential stuffing using leaked passwords',
          'Social engineering to obtain passwords'
        ],
        safeguards: [
          'Use unique passwords for each account',
          'Create passwords with 12+ characters',
          'Enable two-factor authentication (2FA)',
          'Use password managers for secure storage'
        ],
        communityTips: [
          'Share password manager recommendations',
          'Help community members set up 2FA',
          'Organize password security workshops'
        ]
      }
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Learning Modules</h2>
        <p className="text-gray-600">Interactive cybersecurity education for your community</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {modules.map((module) => {
          const IconComponent = module.icon;
          const isActive = activeModule === module.id;
          
          return (
            <div key={module.id} className="bg-white rounded-lg shadow">
              <div 
                className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => setActiveModule(isActive ? null : module.id)}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <IconComponent className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{module.title}</h3>
                    <p className="text-gray-600 text-sm">{module.description}</p>
                  </div>
                </div>
                
                {isActive && (
                  <div className="space-y-4 border-t pt-4">
                    <div>
                      <h4 className="font-medium text-red-700 mb-2 flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4" />
                        Common Threats
                      </h4>
                      <ul className="space-y-1 text-sm text-gray-700">
                        {module.content.threats.map((threat, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-red-500 mt-1">•</span>
                            {threat}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-green-700 mb-2 flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        Protection Measures
                      </h4>
                      <ul className="space-y-1 text-sm text-gray-700">
                        {module.content.safeguards.map((safeguard, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-green-500 mt-1">•</span>
                            {safeguard}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-blue-700 mb-2 flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Community Action
                      </h4>
                      <ul className="space-y-1 text-sm text-gray-700">
                        {module.content.communityTips.map((tip, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-blue-500 mt-1">•</span>
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}