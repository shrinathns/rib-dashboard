import { User } from '../types/user';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    role: 'admin',
    status: 'active',
    lastActive: '2026-04-06T10:30:00'
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.chen@company.com',
    role: 'editor',
    status: 'active',
    lastActive: '2026-04-06T09:15:00'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@company.com',
    role: 'viewer',
    status: 'pending',
    lastActive: 'Never'
  },
  {
    id: '4',
    name: 'James Wilson',
    email: 'james.wilson@company.com',
    role: 'editor',
    status: 'active',
    lastActive: '2026-04-05T16:45:00'
  },
  {
    id: '5',
    name: 'Sophia Martinez',
    email: 'sophia.martinez@company.com',
    role: 'viewer',
    status: 'inactive',
    lastActive: '2026-03-20T14:20:00'
  },
  {
    id: '6',
    name: 'David Kim',
    email: 'david.kim@company.com',
    role: 'admin',
    status: 'active',
    lastActive: '2026-04-06T11:00:00'
  },
  {
    id: '7',
    name: 'Olivia Brown',
    email: 'olivia.brown@company.com',
    role: 'viewer',
    status: 'pending',
    lastActive: 'Never'
  },
  {
    id: '8',
    name: 'Robert Taylor',
    email: 'robert.taylor@company.com',
    role: 'editor',
    status: 'inactive',
    lastActive: '2026-02-15T10:30:00'
  }
];
