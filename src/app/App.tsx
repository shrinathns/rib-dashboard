import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { UserManagement } from './components/UserManagement';
import { ActivityLog } from './components/ActivityLog';
import { Analytics } from './components/Analytics';
import { Settings } from './components/Settings';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Toaster } from './components/ui/sonner';

type View = 'dashboard' | 'users' | 'activity' | 'analytics' | 'settings';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const viewTitles = {
    dashboard: { title: 'Dashboard', subtitle: 'Overview & Analytics' },
    users: { title: 'User Management', subtitle: 'Enterprise Access Control' },
    activity: { title: 'Activity Log', subtitle: 'System Events & Actions' },
    analytics: { title: 'Analytics', subtitle: 'Insights & Reports' },
    settings: { title: 'Settings', subtitle: 'Preferences & Configuration' },
  };

  return (
    <>
      <div className="size-full flex">
        {/* Animated gradient background with glass effect */}
        <div className="fixed inset-0 bg-gradient-to-br from-[#54B8E8]/25 via-white/80 to-rose-100/35 -z-10" />
        <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(84,184,232,0.2),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(254,202,202,0.2),transparent_50%)] -z-10" />
        <div className="fixed inset-0 backdrop-blur-[2px] -z-10" />

        {/* Sidebar */}
        <Sidebar currentView={currentView} onNavigate={setCurrentView} />

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <TopBar
            title={viewTitles[currentView].title}
            subtitle={viewTitles[currentView].subtitle}
          />

          <div className="flex-1 overflow-auto">
            {currentView === 'dashboard' && (
              <Dashboard
                onNavigateToUsers={() => setCurrentView('users')}
                onNavigateToActivity={() => setCurrentView('activity')}
                onNavigateToAnalytics={() => setCurrentView('analytics')}
              />
            )}
            {currentView === 'users' && (
              <UserManagement onNavigateToDashboard={() => setCurrentView('dashboard')} />
            )}
            {currentView === 'activity' && <ActivityLog />}
            {currentView === 'analytics' && <Analytics />}
            {currentView === 'settings' && <Settings />}
          </div>
        </div>
      </div>
      <Toaster />
    </>
  );
}