// @ts-nocheck
import { Bell, ChevronRight, Moon, Globe, Shield, HelpCircle, LogOut, User } from 'lucide-react';
import { User as UserType } from '../App';

interface ProfileScreenProps {
  user: UserType;
}

export function ProfileScreen({ user }: ProfileScreenProps) {
  const settingsItems = [
    {
      icon: User,
      label: 'Edit Profile',
      description: 'Update your personal information',
      action: 'navigate'
    },
    {
      icon: Bell,
      label: 'Notifications',
      description: 'Manage notification preferences',
      action: 'navigate'
    },
    {
      icon: Moon,
      label: 'Dark Mode',
      description: 'Toggle dark mode',
      action: 'toggle',
      value: false
    },
    {
      icon: Globe,
      label: 'Language',
      description: 'English',
      action: 'navigate'
    },
    {
      icon: Shield,
      label: 'Privacy & Security',
      description: 'Manage your privacy settings',
      action: 'navigate'
    },
    {
      icon: HelpCircle,
      label: 'Help & Support',
      description: 'Get help or contact support',
      action: 'navigate'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 to-blue-600 px-6 pt-12 pb-16 rounded-b-[32px]">
        <h1 className="text-white text-2xl mb-8">Profile</h1>
        
        {/* User Info Card */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-4xl">
              {user.avatar}
            </div>
            <div className="flex-1">
              <h2 className="text-white text-xl mb-1">{user.name}</h2>
              <p className="text-purple-100 text-sm">{user.email}</p>
            </div>
          </div>
          <button className="w-full bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl transition-colors border border-white/20">
            View Full Profile
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 -mt-8 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 text-center">
            <p className="text-2xl mb-1">12</p>
            <p className="text-gray-500 text-xs">Groups</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 text-center">
            <p className="text-2xl mb-1">48</p>
            <p className="text-gray-500 text-xs">Friends</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 text-center">
            <p className="text-2xl mb-1">156</p>
            <p className="text-gray-500 text-xs">Expenses</p>
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="px-6">
        <h3 className="text-gray-900 text-lg mb-4">Settings</h3>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {settingsItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors text-left ${
                  index !== settingsItems.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <Icon className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-900">{item.label}</p>
                  <p className="text-gray-500 text-sm">{item.description}</p>
                </div>
                {item.action === 'toggle' ? (
                  <div className="w-12 h-7 bg-gray-200 rounded-full relative">
                    <div className="absolute left-1 top-1 w-5 h-5 bg-white rounded-full shadow-sm transition-transform" />
                  </div>
                ) : (
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* About Section */}
      <div className="px-6 mt-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h4 className="text-gray-900 mb-3">About SplitSmart</h4>
          <p className="text-gray-500 text-sm mb-3">
            Version 2.4.1
          </p>
          <div className="flex gap-3">
            <button className="text-purple-600 text-sm">Terms of Service</button>
            <span className="text-gray-300">•</span>
            <button className="text-purple-600 text-sm">Privacy Policy</button>
          </div>
        </div>
      </div>

      {/* Logout Button */}
      <div className="px-6 mt-6">
        <button className="w-full flex items-center justify-center gap-2 py-4 text-red-600 bg-white rounded-2xl shadow-sm border border-gray-100 hover:bg-red-50 transition-colors">
          <LogOut className="w-5 h-5" />
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );
}
