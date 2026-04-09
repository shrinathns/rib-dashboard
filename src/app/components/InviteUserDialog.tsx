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
import { UserRole } from '../types/user';
import { Mail, User, Shield, CheckCircle, AlertCircle, Info } from 'lucide-react';

interface InviteUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onInvite: (name: string, email: string, role: UserRole) => void;
}

export function InviteUserDialog({ open, onOpenChange, onInvite }: InviteUserDialogProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('viewer');
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [nameValid, setNameValid] = useState(false);
  const [emailValid, setEmailValid] = useState(false);
  const [touched, setTouched] = useState({ name: false, email: false });

  const roleDescriptions = {
    admin: 'Full system access including user management, settings, and all features',
    editor: 'Can create, edit, and manage content but cannot modify system settings',
    viewer: 'Read-only access to view content and reports without editing capabilities',
  };

  useEffect(() => {
    if (touched.name) {
      if (!name.trim()) {
        setNameError('Name is required');
        setNameValid(false);
      } else if (name.trim().length < 2) {
        setNameError('Name must be at least 2 characters');
        setNameValid(false);
      } else if (name.trim().length > 50) {
        setNameError('Name must be less than 50 characters');
        setNameValid(false);
      } else {
        setNameError('');
        setNameValid(true);
      }
    }
  }, [name, touched.name]);

  useEffect(() => {
    if (touched.email) {
      if (!email.trim()) {
        setEmailError('Email is required');
        setEmailValid(false);
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setEmailError('Please enter a valid email address');
        setEmailValid(false);
      } else {
        setEmailError('');
        setEmailValid(true);
      }
    }
  }, [email, touched.email]);

  const handleNameBlur = () => {
    setTouched({ ...touched, name: true });
  };

  const handleEmailBlur = () => {
    setTouched({ ...touched, email: true });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setTouched({ name: true, email: true });

    if (!name.trim() || name.trim().length < 2 || name.trim().length > 50) {
      return;
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return;
    }

    onInvite(name, email, role);
    setName('');
    setEmail('');
    setRole('viewer');
    setTouched({ name: false, email: false });
    setNameValid(false);
    setEmailValid(false);
  };

  const isFormValid = nameValid && emailValid;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[560px] backdrop-blur-xl bg-white/95 border-white/40 shadow-[0_16px_48px_rgba(0,104,177,0.2)]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-2xl text-[#000000] flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0068B1] to-[#54B8E8] flex items-center justify-center">
                <Mail className="w-5 h-5 text-white" />
              </div>
              Invite New User
            </DialogTitle>
            <DialogDescription className="text-[#0068B1]/70 pt-2">
              Send an invitation to a new team member. They'll receive an email with instructions to join your workspace.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-6">
            <div className="grid gap-2.5">
              <Label htmlFor="name" className="text-[#000000] font-medium flex items-center gap-2">
                <User className="w-4 h-4 text-[#0068B1]" />
                Full Name
                <span className="text-rose-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={handleNameBlur}
                  placeholder="e.g., Sarah Johnson"
                  maxLength={50}
                  className={`h-11 bg-white/80 backdrop-blur-sm border-[#54B8E8]/30 rounded-lg focus:border-[#0068B1] focus:ring-2 focus:ring-[#0068B1]/20 pr-10 ${
                    touched.name && nameError ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20' : ''
                  } ${touched.name && nameValid ? 'border-[#43b02a] focus:border-[#43b02a] focus:ring-[#43b02a]/20' : ''}`}
                />
                {touched.name && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {nameValid ? (
                      <CheckCircle className="w-5 h-5 text-[#43b02a]" />
                    ) : nameError ? (
                      <AlertCircle className="w-5 h-5 text-rose-500" />
                    ) : null}
                  </div>
                )}
              </div>
              <div className="flex items-start justify-between gap-2">
                {touched.name && nameError ? (
                  <p className="text-xs text-rose-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {nameError}
                  </p>
                ) : (
                  <p className="text-xs text-[#0068B1]/60">Enter the user's full legal name</p>
                )}
                <span className="text-xs text-[#0068B1]/60 whitespace-nowrap">
                  {name.length}/50
                </span>
              </div>
            </div>

            <div className="grid gap-2.5">
              <Label htmlFor="email" className="text-[#000000] font-medium flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#0068B1]" />
                Email Address
                <span className="text-rose-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={handleEmailBlur}
                  placeholder="sarah.johnson@company.com"
                  className={`h-11 bg-white/80 backdrop-blur-sm border-[#54B8E8]/30 rounded-lg focus:border-[#0068B1] focus:ring-2 focus:ring-[#0068B1]/20 pr-10 ${
                    touched.email && emailError ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20' : ''
                  } ${touched.email && emailValid ? 'border-[#43b02a] focus:border-[#43b02a] focus:ring-[#43b02a]/20' : ''}`}
                />
                {touched.email && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {emailValid ? (
                      <CheckCircle className="w-5 h-5 text-[#43b02a]" />
                    ) : emailError ? (
                      <AlertCircle className="w-5 h-5 text-rose-500" />
                    ) : null}
                  </div>
                )}
              </div>
              {touched.email && emailError ? (
                <p className="text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {emailError}
                </p>
              ) : (
                <p className="text-xs text-[#0068B1]/60">Invitation will be sent to this email address</p>
              )}
            </div>

            <div className="grid gap-2.5">
              <Label htmlFor="role" className="text-[#000000] font-medium flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#0068B1]" />
                Access Role
                <span className="text-rose-500">*</span>
              </Label>
              <Select value={role} onValueChange={(value) => setRole(value as UserRole)}>
                <SelectTrigger id="role" className="h-11 bg-white/80 backdrop-blur-sm border-[#54B8E8]/30 rounded-lg">
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent className="backdrop-blur-xl bg-white/95 border-white/40">
                  <SelectItem value="admin" className="cursor-pointer">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#0068B1]" />
                      <span className="font-medium">Admin</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="editor" className="cursor-pointer">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#54B8E8]" />
                      <span className="font-medium">Editor</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="viewer" className="cursor-pointer">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#43b02a]" />
                      <span className="font-medium">Viewer</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              <div className="p-3 rounded-lg bg-[#0068B1]/5 border border-[#0068B1]/10">
                <p className="text-xs text-[#0068B1]/80 flex items-start gap-2">
                  <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                  <span>{roleDescriptions[role]}</span>
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gradient-to-br from-[#54B8E8]/10 to-[#0068B1]/5 border border-[#54B8E8]/20">
              <p className="text-xs text-[#000000]/70 leading-relaxed">
                The user will receive an email invitation with a secure link to create their account. The invitation expires in 7 days.
              </p>
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onOpenChange(false);
                setName('');
                setEmail('');
                setRole('viewer');
                setTouched({ name: false, email: false });
                setNameValid(false);
                setEmailValid(false);
              }}
              className="h-11 px-6 border-[#54B8E8]/30 hover:bg-[#0068B1]/5"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!isFormValid}
              className="h-11 px-6 bg-gradient-to-r from-[#0068B1] to-[#54B8E8] hover:from-[#0068B1]/90 hover:to-[#54B8E8]/90 text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Mail className="w-4 h-4 mr-2" />
              Send Invitation
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
