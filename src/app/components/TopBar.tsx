import { Bell, ChevronDown, User, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import ribLogo from '../../imports/image-0.png';

interface TopBarProps {
  title: string;
  subtitle: string;
}

export function TopBar({ title, subtitle }: TopBarProps) {
  const notifications = [
    { id: 1, text: 'New user Sarah Johnson joined', time: '5m ago', unread: true },
    { id: 2, text: 'System update completed', time: '1h ago', unread: true },
    { id: 3, text: '3 pending user invitations', time: '2h ago', unread: false },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="sticky top-0 z-40 backdrop-blur-2xl bg-gradient-to-r from-white/80 via-white/70 to-white/60 border-b border-white/60 shadow-[0_4px_16px_rgba(0,104,177,0.12),inset_0_1px_1px_rgba(255,255,255,0.9)]">
      <div className="px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-[#000000] drop-shadow-sm leading-tight">{title}</h1>
              <p className="text-sm text-[#0068B1]/70 mt-0.5 font-medium leading-tight">{subtitle}</p>
            </div>
          </div>

          {/* Right Side: Notification and User Profile */}
          <div className="flex items-center gap-3">
            {/* Notification Center */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="relative h-10 w-10 p-0 rounded-full hover:bg-white/60 backdrop-blur-sm border border-transparent hover:border-white/40 hover:shadow-lg transition-all">
                  <Bell className="w-5 h-5 text-[#0068B1] drop-shadow-sm" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-rose-500 to-rose-600 text-white text-xs font-semibold rounded-full flex items-center justify-center shadow-[0_2px_8px_rgba(244,63,94,0.5),inset_0_1px_1px_rgba(255,255,255,0.3)] border border-white/20">
                      {unreadCount}
                    </span>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 backdrop-blur-2xl bg-white/95 border-white/60 shadow-[0_8px_32px_rgba(0,104,177,0.2),inset_0_1px_1px_rgba(255,255,255,0.9)]">
                <div className="p-3 border-b border-[#0068B1]/10 backdrop-blur-sm bg-white/50">
                  <h3 className="font-semibold text-[#000000] drop-shadow-sm">Notifications</h3>
                  <p className="text-xs text-[#0068B1]/60 font-medium">{unreadCount} unread</p>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notification) => (
                    <DropdownMenuItem
                      key={notification.id}
                      className={`p-4 cursor-pointer flex items-center ${notification.unread ? 'backdrop-blur-sm bg-[#54B8E8]/10' : ''} hover:bg-white/80`}
                    >
                      <div className="flex-1">
                        <p className="text-sm text-[#000000] font-medium leading-tight">{notification.text}</p>
                        <p className="text-xs text-[#0068B1]/60 mt-1 font-medium leading-tight">{notification.time}</p>
                      </div>
                      {notification.unread && (
                        <div className="w-2 h-2 bg-[#0068B1] rounded-full ml-2 shadow-[0_2px_4px_rgba(0,104,177,0.4)]" />
                      )}
                    </DropdownMenuItem>
                  ))}
                </div>
                <div className="p-2 border-t border-[#0068B1]/10 backdrop-blur-sm bg-white/50">
                  <Button variant="ghost" size="sm" className="w-full text-[#0068B1] hover:bg-white/80 backdrop-blur-sm font-medium">
                    View All Notifications
                  </Button>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* User Profile */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-3 p-2 pr-3 rounded-xl hover:bg-white/60 transition-all backdrop-blur-sm border border-transparent hover:border-white/40 hover:shadow-lg">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0068B1] to-[#54B8E8] flex items-center justify-center text-white font-semibold shadow-[0_4px_12px_rgba(0,104,177,0.4),inset_0_1px_1px_rgba(255,255,255,0.3)] border border-white/20">
                    JD
                  </div>
                  <div className="text-left hidden sm:block">
                    <p className="text-sm font-medium text-[#000000] drop-shadow-sm leading-tight">John Doe</p>
                    <p className="text-xs text-[#0068B1]/60 font-medium leading-tight">Admin</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-[#0068B1]/60 hidden sm:block" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 backdrop-blur-2xl bg-white/95 border-white/60 shadow-[0_8px_32px_rgba(0,104,177,0.2),inset_0_1px_1px_rgba(255,255,255,0.9)]">
                <DropdownMenuItem className="cursor-pointer backdrop-blur-sm hover:bg-white/80">
                  <User className="w-4 h-4 mr-2" />
                  Profile Settings
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer backdrop-blur-sm hover:bg-white/80">
                  <Bell className="w-4 h-4 mr-2" />
                  Notifications
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer text-rose-600 backdrop-blur-sm hover:bg-rose-50/80">
                  <LogOut className="w-4 h-4 mr-2" />
                  Log Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </div>
  );
}
