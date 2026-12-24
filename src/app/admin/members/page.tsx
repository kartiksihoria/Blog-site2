'use client';

import { useState, useEffect } from 'react';
import { Search, Edit, Eye, EyeOff, Shield, ShieldAlert, User, MoreVertical, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'member' | 'admin';
  status: 'active' | 'inactive' | 'pending';
  profileFor: string;
  gender: string;
  age: number;
  location: string;
  religion: string;
  community: string;
  createdAt: string;
  lastLogin: string;
  isVerified: boolean;
  profileComplete: number;
}

const mockMembers: Member[] = [
  {
    id: 'MEM-001',
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+91 98765 43210',
    role: 'member',
    status: 'active',
    profileFor: 'self',
    gender: 'female',
    age: 28,
    location: 'Bangalore, Karnataka',
    religion: 'Hindu',
    community: 'Brahmin',
    createdAt: '2024-01-15',
    lastLogin: '2024-04-20',
    isVerified: true,
    profileComplete: 85,
  },
  {
    id: 'MEM-002',
    name: 'Rahul Patel',
    email: 'rahul.patel@email.com',
    phone: '+91 98765 43211',
    role: 'member',
    status: 'active',
    profileFor: 'self',
    gender: 'male',
    age: 30,
    location: 'Ahmedabad, Gujarat',
    religion: 'Hindu',
    community: 'Patel',
    createdAt: '2024-02-10',
    lastLogin: '2024-04-21',
    isVerified: true,
    profileComplete: 92,
  },
  {
    id: 'MEM-003',
    name: 'Anjali Singh',
    email: 'anjali.singh@email.com',
    phone: '+91 98765 43212',
    role: 'member',
    status: 'inactive',
    profileFor: 'daughter',
    gender: 'female',
    age: 26,
    location: 'Delhi, NCR',
    religion: 'Hindu',
    community: 'Rajput',
    createdAt: '2024-03-05',
    lastLogin: '2024-04-10',
    isVerified: false,
    profileComplete: 60,
  },
  {
    id: 'MEM-004',
    name: 'Vikram Reddy',
    email: 'vikram.reddy@email.com',
    phone: '+91 98765 43213',
    role: 'member',
    status: 'pending',
    profileFor: 'self',
    gender: 'male',
    age: 32,
    location: 'Hyderabad, Telangana',
    religion: 'Hindu',
    community: 'Reddy',
    createdAt: '2024-04-01',
    lastLogin: 'Never',
    isVerified: false,
    profileComplete: 45,
  },
  {
    id: 'MEM-005',
    name: 'Fatima Khan',
    email: 'fatima.khan@email.com',
    phone: '+91 98765 43214',
    role: 'member',
    status: 'active',
    profileFor: 'self',
    gender: 'female',
    age: 27,
    location: 'Mumbai, Maharashtra',
    religion: 'Muslim',
    community: 'Sunni',
    createdAt: '2024-02-20',
    lastLogin: '2024-04-22',
    isVerified: true,
    profileComplete: 78,
  },
  {
    id: 'MEM-006',
    name: 'Arjun Nair',
    email: 'arjun.nair@email.com',
    phone: '+91 98765 43215',
    role: 'member',
    status: 'active',
    profileFor: 'self',
    gender: 'male',
    age: 29,
    location: 'Kochi, Kerala',
    religion: 'Hindu',
    community: 'Nair',
    createdAt: '2024-03-15',
    lastLogin: '2024-04-21',
    isVerified: false,
    profileComplete: 88,
  },
  {
    id: 'ADM-001',
    name: 'Super Admin',
    email: 'admin@communitymatrimony.com',
    phone: '+91 99999 99999',
    role: 'admin',
    status: 'active',
    profileFor: 'self',
    gender: 'male',
    age: 35,
    location: 'Bangalore, Karnataka',
    religion: 'Hindu',
    community: 'Brahmin',
    createdAt: '2023-01-01',
    lastLogin: '2024-04-22',
    isVerified: true,
    profileComplete: 100,
  },
];

const statusLabels: Record<string, string> = {
  active: 'Active',
  inactive: 'Inactive',
  pending: 'Pending Verification',
};

const statusColors: Record<string, string> = {
  active: 'bg-green-500/15 text-green-400 border-green-500/30',
  inactive: 'bg-red-500/15 text-red-400 border-red-500/30',
  pending: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
};

