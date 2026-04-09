import { useState } from 'react';
import { Search, UserPlus, MoreVertical, Edit, UserX, Users, Shield, LayoutDashboard, X, Filter, Keyboard, Mail, Eye, Trash2, UserCog } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { StatusBadge } from './StatusBadge';
import { InviteUserDialog } from './InviteUserDialog';
import { EditUserDialog } from './EditUserDialog';
import { mockUsers } from '../data/mockUsers';
import { User, UserStatus, UserRole } from '../types/user';
import { toast } from 'sonner';
import ribLogo from '../../imports/RIB-Logo.svg';

interface UserManagementProps {
  onNavigateToDashboard: () => void;
}

export function UserManagement({ onNavigateToDashboard }: UserManagementProps) {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<UserStatus | 'all'>('all');
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(false);

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleInvite = async (name: string, email: string, role: UserRole) => {
    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      toast.error('A user with this email already exists');
      return;
    }

    setIsLoading(true);

    await new Promise(resolve => setTimeout(resolve, 800));

    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      role,
      status: 'pending',
      lastActive: 'Never',
    };

    setUsers([...users, newUser]);
    setInviteDialogOpen(false);
    setIsLoading(false);
    toast.success(`Invitation sent to ${email}`);
  };

  const handleSelectAll = () => {
    if (selectedUsers.size === filteredUsers.length) {
      setSelectedUsers(new Set());
    } else {
      setSelectedUsers(new Set(filteredUsers.map(u => u.id)));
    }
  };

  const handleSelectUser = (userId: string) => {
    const newSelected = new Set(selectedUsers);
    if (newSelected.has(userId)) {
      newSelected.delete(userId);
    } else {
      newSelected.add(userId);
    }
    setSelectedUsers(newSelected);
  };

  const handleBulkDeactivate = () => {
    setUsers(users.map(u =>
      selectedUsers.has(u.id) ? { ...u, status: 'inactive' as UserStatus } : u
    ));
    setSelectedUsers(new Set());
    toast.success(`${selectedUsers.size} users deactivated`);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
  };

  const hasActiveFilters = searchQuery !== '' || statusFilter !== 'all';

  const handleEditClick = (user: User) => {
    setSelectedUser(user);
    setEditDialogOpen(true);
  };

  const handleUpdate = (userId: string, updates: Partial<User>) => {
    setUsers(users.map((u) => (u.id === userId ? { ...u, ...updates } : u)));
    setEditDialogOpen(false);
    toast.success('User updated successfully');
  };

  const handleDeactivate = (userId: string) => {
    setUsers(
      users.map((u) =>
        u.id === userId ? { ...u, status: 'inactive' as UserStatus } : u
      )
    );
    toast.success('User deactivated');
  };

  const handleReactivate = (userId: string) => {
    setUsers(
      users.map((u) =>
        u.id === userId
          ? { ...u, status: 'active' as UserStatus, lastActive: new Date().toISOString() }
          : u
      )
    );
    setEditDialogOpen(false);
    toast.success('User reactivated successfully');
  };

  const getRoleDisplay = (role: UserRole) => {
    return role.charAt(0).toUpperCase() + role.slice(1);
  };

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

  return (
    <div className="w-full min-h-screen relative overflow-auto">
      <div className="max-w-[1440px] mx-auto p-6 space-y-6">
        {/* Glass morphism controls card */}
        <div className="backdrop-blur-xl bg-white/60 rounded-2xl border border-white/40 shadow-[0_8px_32px_rgba(0,104,177,0.12)] p-6">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto flex-1">
              {/* Search with glass effect */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#0068B1]/60 w-5 h-5 drop-shadow-sm" />
                <Input
                  placeholder="Search by name or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 bg-white/80 backdrop-blur-sm border-[#54B8E8]/30 rounded-xl shadow-sm focus:border-[#0068B1] focus:ring-2 focus:ring-[#0068B1]/20 transition-all"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 px-2 py-1 rounded-md bg-[#0068B1]/5 border border-[#0068B1]/10">
                  <Keyboard className="w-3 h-3 text-[#0068B1]/60" />
                  <span className="text-xs text-[#0068B1]/60">Ctrl+K</span>
                </div>
              </div>

              {/* Status Filter */}
              <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as UserStatus | 'all')}>
                <SelectTrigger className="w-full sm:w-[200px] h-12 backdrop-blur-xl bg-white/80 border-white/60 rounded-xl shadow-[0_2px_8px_rgba(0,104,177,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)] hover:shadow-[0_4px_12px_rgba(0,104,177,0.15)] transition-all px-[12px] py-[24px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent className="backdrop-blur-xl bg-white/95 border-white/40">
                  <SelectItem value="all">All Users</SelectItem>
                  <SelectItem value="active">Active Only</SelectItem>
                  <SelectItem value="pending">Pending Only</SelectItem>
                  <SelectItem value="inactive">Inactive Only</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Invite Button with gradient */}
            <Button
              onClick={() => setInviteDialogOpen(true)}
              className="w-full sm:w-auto h-12 px-6 bg-gradient-to-r from-[#0068B1] to-[#54B8E8] hover:from-[#0068B1]/90 hover:to-[#54B8E8]/90 text-white rounded-xl shadow-[0_4px_16px_rgba(0,104,177,0.3)] hover:shadow-[0_6px_20px_rgba(0,104,177,0.4)] transition-all"
            >
              <UserPlus className="w-5 h-5 mr-2" />
              Invite New User
            </Button>
          </div>

          {/* Active Filters Display */}
          {hasActiveFilters && (
            <div className="mt-4 flex items-center gap-2 flex-wrap">
              <span className="text-xs text-[#0068B1]/70 font-medium">Active filters:</span>
              {searchQuery && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0068B1]/10 border border-[#0068B1]/20 text-xs font-medium text-[#0068B1]">
                  Search: "{searchQuery}"
                  <button
                    onClick={() => setSearchQuery('')}
                    className="hover:bg-[#0068B1]/20 rounded p-0.5 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              )}
              {statusFilter !== 'all' && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#54B8E8]/10 border border-[#54B8E8]/20 text-xs font-medium text-[#54B8E8]">
                  Status: {statusFilter.charAt(0).toUpperCase() + statusFilter.slice(1)}
                  <button
                    onClick={() => setStatusFilter('all')}
                    className="hover:bg-[#54B8E8]/20 rounded p-0.5 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              )}
              <button
                onClick={clearFilters}
                className="text-xs text-[#0068B1] hover:text-[#0068B1]/80 underline underline-offset-2"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Bulk Actions */}
          {selectedUsers.size > 0 && (
            <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-[#0068B1]/10 to-[#54B8E8]/10 border border-[#0068B1]/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#0068B1] text-white flex items-center justify-center text-sm font-bold">
                    {selectedUsers.size}
                  </div>
                  <span className="text-sm font-medium text-[#000000]">
                    {selectedUsers.size} user{selectedUsers.size !== 1 ? 's' : ''} selected
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    onClick={handleBulkDeactivate}
                    variant="outline"
                    size="sm"
                    className="h-9 border-rose-500/30 text-rose-600 hover:bg-rose-50"
                  >
                    <UserX className="w-4 h-4 mr-2" />
                    Deactivate Selected
                  </Button>
                  <Button
                    onClick={() => setSelectedUsers(new Set())}
                    variant="ghost"
                    size="sm"
                    className="h-9"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Clear
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Users Table with glass effect */}
        {filteredUsers.length === 0 ? (
          <div className="backdrop-blur-xl bg-white/60 rounded-2xl border border-white/40 shadow-[0_8px_32px_rgba(0,104,177,0.12)] p-16 text-center">
            <div className="max-w-md mx-auto">
              <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-[#54B8E8]/20 to-[#0068B1]/10 mb-6">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#0068B1]/20 to-[#54B8E8]/20 animate-pulse" />
                {searchQuery || statusFilter !== 'all' ? (
                  <Search className="w-12 h-12 text-[#0068B1] relative z-10" />
                ) : (
                  <UserPlus className="w-12 h-12 text-[#0068B1] relative z-10" />
                )}
              </div>
              <h3 className="text-2xl font-semibold text-[#000000] mb-3">
                {searchQuery || statusFilter !== 'all' ? 'No users found' : 'Build your team'}
              </h3>
              <p className="text-[#0068B1]/70 mb-8 leading-relaxed">
                {searchQuery || statusFilter !== 'all'
                  ? 'We couldn\'t find any users matching your search criteria. Try adjusting your filters or search terms.'
                  : 'Start collaborating by inviting your first team member. They\'ll receive an email invitation to join your workspace.'}
              </p>
              {!searchQuery && statusFilter === 'all' && (
                <div className="space-y-4">
                  <Button
                    onClick={() => setInviteDialogOpen(true)}
                    className="bg-gradient-to-r from-[#0068B1] to-[#54B8E8] hover:from-[#0068B1]/90 hover:to-[#54B8E8]/90 text-white rounded-xl shadow-lg h-12 px-8"
                  >
                    <UserPlus className="w-5 h-5 mr-2" />
                    Invite Your First User
                  </Button>
                  <p className="text-xs text-[#0068B1]/50">
                    You can also bulk import users from a CSV file
                  </p>
                </div>
              )}
              {(searchQuery || statusFilter !== 'all') && (
                <Button
                  onClick={clearFilters}
                  variant="outline"
                  className="border-[#54B8E8]/30 hover:bg-[#0068B1]/5"
                >
                  Clear Filters
                </Button>
              )}
            </div>
          </div>
        ) : (
          <div className="backdrop-blur-xl bg-white/60 rounded-2xl border border-white/40 shadow-[0_8px_32px_rgba(0,104,177,0.12)] overflow-hidden">
            {isLoading ? (
              <div className="p-12 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#0068B1] to-[#54B8E8] mb-4 animate-pulse">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <p className="text-sm text-[#0068B1]/70">Loading users...</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="bg-gradient-to-r from-[#0068B1]/5 to-[#54B8E8]/5 border-b border-[#54B8E8]/20 hover:bg-gradient-to-r">
                    <TableHead className="w-12 pl-6">
                      <input
                        type="checkbox"
                        checked={selectedUsers.size === filteredUsers.length && filteredUsers.length > 0}
                        onChange={handleSelectAll}
                        className="w-4 h-4 rounded border-[#54B8E8]/30 text-[#0068B1] focus:ring-[#0068B1] focus:ring-2 cursor-pointer"
                      />
                    </TableHead>
                    <TableHead className="text-[#000000] font-semibold">Name</TableHead>
                    <TableHead className="text-[#000000] font-semibold">Email</TableHead>
                    <TableHead className="text-[#000000] font-semibold">Role</TableHead>
                    <TableHead className="text-[#000000] font-semibold">Status</TableHead>
                    <TableHead className="text-[#000000] font-semibold">Last Active</TableHead>
                    <TableHead className="text-right text-[#000000] font-semibold pr-8">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user, index) => (
                    <TableRow
                      key={user.id}
                      className="border-b border-[#54B8E8]/10 hover:bg-white/60 transition-all group"
                    >
                      <TableCell className="pl-6">
                        <input
                          type="checkbox"
                          checked={selectedUsers.has(user.id)}
                          onChange={() => handleSelectUser(user.id)}
                          className="w-4 h-4 rounded border-[#54B8E8]/30 text-[#0068B1] focus:ring-[#0068B1] focus:ring-2 cursor-pointer"
                        />
                      </TableCell>
                      <TableCell className="font-medium text-[#000000]">{user.name}</TableCell>
                    <TableCell className="text-[#0068B1]/80">{user.email}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#0068B1]/10 text-[#0068B1] border border-[#0068B1]/20">
                        {getRoleDisplay(user.role)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={user.status} />
                    </TableCell>
                    <TableCell className="text-[#000000]/60">
                      {formatLastActive(user.lastActive)}
                    </TableCell>
                    <TableCell className="text-right pr-8">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-9 w-9 p-0 hover:bg-[#0068B1]/10 hover:text-[#0068B1] rounded-lg transition-all group-hover:shadow-sm"
                          >
                            <MoreVertical className="w-5 h-5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56 backdrop-blur-2xl bg-gradient-to-br from-white/95 via-white/90 to-white/80 border-white/70 shadow-[0_8px_32px_rgba(0,104,177,0.25),inset_0_1px_1px_rgba(255,255,255,0.9)] rounded-xl p-2">
                          <div className="px-3 py-2 mb-2 border-b border-[#0068B1]/10">
                            <p className="text-xs font-semibold text-[#000000] drop-shadow-sm">User Actions</p>
                            <p className="text-xs text-[#0068B1]/60 font-medium">{user.email}</p>
                          </div>

                          <DropdownMenuItem
                            onClick={() => {
                              toast.info(`Viewing profile for ${user.name}`);
                            }}
                            onSelect={(e) => e.preventDefault()}
                            className="cursor-pointer rounded-lg hover:bg-[#0068B1]/10 hover:text-[#0068B1] transition-all group mb-1"
                          >
                            <Eye className="w-4 h-4 mr-2 group-hover:drop-shadow-sm" />
                            View Profile
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() => handleEditClick(user)}
                            onSelect={(e) => e.preventDefault()}
                            className="cursor-pointer rounded-lg hover:bg-[#0068B1]/10 hover:text-[#0068B1] transition-all group mb-1"
                          >
                            <Edit className="w-4 h-4 mr-2 group-hover:drop-shadow-sm" />
                            Edit User
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() => {
                              toast.success(`Email sent to ${user.email}`);
                            }}
                            onSelect={(e) => e.preventDefault()}
                            className="cursor-pointer rounded-lg hover:bg-[#54B8E8]/10 hover:text-[#54B8E8] transition-all group mb-1"
                          >
                            <Mail className="w-4 h-4 mr-2 group-hover:drop-shadow-sm" />
                            Send Email
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() => {
                              toast.info(`Managing permissions for ${user.name}`);
                            }}
                            onSelect={(e) => e.preventDefault()}
                            className="cursor-pointer rounded-lg hover:bg-amber-500/10 hover:text-amber-600 transition-all group mb-1"
                          >
                            <UserCog className="w-4 h-4 mr-2 group-hover:drop-shadow-sm" />
                            Manage Permissions
                          </DropdownMenuItem>

                          <div className="my-2 h-px bg-[#0068B1]/10" />

                          {user.status !== 'inactive' ? (
                            <DropdownMenuItem
                              onClick={() => handleDeactivate(user.id)}
                              className="cursor-pointer rounded-lg hover:bg-rose-50 text-rose-600 transition-all group mb-1"
                            >
                              <UserX className="w-4 h-4 mr-2 group-hover:drop-shadow-sm" />
                              Deactivate User
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem
                              onClick={() => handleReactivate(user.id)}
                              className="cursor-pointer rounded-lg hover:bg-[#43b02a]/10 text-[#43b02a] transition-all group mb-1"
                            >
                              <Shield className="w-4 h-4 mr-2 group-hover:drop-shadow-sm" />
                              Reactivate User
                            </DropdownMenuItem>
                          )}

                          <DropdownMenuItem
                            onClick={() => {
                              if (confirm(`Are you sure you want to delete ${user.name}? This action cannot be undone.`)) {
                                setUsers(users.filter(u => u.id !== user.id));
                                toast.success(`${user.name} has been deleted`);
                              }
                            }}
                            className="cursor-pointer rounded-lg hover:bg-rose-50 text-rose-600 transition-all group"
                          >
                            <Trash2 className="w-4 h-4 mr-2 group-hover:drop-shadow-sm" />
                            Delete User
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        )}

        {/* Results count with glass effect */}
        {filteredUsers.length > 0 && (
          <div className="flex items-center justify-between backdrop-blur-sm bg-white/40 rounded-xl px-4 py-3 border border-white/30">
            <p className="text-sm text-[#0068B1]/80 font-medium">
              Showing {filteredUsers.length} of {users.length} users
            </p>
            <div className="flex gap-2">
              <span className="px-3 py-1 rounded-full text-xs bg-[#43b02a]/10 text-[#43b02a] border border-[#43b02a]/20">
                {users.filter(u => u.status === 'active').length} Active
              </span>
              <span className="px-3 py-1 rounded-full text-xs bg-amber-500/10 text-amber-600 border border-amber-500/20">
                {users.filter(u => u.status === 'pending').length} Pending
              </span>
              <span className="px-3 py-1 rounded-full text-xs bg-rose-500/10 text-rose-600 border border-rose-500/20">
                {users.filter(u => u.status === 'inactive').length} Inactive
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Dialogs */}
      <InviteUserDialog
        open={inviteDialogOpen}
        onOpenChange={setInviteDialogOpen}
        onInvite={handleInvite}
      />
      <EditUserDialog
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        user={selectedUser}
        onUpdate={handleUpdate}
        onReactivate={handleReactivate}
      />
    </div>
  );
}
