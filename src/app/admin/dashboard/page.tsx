'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<'verifications' | 'reported' | 'content' | 'members'>('verifications');

  const pendingVerifications = [
    { id: '1', name: 'Rohan Verma', age: 29, community: 'Brahmin', idType: 'Aadhaar Card', submittedAt: '2024-04-10' },
    { id: '2', name: 'Sneha Kapur', age: 26, community: 'Khatri', idType: 'Passport', submittedAt: '2024-04-11' },
    { id: '3', name: 'Amitabh Sen', age: 31, community: 'Kayastha', idType: 'Driving License', submittedAt: '2024-04-12' },
  ];

  const reportedProfiles = [
    { id: '101', name: 'Vikram S.', reason: 'Inappropriate profile photo', reportedBy: 'Anjali P.', date: '2024-04-09' },
    { id: '102', name: 'Unknown User', reason: 'Suspected fake profile / commercial service', reportedBy: 'Admin Bot', date: '2024-04-11' },
  ];

  return (
    <div className="min-h-screen bg-[var(--dark)] text-[var(--light)]">
      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="glass-card p-6">
            <p className="text-xs uppercase tracking-wide-mono text-[var(--muted-foreground)] mb-1">Total Members</p>
            <p className="text-3xl font-bold text-[var(--light)]">5,420</p>
          </div>
          <div className="glass-card p-6">
            <p className="text-xs uppercase tracking-wide-mono text-[var(--muted-foreground)] mb-1">Pending Verifications</p>
            <p className="text-3xl font-bold text-[var(--accent)]">3</p>
          </div>
          <div className="glass-card p-6">
            <p className="text-xs uppercase tracking-wide-mono text-[var(--muted-foreground)] mb-1">Reported Profiles</p>
            <p className="text-3xl font-bold text-red-400">2</p>
          </div>
          <div className="glass-card p-6">
            <p className="text-xs uppercase tracking-wide-mono text-[var(--muted-foreground)] mb-1">Published Blog Posts</p>
            <p className="text-3xl font-bold text-[var(--light)]">12</p>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex border-b border-[var(--border)] mb-8">
          <button
            onClick={() => setActiveTab('verifications')}
            className={`py-3 px-6 font-medium text-sm border-b-2 transition-colors ${
              activeTab === 'verifications'
                ? 'border-[var(--accent)] text-[var(--accent)]'
                : 'border-transparent text-[var(--muted-foreground)] hover:text-[var(--light)]'
            }`}
          >
            ID Verification Queue ({pendingVerifications.length})
          </button>
          <button
            onClick={() => setActiveTab('reported')}
            className={`py-3 px-6 font-medium text-sm border-b-2 transition-colors ${
              activeTab === 'reported'
                ? 'border-[var(--accent)] text-[var(--accent)]'
                : 'border-transparent text-[var(--muted-foreground)] hover:text-[var(--light)]'
            }`}
          >
            Reported Profiles ({reportedProfiles.length})
          </button>
          <Link
            href="/admin/members"
            className={`py-3 px-6 font-medium text-sm border-b-2 transition-colors ${
              activeTab === 'members'
                ? 'border-[var(--accent)] text-[var(--accent)]'
                : 'border-transparent text-[var(--muted-foreground)] hover:text-[var(--light)]'
            }`}
          >
            All Members (7)
          </Link>
        </div>

        {/* Tab Contents */}
        {activeTab === 'verifications' && (
          <div className="glass-card overflow-hidden">
            <div className="p-6 border-b border-[var(--border)] flex justify-between items-center">
              <h2 className="text-lg font-semibold text-[var(--light)]">Govt ID Verification Queue</h2>
              <p className="text-xs text-[var(--muted-foreground)]">Review member uploaded identification documents</p>
            </div>
            <div className="divide-y divide-[var(--border)]">
              {pendingVerifications.map((item) => (
                <div key={item.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[var(--dark-muted)]/50 transition-colors">
                  <div>
                    <h3 className="font-semibold text-lg text-[var(--light)]">{item.name}</h3>
                    <p className="text-sm text-[var(--muted-foreground)]">
                      Age: {item.age} · Community: {item.community} · Document: <span className="text-[var(--accent)] font-medium">{item.idType}</span>
                    </p>
                    <span className="text-xs text-[var(--muted-foreground)]">Submitted on {item.submittedAt}</span>
                  </div>
                  <div className="flex gap-3">
                    <button className="btn-pill btn-pill-primary py-2 px-5 text-xs">
                      Approve &amp; Issue Badge
                    </button>
                    <button className="btn-pill btn-pill-outline py-2 px-5 text-xs border-red-500/30 text-red-400 hover:bg-red-500/10">
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reported' && (
          <div className="glass-card overflow-hidden">
            <div className="p-6 border-b border-[var(--border)] flex justify-between items-center">
              <h2 className="text-lg font-semibold text-[var(--light)]">Flagged Profiles Queue</h2>
              <p className="text-xs text-[var(--muted-foreground)]">Investigate member safety and spam reports</p>
            </div>
            <div className="divide-y divide-[var(--border)]">
              {reportedProfiles.map((item) => (
                <div key={item.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[var(--dark-muted)]/50 transition-colors">
                  <div>
                    <h3 className="font-semibold text-lg text-[var(--light)]">{item.name}</h3>
                    <p className="text-sm text-red-400 font-medium mb-1">Reason: {item.reason}</p>
                    <span className="text-xs text-[var(--muted-foreground)]">Reported by {item.reportedBy} on {item.date}</span>
                  </div>
                  <div className="flex gap-3">
                    <button className="btn-pill btn-pill-outline py-2 px-5 text-xs">
                      View Profile
                    </button>
                    <button className="btn-pill btn-pill-primary bg-red-600 hover:bg-red-700 text-white py-2 px-5 text-xs">
                      Ban Account
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}