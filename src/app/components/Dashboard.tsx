import { Users, UserCheck, UserPlus, Shield, Activity, TrendingUp, Clock, ArrowUpRight, Zap, Edit } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { mockUsers } from '../data/mockUsers';
import { Progress } from './ui/progress';

interface DashboardProps {
  onNavigateToUsers: () => void;
  onNavigateToActivity: () => void;
  onNavigateToAnalytics: () => void;
}

export function Dashboard({ onNavigateToUsers, onNavigateToActivity, onNavigateToAnalytics }: DashboardProps) {
  const users = mockUsers;
  const activeUsers = users.filter(u => u.status === 'active').length;
  const pendingUsers = users.filter(u => u.status === 'pending').length;
  const inactiveUsers = users.filter(u => u.status === 'inactive').length;
  const adminUsers = users.filter(u => u.role === 'admin').length;

  // Calculate growth (mock data)
  const userGrowth = '+12%';
  const activeGrowth = '+8%';

  // Recent activity
  const recentUsers = users
    .filter(u => u.lastActive !== 'Never')
    .sort((a, b) => {
      if (a.lastActive === 'Never') return 1;
      if (b.lastActive === 'Never') return -1;
      return new Date(b.lastActive).getTime() - new Date(a.lastActive).getTime();
    })
    .slice(0, 5);

  const formatLastActive = (lastActive: string) => {
    if (lastActive === 'Never') return 'Never';
    const date = new Date(lastActive);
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

  // Quick actions data
  const quickActions = [
    {
      title: 'Invite Team Member',
      description: 'Add new users to your workspace',
      icon: UserPlus,
      color: 'from-[#0068B1] to-[#54B8E8]',
      action: onNavigateToUsers,
    },
    {
      title: 'View Activity',
      description: 'Check recent system events',
      icon: Activity,
      color: 'from-[#54B8E8] to-[#43b02a]',
      action: onNavigateToActivity,
    },
    {
      title: 'Analytics Report',
      description: 'Explore detailed insights',
      icon: TrendingUp,
      color: 'from-[#43b02a] to-[#0068B1]',
      action: onNavigateToAnalytics,
    },
  ];

  const StatCard = ({
    icon: Icon,
    title,
    value,
    growth,
    color,
    bgColor
  }: {
    icon: any;
    title: string;
    value: string;
    growth?: string;
    color: string;
    bgColor: string;
  }) => (
    <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,104,177,0.15),inset_0_1px_1px_rgba(255,255,255,0.9)] p-6 hover:shadow-[0_12px_40px_rgba(0,104,177,0.25)] transition-all overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="flex items-start justify-between relative z-10">
        <div className="flex-1">
          <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl backdrop-blur-sm ${bgColor} border border-white/40 shadow-lg mb-4`}>
            <Icon className={`w-6 h-6 ${color} drop-shadow-sm`} />
          </div>
          <p className="text-sm text-[#0068B1]/70 mb-1 font-medium">{title}</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-bold text-[#000000] drop-shadow-sm">{value}</h3>
            {growth && (
              <span className="text-sm font-medium text-[#43b02a] flex items-center gap-1 px-2 py-0.5 rounded-full backdrop-blur-sm bg-[#43b02a]/10 border border-[#43b02a]/20">
                <TrendingUp className="w-3 h-3" />
                {growth}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-[1440px] mx-auto p-6 space-y-6">
      {/* Welcome Section */}
      <div className="relative backdrop-blur-2xl bg-gradient-to-r from-[#0068B1]/15 via-white/70 to-[#54B8E8]/15 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,104,177,0.15),inset_0_1px_1px_rgba(255,255,255,0.9)] p-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-white/10 pointer-events-none" />
        <div className="flex items-center justify-between flex-wrap gap-4 relative z-10">
          <div>
            <h2 className="text-3xl font-bold text-[#000000] mb-2 drop-shadow-sm">Welcome to Admin Dashboard</h2>
            <p className="text-[#0068B1]/80 font-medium">Monitor and manage your workspace users efficiently</p>
          </div>
          <Button
            onClick={onNavigateToUsers}
            className="h-12 px-6 bg-gradient-to-r from-[#0068B1] to-[#54B8E8] hover:from-[#0068B1]/90 hover:to-[#54B8E8]/90 text-white rounded-xl shadow-[0_4px_16px_rgba(0,104,177,0.3),inset_0_1px_1px_rgba(255,255,255,0.3)] hover:shadow-[0_6px_24px_rgba(0,104,177,0.5)] transition-all border border-white/20"
          >
            <Users className="w-5 h-5 mr-2 drop-shadow" />
            Manage Users
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Users}
          title="Total Users"
          value={users.length.toString()}
          growth={userGrowth}
          color="text-[#0068B1]"
          bgColor="bg-[#0068B1]/10"
        />
        <StatCard
          icon={UserCheck}
          title="Active Users"
          value={activeUsers.toString()}
          growth={activeGrowth}
          color="text-[#43b02a]"
          bgColor="bg-[#43b02a]/10"
        />
        <StatCard
          icon={UserPlus}
          title="Pending Invites"
          value={pendingUsers.toString()}
          color="text-amber-600"
          bgColor="bg-amber-500/10"
        />
        <StatCard
          icon={Shield}
          title="Admin Users"
          value={adminUsers.toString()}
          color="text-[#54B8E8]"
          bgColor="bg-[#54B8E8]/10"
        />
      </div>

      {/* User Status Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Overview */}
        <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,104,177,0.15),inset_0_1px_1px_rgba(255,255,255,0.9)] p-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
          <div className="flex items-center gap-3 mb-6 relative z-10">
            <div className="w-10 h-10 rounded-lg backdrop-blur-sm bg-[#0068B1]/10 flex items-center justify-center border border-white/40 shadow-lg">
              <Activity className="w-5 h-5 text-[#0068B1] drop-shadow-sm" />
            </div>
            <h3 className="text-xl font-semibold text-[#000000] drop-shadow-sm">User Status Distribution</h3>
          </div>

          <div className="space-y-4 relative z-10">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#000000]/70 font-medium">Active Users</span>
                <span className="font-semibold text-[#43b02a] px-2 py-0.5 rounded-full backdrop-blur-sm bg-[#43b02a]/10 border border-[#43b02a]/20">{activeUsers} ({Math.round((activeUsers / users.length) * 100)}%)</span>
              </div>
              <div className="h-3 backdrop-blur-sm bg-white/40 rounded-full overflow-hidden border border-white/40 shadow-inner">
                <div
                  className="h-full bg-gradient-to-r from-[#43b02a] to-[#43b02a]/80 rounded-full transition-all shadow-[0_2px_8px_rgba(67,176,42,0.4)]"
                  style={{ width: `${(activeUsers / users.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#000000]/70 font-medium">Pending Invites</span>
                <span className="font-semibold text-amber-600 px-2 py-0.5 rounded-full backdrop-blur-sm bg-amber-500/10 border border-amber-500/20">{pendingUsers} ({Math.round((pendingUsers / users.length) * 100)}%)</span>
              </div>
              <div className="h-3 backdrop-blur-sm bg-white/40 rounded-full overflow-hidden border border-white/40 shadow-inner">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full transition-all shadow-[0_2px_8px_rgba(245,158,11,0.4)]"
                  style={{ width: `${(pendingUsers / users.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#000000]/70 font-medium">Inactive Users</span>
                <span className="font-semibold text-rose-600 px-2 py-0.5 rounded-full backdrop-blur-sm bg-rose-500/10 border border-rose-500/20">{inactiveUsers} ({Math.round((inactiveUsers / users.length) * 100)}%)</span>
              </div>
              <div className="h-3 backdrop-blur-sm bg-white/40 rounded-full overflow-hidden border border-white/40 shadow-inner">
                <div
                  className="h-full bg-gradient-to-r from-rose-500 to-rose-400 rounded-full transition-all shadow-[0_2px_8px_rgba(244,63,94,0.4)]"
                  style={{ width: `${(inactiveUsers / users.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,104,177,0.15),inset_0_1px_1px_rgba(255,255,255,0.9)] p-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
          <div className="flex items-center gap-3 mb-6 relative z-10">
            <div className="w-10 h-10 rounded-lg backdrop-blur-sm bg-[#54B8E8]/10 flex items-center justify-center border border-white/40 shadow-lg">
              <Clock className="w-5 h-5 text-[#54B8E8] drop-shadow-sm" />
            </div>
            <h3 className="text-xl font-semibold text-[#000000] drop-shadow-sm">Recent Activity</h3>
          </div>

          <div className="space-y-4 relative z-10">
            {recentUsers.map((user, index) => (
              <div
                key={user.id}
                className="flex items-center gap-4 p-3 rounded-xl backdrop-blur-sm hover:bg-white/60 transition-all group border border-transparent hover:border-white/40 hover:shadow-lg"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-[#0068B1]/20 to-[#54B8E8]/20 flex items-center justify-center backdrop-blur-sm border border-white/40 shadow-md">
                  <span className="text-sm font-semibold text-[#0068B1] drop-shadow-sm">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#000000] truncate">{user.name}</p>
                  <p className="text-xs text-[#0068B1]/60 truncate">{user.email}</p>
                </div>
                <div className="flex-shrink-0 text-right">
                  <span className="text-xs text-[#000000]/60">{formatLastActive(user.lastActive)}</span>
                </div>
              </div>
            ))}
          </div>

          <Button
            onClick={onNavigateToUsers}
            variant="ghost"
            className="w-full mt-4 text-[#0068B1] hover:bg-[#0068B1]/5 backdrop-blur-sm border border-white/40 hover:shadow-md transition-all relative z-10"
          >
            View All Users
          </Button>
        </div>
      </div>

      {/* Role Distribution */}
      <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,104,177,0.15),inset_0_1px_1px_rgba(255,255,255,0.9)] p-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
        <div className="flex items-center gap-3 mb-6 relative z-10">
          <div className="w-10 h-10 rounded-lg backdrop-blur-sm bg-[#43b02a]/10 flex items-center justify-center border border-white/40 shadow-lg">
            <Shield className="w-5 h-5 text-[#43b02a] drop-shadow-sm" />
          </div>
          <h3 className="text-xl font-semibold text-[#000000] drop-shadow-sm">Access Role Distribution</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
          <div className="p-6 rounded-xl bg-gradient-to-br from-[#0068B1] to-[#0068B1]/90 border border-[#0068B1]/30 shadow-[0_8px_24px_rgba(0,104,177,0.4)] hover:shadow-[0_12px_32px_rgba(0,104,177,0.5)] transition-all group">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-white/90">Admin</span>
              <span className="text-3xl font-bold text-white drop-shadow-lg">
                {users.filter(u => u.role === 'admin').length}
              </span>
            </div>
            <p className="text-xs text-white/80 font-medium">Full system access</p>
            <div className="mt-3 pt-3 border-t border-white/20">
              <Shield className="w-5 h-5 text-white/70" />
            </div>
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-br from-[#54B8E8] to-[#54B8E8]/90 border border-[#54B8E8]/30 shadow-[0_8px_24px_rgba(84,184,232,0.4)] hover:shadow-[0_12px_32px_rgba(84,184,232,0.5)] transition-all group">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-white/90">Editor</span>
              <span className="text-3xl font-bold text-white drop-shadow-lg">
                {users.filter(u => u.role === 'editor').length}
              </span>
            </div>
            <p className="text-xs text-white/80 font-medium">Edit and modify content</p>
            <div className="mt-3 pt-3 border-t border-white/20">
              <Edit className="w-5 h-5 text-white/70" />
            </div>
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-br from-[#43b02a] to-[#43b02a]/90 border border-[#43b02a]/30 shadow-[0_8px_24px_rgba(67,176,42,0.4)] hover:shadow-[0_12px_32px_rgba(67,176,42,0.5)] transition-all group">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-white/90">Viewer</span>
              <span className="text-3xl font-bold text-white drop-shadow-lg">
                {users.filter(u => u.role === 'viewer').length}
              </span>
            </div>
            <p className="text-xs text-white/80 font-medium">Read-only access</p>
            <div className="mt-3 pt-3 border-t border-white/20">
              <Users className="w-5 h-5 text-white/70" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions - Enhanced */}
      <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,104,177,0.15),inset_0_1px_1px_rgba(255,255,255,0.9)] p-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
        <div className="flex items-center gap-3 mb-6 relative z-10">
          <div className="w-10 h-10 rounded-lg backdrop-blur-sm bg-[#0068B1]/10 flex items-center justify-center border border-white/40 shadow-lg">
            <Zap className="w-5 h-5 text-[#0068B1] drop-shadow-sm" />
          </div>
          <h3 className="text-xl font-semibold text-[#000000] drop-shadow-sm">Quick Actions</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                onClick={action.action}
                className="group p-6 rounded-xl backdrop-blur-xl bg-gradient-to-br from-white/70 to-white/40 border border-white/70 hover:shadow-[0_8px_24px_rgba(0,104,177,0.2),inset_0_1px_1px_rgba(255,255,255,0.9)] shadow-[0_4px_12px_rgba(0,104,177,0.08)] transition-all text-left overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className={`relative w-12 h-12 rounded-xl bg-gradient-to-r ${action.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-[0_4px_12px_rgba(0,104,177,0.3),inset_0_1px_1px_rgba(255,255,255,0.3)] border border-white/20`}>
                  <Icon className="w-6 h-6 text-white drop-shadow-md" />
                </div>
                <h4 className="relative font-semibold text-[#000000] mb-1 flex items-center gap-2 drop-shadow-sm">
                  {action.title}
                  <ArrowUpRight className="w-4 h-4 text-[#0068B1] opacity-0 group-hover:opacity-100 transition-opacity" />
                </h4>
                <p className="relative text-sm text-[#0068B1]/70 font-medium">{action.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* System Health */}
      <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,104,177,0.15),inset_0_1px_1px_rgba(255,255,255,0.9)] p-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
        <div className="flex items-center gap-3 mb-6 relative z-10">
          <div className="w-10 h-10 rounded-lg backdrop-blur-sm bg-[#43b02a]/10 flex items-center justify-center border border-white/40 shadow-lg">
            <Activity className="w-5 h-5 text-[#43b02a] drop-shadow-sm" />
          </div>
          <h3 className="text-xl font-semibold text-[#000000] drop-shadow-sm">System Health</h3>
        </div>
        <div className="space-y-4 relative z-10">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-[#000000]">User Engagement</span>
              <span className="text-sm font-semibold text-[#43b02a] px-2 py-0.5 rounded-full backdrop-blur-sm bg-[#43b02a]/10 border border-[#43b02a]/20">87%</span>
            </div>
            <Progress value={87} className="h-2 backdrop-blur-sm bg-white/40 border border-white/40 shadow-inner" />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-[#000000]">Storage Used</span>
              <span className="text-sm font-semibold text-[#0068B1] px-2 py-0.5 rounded-full backdrop-blur-sm bg-[#0068B1]/10 border border-[#0068B1]/20">45%</span>
            </div>
            <Progress value={45} className="h-2 backdrop-blur-sm bg-white/40 border border-white/40 shadow-inner" />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-[#000000]">API Performance</span>
              <span className="text-sm font-semibold text-[#43b02a] px-2 py-0.5 rounded-full backdrop-blur-sm bg-[#43b02a]/10 border border-[#43b02a]/20">98%</span>
            </div>
            <Progress value={98} className="h-2 backdrop-blur-sm bg-white/40 border border-white/40 shadow-inner" />
          </div>
        </div>
      </div>
    </div>
  );
}
