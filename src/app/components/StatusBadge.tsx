import { Badge } from './ui/badge';
import { UserStatus } from '../types/user';

interface StatusBadgeProps {
  status: UserStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const variants: Record<UserStatus, { label: string; className: string }> = {
    active: {
      label: 'Active',
      className: 'bg-[#43b02a]/10 text-[#43b02a] hover:bg-[#43b02a]/20 border border-[#43b02a]/30 shadow-sm'
    },
    pending: {
      label: 'Pending Invite',
      className: 'bg-amber-500/10 text-amber-600 hover:bg-amber-500/20 border border-amber-500/30 shadow-sm'
    },
    inactive: {
      label: 'Inactive',
      className: 'bg-rose-500/10 text-rose-600 hover:bg-rose-500/20 border border-rose-500/30 shadow-sm'
    }
  };

  const { label, className } = variants[status];

  return (
    <Badge variant="secondary" className={className}>
      {label}
    </Badge>
  );
}
