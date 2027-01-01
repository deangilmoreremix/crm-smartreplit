import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import {
  Edit,
  Mail,
  Phone,
  Plus,
  MessageSquare,
  FileText,
  Calendar,
  MoreHorizontal,
  User,
  Globe,
  Clock,
} from 'lucide-react';

const socialPlatforms = [
  { icon: MessageSquare, color: 'bg-green-500', name: 'WhatsApp' },
  { icon: Globe, color: 'bg-blue-500', name: 'LinkedIn' },
  { icon: Mail, color: 'bg-blue-600', name: 'Email' },
  { icon: MessageSquare, color: 'bg-purple-500', name: 'Discord' },
];

const CustomerProfile: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <div className={`${isDark ? 'bg-white/5' : 'bg-white dark:bg-gray-900'} backdrop-blur-xl rounded-2xl p-6 mb-6`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
          Customer Profile
        </h3>
        <div className="flex space-x-2">
          <button
            className={`p-2 ${isDark ? 'text-gray-300 hover:bg-white/10' : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300'} rounded-lg transition-colors`} aria-label="More options">
            <MoreHorizontal className="w-5 h-5" />
          </button>
          <button
            className={`p-2 ${isDark ? 'text-gray-300 hover:bg-white/10' : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300'} rounded-lg transition-colors`} aria-label="Edit">
            <Edit className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="text-center mb-6">
        <div className="relative inline-block mb-4">
          <div className="w-20 h-20 rounded-full overflow-hidden shadow-lg">
            <img
              src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2"
              alt="Eva Robinson"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full"></div>
        </div>
        <h4 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'} mb-1`}>
          Eva Robinson
        </h4>
        <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}`}>
          CEO, Inc. Alabama Machinery & Supply
        </p>
      </div>

      <div className="flex justify-center space-x-3 mb-8">
        <button
          className={`p-2 rounded-lg ${isDark ? 'hover:bg-white/5 text-gray-300' : 'hover:bg-gray-100 text-gray-600 dark:text-gray-300'}`} aria-label="Edit">
          <Edit className="w-4 h-4" />
        </button>
        <button
          className={`p-2 rounded-lg ${isDark ? 'hover:bg-white/5 text-gray-300' : 'hover:bg-gray-100 text-gray-600 dark:text-gray-300'}`} aria-label="Email">
          <Mail className="w-4 h-4" />
        </button>
        <button
          className={`p-2 rounded-lg ${isDark ? 'hover:bg-white/5 text-gray-300' : 'hover:bg-gray-100 text-gray-600 dark:text-gray-300'}`} aria-label="Call">
          <Phone className="w-4 h-4" />
        </button>
        <button
          className={`p-2 rounded-lg ${isDark ? 'hover:bg-white/5 text-gray-300' : 'hover:bg-gray-100 text-gray-600 dark:text-gray-300'}`} aria-label="Add">
          <Plus className="w-4 h-4" />
        </button>
        <button
          className={`p-2 rounded-lg ${isDark ? 'hover:bg-white/5 text-gray-300' : 'hover:bg-gray-100 text-gray-600 dark:text-gray-300'}`} aria-label="Notes">
          <FileText className="w-4 h-4" />
        </button>
        <button
          className={`p-2 rounded-lg ${isDark ? 'hover:bg-white/5 text-gray-300' : 'hover:bg-gray-100 text-gray-600 dark:text-gray-300'}`} aria-label="Schedule">
          <Calendar className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h5 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
              Detailed Information
            </h5>
            <div className="flex space-x-2">
              <button
                className={`p-1 ${isDark ? 'text-gray-300 hover:bg-white/10' : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300'} rounded transition-colors`} aria-label="Edit">
                <Edit className="w-4 h-4" />
              </button>
              <button
                className={`p-1 ${isDark ? 'text-gray-300 hover:bg-white/10' : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300'} rounded transition-colors`} aria-label="More options">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div className={`flex items-center justify-between py-3 ${isDark ? '' : ''}`}>
              <div className="flex items-center space-x-3">
                <div
                  className={`w-8 h-8 ${isDark ? 'bg-blue-500/20 text-blue-300' : 'bg-blue-100 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400'} rounded-full flex items-center justify-center`}
                >
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                    First Name
                  </p>
                  <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}`}>Eva</p>
                </div>
              </div>
              <button
                className={`p-1 ${isDark ? 'text-gray-300 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600 dark:text-gray-300'} transition-colors`} aria-label="Edit">
                <Edit className="w-4 h-4" />
              </button>
            </div>

            <div className={`flex items-center justify-between py-3 ${isDark ? '' : ''}`}>
              <div className="flex items-center space-x-3">
                <div
                  className={`w-8 h-8 ${isDark ? 'bg-purple-500/20 text-purple-300' : 'bg-purple-100 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400'} rounded-full flex items-center justify-center`}
                >
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                    Last Name
                  </p>
                  <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}`}>
                    Robinson
                  </p>
                </div>
              </div>
              <button
                className={`p-1 ${isDark ? 'text-gray-300 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600 dark:text-gray-300'} transition-colors`} aria-label="Edit">
                <Edit className="w-4 h-4" />
              </button>
            </div>

            <div className={`flex items-center justify-between py-3 ${isDark ? '' : ''}`}>
              <div className="flex items-center space-x-3">
                <div
                  className={`w-8 h-8 ${isDark ? 'bg-green-500/20 text-green-400' : 'bg-green-100 text-green-600 dark:bg-green-950/50 dark:text-green-400'} rounded-full flex items-center justify-center`}
                >
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                    Email
                  </p>
                  <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}`}>
                    Eva@alabamamachineries.com
                  </p>
                </div>
              </div>
              <button
                className={`p-1 ${isDark ? 'text-gray-300 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600 dark:text-gray-300'} transition-colors`} aria-label="Add">
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className={`flex items-center justify-between py-3 ${isDark ? '' : ''}`}>
              <div className="flex items-center space-x-3">
                <div
                  className={`w-8 h-8 ${isDark ? 'bg-yellow-500/20 text-yellow-400' : 'bg-yellow-100 text-yellow-600 dark:bg-yellow-950/50 dark:text-yellow-400'} rounded-full flex items-center justify-center`}
                >
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                    Phone Number
                  </p>
                  <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}`}>
                    +91 120 222 313
                  </p>
                </div>
              </div>
              <button
                className={`p-1 ${isDark ? 'text-gray-300 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600 dark:text-gray-300'} transition-colors`} aria-label="Add">
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className={`flex items-center justify-between py-3 ${isDark ? '' : ''}`}>
              <div className="flex items-center space-x-3">
                <div
                  className={`w-8 h-8 ${isDark ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-100 text-indigo-600'} rounded-full flex items-center justify-center`}
                >
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                    Socials
                  </p>
                  <div className="flex space-x-2 mt-2">
                    {socialPlatforms.map((social, index) => {
                      const Icon = social.icon;
                      return (
                        <div
                          key={index}
                          className={`${social.color} p-1.5 rounded-lg text-white hover:opacity-80 transition-opacity cursor-pointer`}
                          title={social.name}
                        >
                          <Icon className="w-3 h-3" />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              <button
                className={`p-1 ${isDark ? 'text-gray-300 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600 dark:text-gray-300'} transition-colors`} aria-label="Add">
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className={`flex items-center justify-between py-3 ${isDark ? '' : ''}`}>
              <div className="flex items-center space-x-3">
                <div
                  className={`w-8 h-8 ${isDark ? 'bg-red-500/20 text-red-300' : 'bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-400'} rounded-full flex items-center justify-center`}
                >
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                    Last Connected
                  </p>
                  <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}`}>
                    06/15/2023 at 7:16 pm
                  </p>
                </div>
              </div>
              <button
                className={`p-1 ${isDark ? 'text-gray-300 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600 dark:text-gray-300'} transition-colors`} aria-label="Edit">
                <Edit className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerProfile;
