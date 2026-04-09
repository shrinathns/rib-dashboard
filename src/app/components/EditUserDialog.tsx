import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { User, UserRole } from '../types/user';
import { StatusBadge } from './StatusBadge';

interface EditUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: User | null;
  onUpdate: (userId: string, updates: Partial<User>) => void;
  onReactivate: (userId: string) => void;
}

export function EditUserDialog({ open, onOpenChange, user, onUpdate, onReactivate }: EditUserDialogProps) {
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('viewer');

  useEffect(() => {
    if (user) {
      setName(user.name);
      setRole(user.role);
    }
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
      onUpdate(user.id, { name, role });
    }
  };

  const handleReactivate = () => {
    if (user) {
      onReactivate(user.id);
    }
  };

  if (!user) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] backdrop-blur-xl bg-white/95 border-white/40 shadow-[0_16px_48px_rgba(0,104,177,0.2)]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-2xl text-[#000000]">Edit User</DialogTitle>
            <DialogDescription className="text-[#0068B1]/70">
              Update user details and manage permissions
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-5 py-6">
            <div className="grid gap-2">
              <Label className="text-[#000000] font-medium">Email Address</Label>
              <Input
                value={user.email}
                disabled
                className="h-11 bg-[#0068B1]/5 backdrop-blur-sm border-[#54B8E8]/20 text-[#000000]/60"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-name" className="text-[#000000] font-medium">Full Name</Label>
              <Input
                id="edit-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={user.status === 'inactive'}
                className="h-11 bg-white/80 backdrop-blur-sm border-[#54B8E8]/30 rounded-lg focus:border-[#0068B1] focus:ring-2 focus:ring-[#0068B1]/20 disabled:bg-[#0068B1]/5 disabled:text-[#000000]/60"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-role" className="text-[#000000] font-medium">Access Role</Label>
              <Select
                value={role}
                onValueChange={(value) => setRole(value as UserRole)}
                disabled={user.status === 'inactive'}
              >
                <SelectTrigger id="edit-role" className="h-11 bg-white/80 backdrop-blur-sm border-[#54B8E8]/30 rounded-lg disabled:bg-[#0068B1]/5">
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent className="backdrop-blur-xl bg-white/95 border-white/40">
                  <SelectItem value="admin">Admin - Full access</SelectItem>
                  <SelectItem value="editor">Editor - Edit access</SelectItem>
                  <SelectItem value="viewer">Viewer - Read only</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label className="text-[#000000] font-medium">Current Status</Label>
              <div>
                <StatusBadge status={user.status} />
              </div>
            </div>
            <div className="grid gap-2">
              <Label className="text-[#000000] font-medium">Last Active</Label>
              <p className="text-sm text-[#0068B1]/70 bg-[#0068B1]/5 px-3 py-2 rounded-lg">
                {user.lastActive === 'Never'
                  ? 'Never logged in'
                  : new Date(user.lastActive).toLocaleString()}
              </p>
            </div>
          </div>
          <DialogFooter className="gap-2">
            {user.status === 'inactive' ? (
              <>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  className="h-11 border-[#54B8E8]/30 hover:bg-[#0068B1]/5"
                >
                  Close
                </Button>
                <Button
                  type="button"
                  onClick={handleReactivate}
                  className="h-11 bg-gradient-to-r from-[#43b02a] to-[#43b02a]/80 hover:from-[#43b02a]/90 hover:to-[#43b02a]/70 text-white shadow-lg"
                >
                  Reactivate User
                </Button>
              </>
            ) : (
              <>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  className="h-11 border-[#54B8E8]/30 hover:bg-[#0068B1]/5"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="h-11 bg-gradient-to-r from-[#0068B1] to-[#54B8E8] hover:from-[#0068B1]/90 hover:to-[#54B8E8]/90 text-white shadow-lg"
                >
                  Save Changes
                </Button>
              </>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
