import { LayoutDashboard, Users, Activity, Settings, BarChart3, Bell, ChevronDown, LogOut, User } from 'lucide-react';
import ribLogo from '../../imports/image-0.png';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

type View = 'dashboard' | 'users' | 'activity' | 'analytics' | 'settings';

interface SidebarProps {
  currentView: View;
  onNavigate: (view: View) => void;
}

export function Sidebar({ currentView, onNavigate }: SidebarProps) {
  const navItems = [
    { id: 'dashboard' as View, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'users' as View, label: 'Users', icon: Users },
    { id: 'activity' as View, label: 'Activity Log', icon: Activity },
    { id: 'analytics' as View, label: 'Analytics', icon: BarChart3 },
    { id: 'settings' as View, label: 'Settings', icon: Settings },
  ];

  return (
    <div className="w-64 h-screen sticky top-0 backdrop-blur-2xl bg-gradient-to-b from-white/80 via-white/70 to-white/60 border-r border-white/60 shadow-[4px_0_24px_rgba(0,104,177,0.12),inset_1px_0_1px_rgba(255,255,255,0.9)] flex flex-col">
      {/* Logo Section */}
      <div className="p-6 border-b border-white/50 backdrop-blur-sm bg-white/20">
        <img src={ribLogo} alt="RIB Logo" className="h-10 drop-shadow-[0_4px_8px_rgba(0,104,177,0.3)]" />
        <p className="text-xs text-[#0068B1]/60 mt-2 font-medium drop-shadow-sm">Enterprise Platform</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-[#0068B1] to-[#54B8E8] text-white shadow-[0_4px_16px_rgba(0,104,177,0.4),inset_0_1px_1px_rgba(255,255,255,0.3)] border border-white/20'
                  : 'text-[#0068B1] hover:bg-white/50 backdrop-blur-sm border border-transparent hover:border-white/40 hover:shadow-lg'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'drop-shadow-md' : ''}`} />
              <span className={`font-medium ${isActive ? 'drop-shadow-sm' : ''}`}>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
