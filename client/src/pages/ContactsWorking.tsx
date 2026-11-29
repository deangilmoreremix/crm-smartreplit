import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import ModuleFederationContacts from '../components/ModuleFederationContacts';
import GTMIntegration from '../components/GTMIntegration';
import ContactsManager from '../components/ContactsManager';
import ContactsBoard from '../components/twenty/ContactsBoard';

const ContactsWorking: React.FC = () => {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState('manage');

  const tabs = [
    { id: 'contacts', label: 'Contacts', icon: '👥' },
    { id: 'manage', label: 'Manage', icon: '🗂️' },
    { id: 'board', label: 'Board', icon: '🗂️' },
    { id: 'analytics', label: 'AI Analytics', icon: '📊' },
  ];

  // top-16 keeps the tab bar below the fixed navbar (it was hidden underneath it).
  return (
    <div className="fixed inset-x-0 bottom-0 top-16 w-full overflow-hidden z-40">
      {/* Tab Navigation */}
      <div
        className={`border-b ${isDark ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-white'} px-6 py-3`}
        style={{ position: 'relative', zIndex: 10 }}
      >
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : isDark
                    ? 'border-transparent text-gray-400 hover:text-gray-300'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
          <Link
            to="/contacts/duplicates"
            className={`ml-auto flex items-center space-x-2 py-2 px-1 text-sm font-medium ${
              isDark ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span>🧬</span>
            <span>Duplicates</span>
          </Link>
        </nav>
      </div>

      {/* Tab Content */}
      <div className="h-full overflow-hidden">
        {activeTab === 'contacts' && (
          <div className="h-full w-full">
            <ModuleFederationContacts showHeader={false} />
          </div>
        )}

        {activeTab === 'manage' && (
          <div className="h-full w-full overflow-hidden">
            <ContactsManager />
          </div>
        )}

        {activeTab === 'board' && <ContactsBoard />}

        {activeTab === 'analytics' && (
          <div className="h-full overflow-y-auto p-6">
            <div className="max-w-4xl mx-auto">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Contact AI Analytics & Insights
                </h2>
                <p className="text-gray-600">
                  AI-powered recommendations and analytics for your contact management. Get
                  intelligent insights to improve engagement and conversion rates.
                </p>
              </div>

              <GTMIntegration contactId={undefined} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactsWorking;
