import { Activity, UserPlus, UserX, Edit, Clock, Shield, CheckCircle, XCircle } from 'lucide-react';
import { Badge } from './ui/badge';

interface ActivityEvent {
  id: string;
  type: 'user_added' | 'user_deactivated' | 'user_updated' | 'role_changed' | 'login';
  user: string;
  action: string;
  timestamp: string;
  details?: string;
}

export function ActivityLog() {
  const activities: ActivityEvent[] = [
    {
      id: '1',
      type: 'user_added',
      user: 'Admin',
      action: 'Invited new user',
      details: 'sarah.johnson@company.com',
      timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
    },
    {
      id: '2',
      type: 'role_changed',
      user: 'Admin',
      action: 'Changed role for Michael Chen',
      details: 'Editor → Admin',
      timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
    },
    {
      id: '3',
      type: 'user_updated',
      user: 'Admin',
      action: 'Updated user profile',
      details: 'Emily Davis',
      timestamp: new Date(Date.now() - 2 * 3600000).toISOString(),
    },
    {
      id: '4',
      type: 'user_deactivated',
      user: 'Admin',
      action: 'Deactivated user',
      details: 'john.smith@company.com',
      timestamp: new Date(Date.now() - 5 * 3600000).toISOString(),
    },
    {
      id: '5',
      type: 'login',
      user: 'Sarah Wilson',
      action: 'Logged in',
      details: 'From 192.168.1.100',
      timestamp: new Date(Date.now() - 24 * 3600000).toISOString(),
    },
    {
      id: '6',
      type: 'user_added',
      user: 'Admin',
      action: 'Invited new user',
      details: 'alex.kumar@company.com',
      timestamp: new Date(Date.now() - 2 * 24 * 3600000).toISOString(),
    },
    {
      id: '7',
      type: 'role_changed',
      user: 'Admin',
      action: 'Changed role for Lisa Anderson',
      details: 'Viewer → Editor',
      timestamp: new Date(Date.now() - 3 * 24 * 3600000).toISOString(),
    },
    {
      id: '8',
      type: 'user_updated',
      user: 'Admin',
      action: 'Updated security settings',
      details: 'Enabled 2FA for all admins',
      timestamp: new Date(Date.now() - 4 * 24 * 3600000).toISOString(),
    },
  ];

  const getIcon = (type: ActivityEvent['type']) => {
    switch (type) {
      case 'user_added':
        return <UserPlus className="w-5 h-5 text-[#43b02a]" />;
      case 'user_deactivated':
        return <UserX className="w-5 h-5 text-rose-600" />;
      case 'user_updated':
        return <Edit className="w-5 h-5 text-[#54B8E8]" />;
      case 'role_changed':
        return <Shield className="w-5 h-5 text-amber-600" />;
      case 'login':
        return <CheckCircle className="w-5 h-5 text-[#0068B1]" />;
      default:
        return <Activity className="w-5 h-5 text-[#0068B1]" />;
    }
  };

  const getTypeBadge = (type: ActivityEvent['type']) => {
    const variants = {
      user_added: { label: 'User Added', className: 'bg-[#43b02a]/10 text-[#43b02a] border-[#43b02a]/30' },
      user_deactivated: { label: 'Deactivated', className: 'bg-rose-500/10 text-rose-600 border-rose-500/30' },
      user_updated: { label: 'Updated', className: 'bg-[#54B8E8]/10 text-[#54B8E8] border-[#54B8E8]/30' },
      role_changed: { label: 'Role Changed', className: 'bg-amber-500/10 text-amber-600 border-amber-500/30' },
      login: { label: 'Login', className: 'bg-[#0068B1]/10 text-[#0068B1] border-[#0068B1]/30' },
    };
    return variants[type];
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="max-w-[1440px] mx-auto p-8 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-xl border border-white/60 shadow-[0_4px_16px_rgba(0,104,177,0.12),inset_0_1px_1px_rgba(255,255,255,0.9)] p-4 overflow-hidden group hover:shadow-[0_6px_20px_rgba(0,104,177,0.2)] transition-all">
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-lg backdrop-blur-sm bg-[#43b02a]/10 flex items-center justify-center border border-white/40 shadow-lg">
              <Activity className="w-5 h-5 text-[#43b02a] drop-shadow-sm" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#000000] drop-shadow-sm">{activities.length}</p>
              <p className="text-xs text-[#0068B1]/70 font-medium">Total Events</p>
            </div>
          </div>
        </div>

        <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-xl border border-white/60 shadow-[0_4px_16px_rgba(0,104,177,0.12),inset_0_1px_1px_rgba(255,255,255,0.9)] p-4 overflow-hidden group hover:shadow-[0_6px_20px_rgba(0,104,177,0.2)] transition-all">
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-lg backdrop-blur-sm bg-[#0068B1]/10 flex items-center justify-center border border-white/40 shadow-lg">
              <Clock className="w-5 h-5 text-[#0068B1] drop-shadow-sm" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#000000] drop-shadow-sm">24h</p>
              <p className="text-xs text-[#0068B1]/70 font-medium">Last Activity</p>
            </div>
          </div>
        </div>

        <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-xl border border-white/60 shadow-[0_4px_16px_rgba(0,104,177,0.12),inset_0_1px_1px_rgba(255,255,255,0.9)] p-4 overflow-hidden group hover:shadow-[0_6px_20px_rgba(0,104,177,0.2)] transition-all">
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-lg backdrop-blur-sm bg-[#43b02a]/10 flex items-center justify-center border border-white/40 shadow-lg">
              <UserPlus className="w-5 h-5 text-[#43b02a] drop-shadow-sm" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#000000] drop-shadow-sm">3</p>
              <p className="text-xs text-[#0068B1]/70 font-medium">Users Added</p>
            </div>
          </div>
        </div>

        <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-xl border border-white/60 shadow-[0_4px_16px_rgba(0,104,177,0.12),inset_0_1px_1px_rgba(255,255,255,0.9)] p-4 overflow-hidden group hover:shadow-[0_6px_20px_rgba(0,104,177,0.2)] transition-all">
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-lg backdrop-blur-sm bg-amber-500/10 flex items-center justify-center border border-white/40 shadow-lg">
              <Shield className="w-5 h-5 text-amber-600 drop-shadow-sm" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#000000] drop-shadow-sm">2</p>
              <p className="text-xs text-[#0068B1]/70 font-medium">Role Changes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,104,177,0.15),inset_0_1px_1px_rgba(255,255,255,0.9)] p-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
        <div className="flex items-center gap-3 mb-6 relative z-10">
          <div className="w-10 h-10 rounded-lg backdrop-blur-sm bg-[#0068B1]/10 flex items-center justify-center border border-white/40 shadow-lg">
            <Activity className="w-5 h-5 text-[#0068B1] drop-shadow-sm" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-[#000000] drop-shadow-sm">Activity Timeline</h3>
            <p className="text-sm text-[#0068B1]/70 font-medium">Recent system events and user actions</p>
          </div>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#0068B1]/30 via-[#54B8E8]/20 to-transparent" />

          <div className="space-y-4 relative z-10">
            {activities.map((activity, index) => {
              const badge = getTypeBadge(activity.type);
              return (
                <div
                  key={activity.id}
                  className="relative pl-20 group hover:bg-white/60 p-4 rounded-xl transition-all backdrop-blur-sm border border-transparent hover:border-white/40 hover:shadow-lg"
                >
                  {/* Icon */}
                  <div className="absolute left-5 w-12 h-12 rounded-xl backdrop-blur-xl bg-gradient-to-br from-white/90 to-white/70 border border-white/70 shadow-[0_4px_12px_rgba(0,104,177,0.15),inset_0_1px_1px_rgba(255,255,255,0.9)] flex items-center justify-center group-hover:scale-110 transition-all">
                    {getIcon(activity.type)}
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary" className={`${badge.className} border shadow-sm backdrop-blur-sm`}>
                          {badge.label}
                        </Badge>
                        <span className="text-xs text-[#0068B1]/60 font-medium">
                          {formatTime(activity.timestamp)}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-[#000000] mb-1">
                        <span className="text-[#0068B1] drop-shadow-sm">{activity.user}</span> {activity.action}
                      </p>
                      {activity.details && (
                        <p className="text-sm text-[#000000]/60 font-medium">{activity.details}</p>
                      )}
                    </div>
                    <span className="text-xs text-[#0068B1]/50 whitespace-nowrap font-medium">
                      {new Date(activity.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
