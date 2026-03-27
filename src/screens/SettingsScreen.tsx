// @ts-nocheck
import { Theme } from '../App';
import { MessageSquare, Moon, Sun, Shield, Info } from 'lucide-react';

interface SettingsScreenProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  smsPermission: boolean;
  onSmsPermissionChange: (enabled: boolean) => void;
}

export function SettingsScreen({ 
  theme, 
  onThemeChange, 
  smsPermission, 
  onSmsPermissionChange 
}: SettingsScreenProps) {
  const isDark = theme === 'dark';

  return (
    <div className="px-4 pb-20 py-6">
      {/* Appearance Section */}
      <div className="mb-8">
        <h2 className={`${isDark ? 'text-white' : 'text-gray-900'} mb-4 flex items-center gap-2`}>
          <Sun className="w-5 h-5 text-purple-400" />
          Appearance
        </h2>

        <div className={`${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-purple-200'} backdrop-blur-sm rounded-2xl p-4 border`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-xl ${isDark ? 'bg-purple-500/20' : 'bg-purple-100'}`}>
                {isDark ? (
                  <Moon className="w-5 h-5 text-purple-400" />
                ) : (
                  <Sun className="w-5 h-5 text-purple-600" />
                )}
              </div>
              <div>
                <div className={`${isDark ? 'text-white' : 'text-gray-900'}`}>Theme</div>
                <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {isDark ? 'Dark mode' : 'Light mode'}
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => onThemeChange('light')}
                className={`
                  p-2 rounded-lg transition-all
                  ${theme === 'light' 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                    : isDark 
                      ? 'bg-white/5 text-gray-400 hover:bg-white/10'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }
                `}
              >
                <Sun className="w-5 h-5" />
              </button>
              <button
                onClick={() => onThemeChange('dark')}
                className={`
                  p-2 rounded-lg transition-all
                  ${theme === 'dark' 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                    : isDark 
                      ? 'bg-white/5 text-gray-400 hover:bg-white/10'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }
                `}
              >
                <Moon className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className={`${isDark ? 'bg-blue-500/10 border-blue-500/30' : 'bg-blue-50 border-blue-200'} rounded-xl p-3 border flex items-start gap-2`}>
            <Info className={`w-4 h-4 ${isDark ? 'text-blue-400' : 'text-blue-600'} flex-shrink-0 mt-0.5`} />
            <p className={`text-xs ${isDark ? 'text-blue-300' : 'text-blue-700'}`}>
              Choose your preferred color scheme for the app
            </p>
          </div>
        </div>
      </div>

      {/* Privacy & Permissions Section */}
      <div className="mb-8">
        <h2 className={`${isDark ? 'text-white' : 'text-gray-900'} mb-4 flex items-center gap-2`}>
          <Shield className="w-5 h-5 text-purple-400" />
          Privacy & Permissions
        </h2>

        <div className={`${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-purple-200'} backdrop-blur-sm rounded-2xl p-4 border`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3 flex-1">
              <div className={`p-2 rounded-xl ${smsPermission ? 'bg-green-500/20' : isDark ? 'bg-gray-500/20' : 'bg-gray-100'}`}>
                <MessageSquare className={`w-5 h-5 ${smsPermission ? 'text-green-400' : isDark ? 'text-gray-400' : 'text-gray-600'}`} />
              </div>
              <div className="flex-1">
                <div className={`${isDark ? 'text-white' : 'text-gray-900'}`}>SMS Scanning</div>
                <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Auto-track transactions from SMS
                </div>
              </div>
            </div>

            <button
              onClick={() => onSmsPermissionChange(!smsPermission)}
              className={`
                relative w-14 h-8 rounded-full transition-all
                ${smsPermission 
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
                  : isDark 
                    ? 'bg-white/10' 
                    : 'bg-gray-300'
                }
              `}
            >
              <div className={`
                absolute top-1 w-6 h-6 rounded-full bg-white shadow-lg transition-transform
                ${smsPermission ? 'translate-x-7' : 'translate-x-1'}
              `} />
            </button>
          </div>

          <div className={`${smsPermission ? (isDark ? 'bg-green-500/10 border-green-500/30' : 'bg-green-50 border-green-200') : (isDark ? 'bg-orange-500/10 border-orange-500/30' : 'bg-orange-50 border-orange-200')} rounded-xl p-3 border flex items-start gap-2`}>
            <Info className={`w-4 h-4 ${smsPermission ? (isDark ? 'text-green-400' : 'text-green-600') : (isDark ? 'text-orange-400' : 'text-orange-600')} flex-shrink-0 mt-0.5`} />
            <div>
              <p className={`text-xs ${smsPermission ? (isDark ? 'text-green-300' : 'text-green-700') : (isDark ? 'text-orange-300' : 'text-orange-700')} mb-2`}>
                {smsPermission 
                  ? 'SMS scanning is enabled. We\'ll automatically detect and log transactions from your messages.'
                  : 'SMS scanning is disabled. Enable it to automatically track transactions from payment notifications.'
                }
              </p>
              {smsPermission && (
                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  We only read payment-related messages and never store or share your personal SMS data.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div>
        <h2 className={`${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>About</h2>
        
        <div className={`${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-purple-200'} backdrop-blur-sm rounded-2xl p-4 border space-y-3`}>
          <div className="flex justify-between">
            <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Version</span>
            <span className={`text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>1.0.0</span>
          </div>
          <div className={`border-t ${isDark ? 'border-white/10' : 'border-purple-200'} pt-3`}>
            <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Build</span>
            <span className={`text-sm ${isDark ? 'text-white' : 'text-gray-900'} ml-2`}>2024.12.04</span>
          </div>
        </div>
      </div>
    </div>
  );
}
