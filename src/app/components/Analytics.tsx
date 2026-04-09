import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, Users, UserPlus, Activity, ArrowUp, ArrowDown } from 'lucide-react';

export function Analytics() {
  // User growth data
  const userGrowthData = [
    { month: 'Jan', users: 45, active: 38 },
    { month: 'Feb', users: 52, active: 44 },
    { month: 'Mar', users: 61, active: 53 },
    { month: 'Apr', users: 58, active: 49 },
    { month: 'May', users: 73, active: 65 },
    { month: 'Jun', users: 82, active: 71 },
  ];

  // Role distribution
  const roleData = [
    { name: 'Admin', value: 3, color: '#0068B1' },
    { name: 'Editor', value: 5, color: '#54B8E8' },
    { name: 'Viewer', value: 8, color: '#43b02a' },
  ];

  // Activity data
  const activityData = [
    { day: 'Mon', actions: 24 },
    { day: 'Tue', actions: 32 },
    { day: 'Wed', actions: 28 },
    { day: 'Thu', actions: 45 },
    { day: 'Fri', actions: 38 },
    { day: 'Sat', actions: 15 },
    { day: 'Sun', actions: 12 },
  ];

  const StatCard = ({ icon: Icon, title, value, change, trend }: any) => (
    <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,104,177,0.15),inset_0_1px_1px_rgba(255,255,255,0.9)] p-6 hover:shadow-[0_12px_40px_rgba(0,104,177,0.25)] transition-all overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="flex items-start justify-between mb-4 relative z-10">
        <div className={`w-12 h-12 rounded-xl backdrop-blur-sm ${
          trend === 'up' ? 'bg-[#43b02a]/10' : 'bg-[#0068B1]/10'
        } flex items-center justify-center border border-white/40 shadow-lg`}>
          <Icon className={`w-6 h-6 ${trend === 'up' ? 'text-[#43b02a]' : 'text-[#0068B1]'} drop-shadow-sm`} />
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full backdrop-blur-sm border ${
          trend === 'up' ? 'bg-[#43b02a]/10 text-[#43b02a] border-[#43b02a]/20' : 'bg-rose-500/10 text-rose-600 border-rose-500/20'
        } shadow-sm`}>
          {trend === 'up' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
          <span className="text-xs font-medium">{change}</span>
        </div>
      </div>
      <p className="text-sm text-[#0068B1]/70 mb-1 font-medium relative z-10">{title}</p>
      <p className="text-3xl font-bold text-[#000000] drop-shadow-sm relative z-10">{value}</p>
    </div>
  );

  return (
    <div className="max-w-[1440px] mx-auto p-8 space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Users}
          title="Total Users"
          value="82"
          change="+12%"
          trend="up"
        />
        <StatCard
          icon={UserPlus}
          title="New This Month"
          value="9"
          change="+18%"
          trend="up"
        />
        <StatCard
          icon={Activity}
          title="Active Users"
          value="71"
          change="+8%"
          trend="up"
        />
        <StatCard
          icon={TrendingUp}
          title="Engagement Rate"
          value="86%"
          change="+5%"
          trend="up"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth Chart */}
        <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,104,177,0.15),inset_0_1px_1px_rgba(255,255,255,0.9)] p-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
          <div className="flex items-center gap-3 mb-6 relative z-10">
            <div className="w-10 h-10 rounded-lg backdrop-blur-sm bg-[#0068B1]/10 flex items-center justify-center border border-white/40 shadow-lg">
              <TrendingUp className="w-5 h-5 text-[#0068B1] drop-shadow-sm" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#000000] drop-shadow-sm">User Growth</h3>
              <p className="text-sm text-[#0068B1]/70 font-medium">Total vs Active users over time</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#0068B1" opacity={0.1} />
              <XAxis dataKey="month" stroke="#0068B1" opacity={0.6} />
              <YAxis stroke="#0068B1" opacity={0.6} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid rgba(255, 255, 255, 0.6)',
                  borderRadius: '12px',
                  backdropFilter: 'blur(16px)',
                  boxShadow: '0 4px 16px rgba(0, 104, 177, 0.15)',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="users"
                stroke="#0068B1"
                strokeWidth={3}
                dot={{ fill: '#0068B1', r: 5, strokeWidth: 2, stroke: '#fff' }}
                name="Total Users"
              />
              <Line
                type="monotone"
                dataKey="active"
                stroke="#43b02a"
                strokeWidth={3}
                dot={{ fill: '#43b02a', r: 5, strokeWidth: 2, stroke: '#fff' }}
                name="Active Users"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Role Distribution */}
        <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,104,177,0.15),inset_0_1px_1px_rgba(255,255,255,0.9)] p-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
          <div className="flex items-center gap-3 mb-6 relative z-10">
            <div className="w-10 h-10 rounded-lg backdrop-blur-sm bg-[#54B8E8]/10 flex items-center justify-center border border-white/40 shadow-lg">
              <Users className="w-5 h-5 text-[#54B8E8] drop-shadow-sm" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#000000] drop-shadow-sm">Role Distribution</h3>
              <p className="text-sm text-[#0068B1]/70 font-medium">User roles breakdown</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={roleData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {roleData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid rgba(255, 255, 255, 0.6)',
                  borderRadius: '12px',
                  backdropFilter: 'blur(16px)',
                  boxShadow: '0 4px 16px rgba(0, 104, 177, 0.15)',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-4 relative z-10">
            {roleData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full shadow-md" style={{ backgroundColor: item.color }} />
                <span className="text-sm text-[#000000] font-medium drop-shadow-sm">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Chart */}
      <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,104,177,0.15),inset_0_1px_1px_rgba(255,255,255,0.9)] p-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
        <div className="flex items-center gap-3 mb-6 relative z-10">
          <div className="w-10 h-10 rounded-lg backdrop-blur-sm bg-[#43b02a]/10 flex items-center justify-center border border-white/40 shadow-lg">
            <Activity className="w-5 h-5 text-[#43b02a] drop-shadow-sm" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#000000] drop-shadow-sm">Weekly Activity</h3>
            <p className="text-sm text-[#0068B1]/70 font-medium">Number of actions per day</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={activityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#0068B1" opacity={0.1} />
            <XAxis dataKey="day" stroke="#0068B1" opacity={0.6} />
            <YAxis stroke="#0068B1" opacity={0.6} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.6)',
                borderRadius: '12px',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 4px 16px rgba(0, 104, 177, 0.15)',
              }}
            />
            <Bar
              dataKey="actions"
              fill="url(#colorGradient)"
              radius={[8, 8, 0, 0]}
            />
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0068B1" stopOpacity={0.8}/>
                <stop offset="100%" stopColor="#54B8E8" stopOpacity={0.6}/>
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="relative backdrop-blur-2xl bg-gradient-to-br from-[#43b02a]/15 to-[#43b02a]/5 rounded-2xl border border-white/60 shadow-[0_4px_16px_rgba(67,176,42,0.12),inset_0_1px_1px_rgba(255,255,255,0.9)] p-6 overflow-hidden hover:shadow-[0_6px_20px_rgba(67,176,42,0.2)] transition-all group">
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-2 mb-3 relative z-10">
            <div className="w-8 h-8 rounded-lg backdrop-blur-sm bg-[#43b02a]/20 flex items-center justify-center border border-white/40 shadow-md">
              <TrendingUp className="w-4 h-4 text-[#43b02a] drop-shadow-sm" />
            </div>
            <h4 className="font-semibold text-[#000000] drop-shadow-sm">Growth Insight</h4>
          </div>
          <p className="text-sm text-[#000000]/70 font-medium relative z-10">
            User base grew by <span className="font-semibold text-[#43b02a] drop-shadow-sm">12%</span> this month. Keep up the momentum!
          </p>
        </div>

        <div className="relative backdrop-blur-2xl bg-gradient-to-br from-[#0068B1]/15 to-[#54B8E8]/5 rounded-2xl border border-white/60 shadow-[0_4px_16px_rgba(0,104,177,0.12),inset_0_1px_1px_rgba(255,255,255,0.9)] p-6 overflow-hidden hover:shadow-[0_6px_20px_rgba(0,104,177,0.2)] transition-all group">
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-2 mb-3 relative z-10">
            <div className="w-8 h-8 rounded-lg backdrop-blur-sm bg-[#0068B1]/20 flex items-center justify-center border border-white/40 shadow-md">
              <Activity className="w-4 h-4 text-[#0068B1] drop-shadow-sm" />
            </div>
            <h4 className="font-semibold text-[#000000] drop-shadow-sm">Engagement</h4>
          </div>
          <p className="text-sm text-[#000000]/70 font-medium relative z-10">
            Thursday is your most active day with <span className="font-semibold text-[#0068B1] drop-shadow-sm">45 actions</span>.
          </p>
        </div>

        <div className="relative backdrop-blur-2xl bg-gradient-to-br from-amber-500/15 to-amber-500/5 rounded-2xl border border-white/60 shadow-[0_4px_16px_rgba(245,158,11,0.12),inset_0_1px_1px_rgba(255,255,255,0.9)] p-6 overflow-hidden hover:shadow-[0_6px_20px_rgba(245,158,11,0.2)] transition-all group">
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-2 mb-3 relative z-10">
            <div className="w-8 h-8 rounded-lg backdrop-blur-sm bg-amber-500/20 flex items-center justify-center border border-white/40 shadow-md">
              <Users className="w-4 h-4 text-amber-600 drop-shadow-sm" />
            </div>
            <h4 className="font-semibold text-[#000000] drop-shadow-sm">Team Balance</h4>
          </div>
          <p className="text-sm text-[#000000]/70 font-medium relative z-10">
            Viewer roles dominate at <span className="font-semibold text-amber-600 drop-shadow-sm">50%</span>. Consider promoting active users.
          </p>
        </div>
      </div>
    </div>
  );
}