export default function AdminMembersPage() {
  const [members, setMembers] = useState<Member[]>(mockMembers);
  const [filteredMembers, setFilteredMembers] = useState<Member[]>(mockMembers);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive' | 'pending'>('all');
  const [roleFilter, setRoleFilter] = useState<'all' | 'member' | 'admin'>('all');
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [viewingMember, setViewingMember] = useState<Member | null>(null);
  const [showPassword, setShowPassword] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let result = members;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (m) =>
          m.name.toLowerCase().includes(query) ||
          m.email.toLowerCase().includes(query) ||
          m.id.toLowerCase().includes(query) ||
          m.phone.includes(query)
      );
    }

    if (statusFilter !== 'all') {
      result = result.filter((m) => m.status === statusFilter);
    }

    if (roleFilter !== 'all') {
      result = result.filter((m) => m.role === roleFilter);
    }

    setFilteredMembers(result);
  }, [members, searchQuery, statusFilter, roleFilter]);

  const toggleStatus = (member: Member) => {
    const newStatus = member.status === 'active' ? 'inactive' : 'active';
    setMembers((prev) =>
      prev.map((m) =>
        m.id === member.id ? { ...m, status: newStatus } : m
      )
    );
  };

  const handleEdit = (member: Member) => {
    setEditingMember({ ...member });
  };

  const handleView = (member: Member) => {
    setViewingMember(member);
  };

  const saveEdit = () => {
    if (!editingMember) return;
    setMembers((prev) =>
      prev.map((m) => (m.id === editingMember.id ? editingMember : m))
    );
    setEditingMember(null);
  };

  const cancelEdit = () => {
    setEditingMember(null);
  };

  const getStatusBadge = (status: Member['status']) => (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border',
        statusColors[status]
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {statusLabels[status]}
    </span>
  );

  const getRoleBadge = (role: Member['role']) => (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium',
        role === 'admin'
          ? 'bg-[var(--accent)]/15 text-[var(--accent)] border border-[var(--accent)]/30'
          : 'bg-[var(--muted-foreground)]/15 text-[var(--muted-foreground)] border border-[var(--muted-foreground)]/30'
      )}
    >
      {role === 'admin' ? <Shield className="w-3 h-3" /> : <User className="w-3 h-3" />}
      {role === 'admin' ? 'Admin' : 'Member'}
    </span>
  );

  return (
    <div className="min-h-screen bg-[var(--dark)] text-[var(--light)]">
      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-light tracking-tight text-[var(--light)] mb-1">Member Management</h1>
            <p className="text-sm text-[var(--muted-foreground)]">View, edit, and manage all registered users</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-[var(--muted-foreground)]">
              {filteredMembers.length} of {members.length} members
            </span>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="glass-card rounded-xl p-5 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted-foreground)]" />
              <input
                type="text"
                placeholder="Search by name, email, ID, phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[var(--dark-elevated)] border border-[var(--border)] text-[var(--light)] placeholder-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              />
            </div>
            <div className="flex gap-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
                className="px-4 py-2.5 rounded-lg bg-[var(--dark-elevated)] border border-[var(--border)] text-[var(--light)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] min-w-[180px]"
              >
                <option value="all">All Statuses</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
              </select>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value as typeof roleFilter)}
                className="px-4 py-2.5 rounded-lg bg-[var(--dark-elevated)] border border-[var(--border)] text-[var(--light)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] min-w-[160px]"
              >
                <option value="all">All Roles</option>
                <option value="member">Member</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>
        </div>

        {/* Members Table */}
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--dark-elevated)]/50">
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide-mono text-[var(--muted-foreground)]">Member</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide-mono text-[var(--muted-foreground)] hidden md:table-cell">Contact</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide-mono text-[var(--muted-foreground)] hidden lg:table-cell">Profile</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide-mono text-[var(--muted-foreground)]">Role</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide-mono text-[var(--muted-foreground)]">Status</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide-mono text-[var(--muted-foreground)] hidden sm:table-cell">Activity</th>
                  <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide-mono text-[var(--muted-foreground)]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {filteredMembers.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-12 text-center text-[var(--muted-foreground)]">
                      No members found matching your criteria
                    </td>
                  </tr>
                ) : (
                  filteredMembers.map((member) => (
                    <tr
                      key={member.id}
                      className={cn(
                        'hover:bg-[var(--dark-muted)]/50 transition-colors',
                        editingMember?.id === member.id && 'bg-[var(--accent)]/5'
                      )}
                    >
                      {/* Member Info */}
                      <td className="px-5 py-4">
                        {editingMember?.id === member.id ? (
                          <div className="space-y-2">
                            <input
                              type="text"
                              value={editingMember.name}
                              onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })}
                              className="w-full px-3 py-2 rounded bg-[var(--dark-elevated)] border border-[var(--border)] text-[var(--light)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                            />
                            <input
                              type="email"
                              value={editingMember.email}
                              onChange={(e) => setEditingMember({ ...editingMember, email: e.target.value })}
                              className="w-full px-3 py-2 rounded bg-[var(--dark-elevated)] border border-[var(--border)] text-[var(--light)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                            />
                            <div className="flex gap-2">
                              <button
                                onClick={saveEdit}
                                className="flex-1 px-3 py-2 text-xs rounded bg-[var(--accent)] text-[var(--dark)] font-medium hover:bg-[var(--accent-muted)]"
                              >
                                Save
                              </button>
                              <button
                                onClick={cancelEdit}
                                className="flex-1 px-3 py-2 text-xs rounded border border-[var(--border)] text-[var(--muted-foreground)] hover:bg-[var(--dark-elevated)]"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div>
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-pink-500 flex items-center justify-center text-white font-medium">
                                {member.name.charAt(0)}
                              </div>
                              <div>
                                <p className="font-medium text-[var(--light)]">{member.name}</p>
                                <p className="text-xs text-[var(--muted-foreground)]">{member.id}</p>
                              </div>
                            </div>
                            {member.role === 'admin' && (
                              <span className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 text-xs bg-[var(--accent)]/15 text-[var(--accent)] rounded-full">
                                <Shield className="w-3 h-3" /> Administrator
                              </span>
                            )}
                          </div>
                        )}
                      </td>

                      {/* Contact */}
                      <td className="px-5 py-4 hidden md:table-cell">
                        {editingMember?.id === member.id ? (
                          <div className="space-y-2">
                            <input
                              type="tel"
                              value={editingMember.phone}
                              onChange={(e) => setEditingMember({ ...editingMember, phone: e.target.value })}
                              className="w-full px-3 py-2 rounded bg-[var(--dark-elevated)] border border-[var(--border)] text-[var(--light)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                            />
                            <div className="flex gap-2">
                              <label className="flex items-center gap-1.5 text-sm">
                                <input
                                  type="checkbox"
                                  checked={editingMember.isVerified}
                                  onChange={(e) => setEditingMember({ ...editingMember, isVerified: e.target.checked })}
                                  className="w-4 h-4 rounded border-[var(--border)] text-[var(--accent)] focus:ring-[var(--accent)]"
                                />
                                Verified
                              </label>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5 text-sm text-[var(--muted-foreground)]">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                              </svg>
                              {member.email}
                            </div>
                            <div className="flex items-center gap-1.5 text-sm text-[var(--muted-foreground)]">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                              </svg>
                              {member.phone}
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                              {member.isVerified ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs bg-green-500/15 text-green-400 rounded-full">
                                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                  </svg>
                                  Verified
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs bg-red-500/15 text-red-400 rounded-full">
                                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                  </svg>
                                  Not Verified
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </td>

                      {/* Profile Info */}
                      <td className="px-5 py-4 hidden lg:table-cell">
                        {editingMember?.id === member.id ? (
                          <div className="space-y-2">
                            <select
                              value={editingMember.profileFor}
                              onChange={(e) => setEditingMember({ ...editingMember, profileFor: e.target.value })}
                              className="w-full px-3 py-2 rounded bg-[var(--dark-elevated)] border border-[var(--border)] text-[var(--light)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                            >
                              <option value="self">Self</option>
                              <option value="son">Son</option>
                              <option value="daughter">Daughter</option>
                              <option value="brother">Brother</option>
                              <option value="sister">Sister</option>
                              <option value="relative">Relative/Friend</option>
                            </select>
                            <div className="grid grid-cols-2 gap-2">
                              <select
                                value={editingMember.gender}
                                onChange={(e) => setEditingMember({ ...editingMember, gender: e.target.value })}
                                className="px-3 py-2 rounded bg-[var(--dark-elevated)] border border-[var(--border)] text-[var(--light)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                              >
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                              </select>
                              <input
                                type="number"
                                value={editingMember.age}
                                onChange={(e) => setEditingMember({ ...editingMember, age: parseInt(e.target.value) })}
                                className="px-3 py-2 rounded bg-[var(--dark-elevated)] border border-[var(--border)] text-[var(--light)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                                min="18"
                                max="100"
                              />
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-1 text-sm">
                            <div className="flex items-center gap-1.5 text-[var(--muted-foreground)]">
                              <span className="px-2 py-0.5 text-xs bg-[var(--dark-muted)] rounded">{member.profileFor}</span>
                              <span className="px-2 py-0.5 text-xs bg-[var(--dark-muted)] rounded capitalize">{member.gender}</span>
                              <span className="text-[var(--light)]">{member.age} yrs</span>
                            </div>
                            <p className="text-[var(--muted-foreground)] flex items-center gap-1.5">
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              {member.location}
                            </p>
                            <p className="text-[var(--muted-foreground)] flex items-center gap-1.5">
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21a9 9 0 01-9-9h9v9z" />
                              </svg>
                              {member.religion} · {member.community}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <div className="flex-1 h-2 bg-[var(--border)] rounded overflow-hidden">
                                <div
                                  className="h-full bg-[var(--accent)] rounded"
                                  style={{ width: `${member.profileComplete}%` }}
                                />
                              </div>
                              <span className="text-xs text-[var(--muted-foreground)] w-12 text-right">{member.profileComplete}%</span>
                            </div>
                          </div>
                        )}
                      </td>

                      {/* Role */}
                      <td className="px-5 py-4">
                        {editingMember?.id === member.id ? (
                          <select
                            value={editingMember.role}
                            onChange={(e) => setEditingMember({ ...editingMember, role: e.target.value as 'member' | 'admin' })}
                            className="px-3 py-2 rounded bg-[var(--dark-elevated)] border border-[var(--border)] text-[var(--light)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                          >
                            <option value="member">Member</option>
                            <option value="admin">Admin</option>
                          </select>
                        ) : (
                          getRoleBadge(member.role)
                        )}
                      </td>

                      {/* Status */}
                      <td className="px-5 py-4">
                        {editingMember?.id === member.id ? (
                          <select
                            value={editingMember.status}
                            onChange={(e) => setEditingMember({ ...editingMember, status: e.target.value as 'active' | 'inactive' | 'pending' })}
                            className="px-3 py-2 rounded bg-[var(--dark-elevated)] border border-[var(--border)] text-[var(--light)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                          >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="pending">Pending</option>
                          </select>
                        ) : (
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => toggleStatus(member)}
                              className="relative"
                            >
                              {getStatusBadge(member.status)}
                            </button>
                            <button
                              onClick={() => toggleStatus(member)}
                              className="text-[var(--muted-foreground)] hover:text-[var(--accent)] text-xs"
                              title={member.status === 'active' ? 'Deactivate' : 'Activate'}
                            >
                              {member.status === 'active' ? 'Deactivate' : 'Activate'}
                            </button>
                          </div>
                        )}
                      </td>

                      {/* Activity */}
                      <td className="px-5 py-4 hidden sm:table-cell text-sm text-[var(--muted-foreground)]">
                        <div>Joined: {member.createdAt}</div>
                        <div>Last login: {member.lastLogin}</div>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4 text-right">
                        {editingMember?.id === member.id ? (
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={saveEdit}
                              className="px-3 py-1.5 text-xs rounded bg-[var(--accent)] text-[var(--dark)] font-medium hover:bg-[var(--accent-muted)]"
                            >
                              Save
                            </button>
                            <button
                              onClick={cancelEdit}
                              className="px-3 py-1.5 text-xs rounded border border-[var(--border)] text-[var(--muted-foreground)] hover:bg-[var(--dark-elevated)]"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleView(member)}
                              className="p-2 rounded-lg text-[var(--muted-foreground)] hover:text-[var(--light)] hover:bg-[var(--dark-elevated)] transition-colors"
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleEdit(member)}
                              className="p-2 rounded-lg text-[var(--muted-foreground)] hover:text-[var(--light)] hover:bg-[var(--dark-elevated)] transition-colors"
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => toggleStatus(member)}
                              className={cn(
                                'p-2 rounded-lg transition-colors',
                                member.status === 'active'
                                  ? 'text-red-400 hover:text-red-300 hover:bg-red-500/10'
                                  : 'text-green-400 hover:text-green-300 hover:bg-green-500/10'
                              )}
                              title={member.status === 'active' ? 'Deactivate' : 'Activate'}
                            >
                              {member.status === 'active' ? (
                                <ShieldAlert className="w-4 h-4" />
                              ) : (
                                <Shield className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-5 py-4 border-t border-[var(--border)] flex items-center justify-between">
            <p className="text-sm text-[var(--muted-foreground)]">
              Showing {filteredMembers.length} of {members.length} members
            </p>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 rounded-lg border border-[var(--border)] text-[var(--muted-foreground)] hover:bg-[var(--dark-elevated)] disabled:opacity-50" disabled>
                Previous
              </button>
              <button className="w-8 h-8 rounded-lg bg-[var(--accent)] text-[var(--dark)] font-medium">1</button>
              <button className="w-8 h-8 rounded-lg border border-[var(--border)] text-[var(--muted-foreground)] hover:bg-[var(--dark-elevated)]">2</button>
              <span className="px-2 text-[var(--muted-foreground)]">...</span>
              <button className="w-8 h-8 rounded-lg border border-[var(--border)] text-[var(--muted-foreground)] hover:bg-[var(--dark-elevated)]">5</button>
              <button className="px-3 py-1.5 rounded-lg border border-[var(--border)] text-[var(--muted-foreground)] hover:bg-[var(--dark-elevated)]">
                Next
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* View Member Modal */}
      {viewingMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setViewingMember(null)}>
          <div className="glass-card rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-[var(--border)] flex justify-between items-center">
              <h2 className="text-lg font-semibold text-[var(--light)]">Member Details: {viewingMember.name}</h2>
              <button onClick={() => setViewingMember(null)} className="p-2 rounded-lg text-[var(--muted-foreground)] hover:text-[var(--light)] hover:bg-[var(--dark-elevated)]">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wide-mono text-[var(--muted-foreground)] mb-1">Member ID</p>
                  <p className="font-mono text-[var(--light)]">{viewingMember.id}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide-mono text-[var(--muted-foreground)] mb-1">Role</p>
                  <p className="font-medium text-[var(--light)]">{viewingMember.role}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide-mono text-[var(--muted-foreground)] mb-1">Status</p>
                  <p className="font-medium text-[var(--light)]">{statusLabels[viewingMember.status]}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide-mono text-[var(--muted-foreground)] mb-1">Verified</p>
                  <p className="font-medium text-[var(--light)]">{viewingMember.isVerified ? 'Yes' : 'No'}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide-mono text-[var(--muted-foreground)] mb-1">Email</p>
                  <p className="font-mono text-[var(--light)]">{viewingMember.email}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide-mono text-[var(--muted-foreground)] mb-1">Phone</p>
                  <p className="font-mono text-[var(--light)]">{viewingMember.phone}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide-mono text-[var(--muted-foreground)] mb-1">Profile For</p>
                  <p className="font-medium text-[var(--light)]">{viewingMember.profileFor}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide-mono text-[var(--muted-foreground)] mb-1">Gender</p>
                  <p className="font-medium text-[var(--light)] capitalize">{viewingMember.gender}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide-mono text-[var(--muted-foreground)] mb-1">Age</p>
                  <p className="font-medium text-[var(--light)]">{viewingMember.age} years</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide-mono text-[var(--muted-foreground)] mb-1">Location</p>
                  <p className="font-medium text-[var(--light)]">{viewingMember.location}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide-mono text-[var(--muted-foreground)] mb-1">Religion</p>
                  <p className="font-medium text-[var(--light)]">{viewingMember.religion}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide-mono text-[var(--muted-foreground)] mb-1">Community</p>
                  <p className="font-medium text-[var(--light)]">{viewingMember.community}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide-mono text-[var(--muted-foreground)] mb-1">Profile Complete</p>
                  <p className="font-medium text-[var(--light)]">{viewingMember.profileComplete}%</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide-mono text-[var(--muted-foreground)] mb-1">Registered</p>
                  <p className="font-mono text-[var(--light)]">{viewingMember.createdAt}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide-mono text-[var(--muted-foreground)] mb-1">Last Login</p>
                  <p className="font-mono text-[var(--light)]">{viewingMember.lastLogin}</p>
                </div>
              </div>
              <div className="pt-4 border-t border-[var(--border)] flex justify-end gap-3">
                <button onClick={() => setViewingMember(null)} className="px-4 py-2 rounded-lg border border-[var(--border)] text-[var(--muted-foreground)] hover:bg-[var(--dark-elevated)]">
                  Close
                </button>
                <button onClick={() => { handleEdit(viewingMember!); setViewingMember(null); }} className="px-4 py-2 rounded-lg bg-[var(--accent)] text-[var(--dark)] font-medium hover:bg-[var(--accent-muted)]">
                  Edit Member
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}