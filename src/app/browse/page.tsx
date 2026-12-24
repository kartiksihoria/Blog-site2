'use client';

import { useState } from 'react';
import { PROFILE_FOR_OPTIONS, RELIGIONS, COMMUNITIES, MOTHER_TONGUES, EDUCATION_LEVELS, OCCUPATIONS, EMPLOYED_IN_OPTIONS, ANNUAL_INCOME_RANGES, FAMILY_VALUES_OPTIONS, MARITAL_STATUS_OPTIONS, DIET_OPTIONS } from '@/lib/types';

export default function BrowsePage() {
  const [filters, setFilters] = useState({
    ageMin: 18,
    ageMax: 60,
    gender: '',
    religion: '',
    community: '',
    motherTongue: '',
    education: '',
    occupation: '',
    employedIn: '',
    annualIncome: '',
    location: '',
    maritalStatus: '',
    diet: '',
    familyValues: '',
    hasPhoto: true,
    isVerified: false,
  });

  const [activeTab, setActiveTab] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'newest' | 'age' | 'height'>('newest');

  const mockProfiles = [
    {
      id: '1',
      name: 'Priya Sharma',
      age: 28,
      height: 165,
      location: 'Bangalore, Karnataka',
      religion: 'Hindu',
      community: 'Brahmin',
      occupation: 'Software Engineer',
      education: "Master's Degree",
      photo: '/placeholder-profile.jpg',
      isVerified: true,
      isBlurred: true,
    },
    {
      id: '2',
      name: 'Rahul Patel',
      age: 30,
      height: 178,
      location: 'Ahmedabad, Gujarat',
      religion: 'Hindu',
      community: 'Patel',
      occupation: 'Doctor',
      education: 'Professional Degree',
      photo: '/placeholder-profile.jpg',
      isVerified: true,
      isBlurred: true,
    },
    {
      id: '3',
      name: 'Anjali Singh',
      age: 26,
      height: 162,
      location: 'Delhi, NCR',
      religion: 'Hindu',
      community: 'Rajput',
      occupation: 'Teacher',
      education: "Bachelor's Degree",
      photo: '/placeholder-profile.jpg',
      isVerified: false,
      isBlurred: true,
    },
    {
      id: '4',
      name: 'Vikram Reddy',
      age: 32,
      height: 180,
      location: 'Hyderabad, Telangana',
      religion: 'Hindu',
      community: 'Reddy',
      occupation: 'Business Owner',
      education: "Master's Degree",
      photo: '/placeholder-profile.jpg',
      isVerified: true,
      isBlurred: true,
    },
    {
      id: '5',
      name: 'Fatima Khan',
      age: 27,
      height: 168,
      location: 'Mumbai, Maharashtra',
      religion: 'Muslim',
      community: 'Sunni',
      occupation: 'Chartered Accountant',
      education: 'Professional Degree',
      photo: '/placeholder-profile.jpg',
      isVerified: true,
      isBlurred: true,
    },
    {
      id: '6',
      name: 'Arjun Nair',
      age: 29,
      height: 175,
      location: 'Kochi, Kerala',
      religion: 'Hindu',
      community: 'Nair',
      occupation: 'Engineer',
      education: "Bachelor's Degree",
      photo: '/placeholder-profile.jpg',
      isVerified: false,
      isBlurred: true,
    },
  ];

  const handleFilterChange = (key: string, value: string | number | boolean) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
            <div className="glass-card rounded-xl p-5">
              <h3 className="text-lg font-semibold text-[var(--light)] mb-4">Filters</h3>

              <div className="space-y-5">
                {/* Age Range */}
                <div>
                  <label className="block text-sm font-medium text-[var(--light)] mb-2">
                    Age Range: {filters.ageMin} - {filters.ageMax}
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="18"
                      max="60"
                      value={filters.ageMin}
                      onChange={(e) => handleFilterChange('ageMin', parseInt(e.target.value))}
                      className="flex-1 h-2 bg-[var(--border)] rounded-lg appearance-none cursor-pointer accent-[var(--accent)]"
                    />
                    <input
                      type="range"
                      min="18"
                      max="60"
                      value={filters.ageMax}
                      onChange={(e) => handleFilterChange('ageMax', parseInt(e.target.value))}
                      className="flex-1 h-2 bg-[var(--border)] rounded-lg appearance-none cursor-pointer accent-[var(--accent)]"
                    />
                  </div>
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-sm font-medium text-[var(--light)] mb-2">Gender</label>
                  <select
                    value={filters.gender}
                    onChange={(e) => handleFilterChange('gender', e.target.value)}
                    className="w-full px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--dark-elevated)] text-[var(--light)] focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
                  >
                    <option value="">All</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Religion */}
                <div>
                  <label className="block text-sm font-medium text-[var(--light)] mb-2">Religion</label>
                  <select
                    value={filters.religion}
                    onChange={(e) => handleFilterChange('religion', e.target.value)}
                    className="w-full px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--dark-elevated)] text-[var(--light)] focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
                  >
                    <option value="">All Religions</option>
                    {RELIGIONS.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                {/* Community */}
                <div>
                  <label className="block text-sm font-medium text-[var(--light)] mb-2">Community</label>
                  <select
                    value={filters.community}
                    onChange={(e) => handleFilterChange('community', e.target.value)}
                    className="w-full px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--dark-elevated)] text-[var(--light)] focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
                  >
                    <option value="">All Communities</option>
                    {COMMUNITIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-[var(--light)] mb-2">Location</label>
                  <input
                    type="text"
                    placeholder="City, State"
                    value={filters.location}
                    onChange={(e) => handleFilterChange('location', e.target.value)}
                    className="w-full px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--dark-elevated)] text-[var(--light)] focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
                  />
                </div>

                {/* Education */}
                <div>
                  <label className="block text-sm font-medium text-[var(--light)] mb-2">Education</label>
                  <select
                    value={filters.education}
                    onChange={(e) => handleFilterChange('education', e.target.value)}
                    className="w-full px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--dark-elevated)] text-[var(--light)] focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
                  >
                    <option value="">Any</option>
                    {EDUCATION_LEVELS.map((e) => (
                      <option key={e} value={e}>{e}</option>
                    ))}
                  </select>
                </div>

                {/* Occupation */}
                <div>
                  <label className="block text-sm font-medium text-[var(--light)] mb-2">Occupation</label>
                  <select
                    value={filters.occupation}
                    onChange={(e) => handleFilterChange('occupation', e.target.value)}
                    className="w-full px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--dark-elevated)] text-[var(--light)] focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
                  >
                    <option value="">Any</option>
                    {OCCUPATIONS.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>

                {/* Verification & Photo checkboxes */}
                <div className="space-y-3 pt-4 border-t border-[var(--border)]">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.hasPhoto}
                      onChange={(e) => handleFilterChange('hasPhoto', e.target.checked)}
                      className="w-4 h-4 rounded border-[var(--border)] text-[var(--accent)] focus:ring-[var(--accent)]"
                    />
                    <span className="text-sm text-[var(--muted-foreground)]">Has Photo</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.isVerified}
                      onChange={(e) => handleFilterChange('isVerified', e.target.checked)}
                      className="w-4 h-4 rounded border-[var(--border)] text-[var(--accent)] focus:ring-[var(--accent)]"
                    />
                    <span className="text-sm text-[var(--muted-foreground)]">Verified Only</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Results */}
        <section className="lg:col-span-3">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-[var(--light)]">Browse Profiles</h2>
                <p className="text-[var(--muted-foreground)]">
                  {mockProfiles.length} profiles found
                </p>
              </div>
              <div className="flex items-center gap-4">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'newest' | 'age' | 'height')}
                  className="px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--dark-elevated)] text-[var(--light)] focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
                >
                  <option value="newest">Newest First</option>
                  <option value="age">Age: Youngest First</option>
                  <option value="height">Height: Tallest First</option>
                </select>
                <div className="flex border border-[var(--border)] rounded-lg overflow-hidden">
                  <button
                    onClick={() => setActiveTab('grid')}
                    className={`px-3 py-2 transition-colors ${activeTab === 'grid' ? 'bg-[var(--accent)] text-[var(--dark)]' : 'bg-[var(--dark-elevated)] text-[var(--muted-foreground)]'}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                  </button>
                  <button
                    onClick={() => setActiveTab('list')}
                    className={`px-3 py-2 transition-colors ${activeTab === 'list' ? 'bg-[var(--accent)] text-[var(--dark)]' : 'bg-[var(--dark-elevated)] text-[var(--muted-foreground)]'}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Profile Cards */}
            <div className={activeTab === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
              {mockProfiles.map((profile) => (
                <article
                  key={profile.id}
                  className={`
                    glass-card rounded-xl overflow-hidden hover:border-[var(--accent)]/50 transition-all
                    ${activeTab === 'list' ? 'flex' : 'flex-col'}
                  `}
                >
                  <div className={activeTab === 'grid' ? '' : 'w-40 h-40 flex-shrink-0 relative'}>
                    <div className="relative aspect-square w-full overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-pink-100 dark:from-amber-900/30 dark:to-pink-900/30" />
                      {profile.isBlurred && (
                        <div className="absolute inset-0 bg-[var(--dark-muted)]/80 backdrop-blur-sm flex items-center justify-center">
                          <span className="text-[var(--muted-foreground)] text-sm font-medium">Photo Blurred</span>
                        </div>
                      )}
                      {profile.isVerified && (
                        <div className="absolute top-2 right-2">
                          <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                            Verified
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className={activeTab === 'grid' ? 'p-5' : 'flex-1 p-5 flex flex-col justify-center'}>
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h3 className="text-xl font-semibold text-[var(--light)]">{profile.name}</h3>
                        <div className="flex items-center gap-4 text-sm text-[var(--muted-foreground)] mt-1">
                          <span>{profile.age} yrs</span>
                          <span>·</span>
                          <span>{profile.height} cm</span>
                          <span>·</span>
                          <span>{profile.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="px-2 py-1 rounded-full text-xs bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
                        {profile.religion}
                      </span>
                      <span className="px-2 py-1 rounded-full text-xs bg-[var(--dark-muted)] text-[var(--muted-foreground)]">
                        {profile.community}
                      </span>
                    </div>

                    <div className="space-y-2 text-sm text-[var(--muted-foreground)] mb-4">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                        <span>{profile.occupation}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                        <span>{profile.education}</span>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-3 border-t border-[var(--border)]">
                      <button className="flex-1 bg-[var(--accent)] text-[var(--dark)] py-2 rounded-lg font-medium hover:bg-[var(--accent-muted)] transition-colors">
                        Express Interest
                      </button>
                      <button className="px-4 py-2 border border-[var(--border)] rounded-lg font-medium text-[var(--muted-foreground)] hover:bg-[var(--dark-elevated)] transition-colors">
                        Shortlist
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 mt-8">
              <button className="px-4 py-2 border border-[var(--border)] rounded-lg text-[var(--muted-foreground)] hover:bg-[var(--dark-elevated)] disabled:opacity-50">
                Previous
              </button>
              <button className="w-10 h-10 bg-[var(--accent)] text-[var(--dark)] rounded-lg font-medium">1</button>
              <button className="w-10 h-10 border border-[var(--border)] rounded-lg text-[var(--muted-foreground)] hover:bg-[var(--dark-elevated)]">2</button>
              <button className="w-10 h-10 border border-[var(--border)] rounded-lg text-[var(--muted-foreground)] hover:bg-[var(--dark-elevated)]">3</button>
              <span className="px-2 text-[var(--muted-foreground)]">...</span>
              <button className="w-10 h-10 border border-[var(--border)] rounded-lg text-[var(--muted-foreground)] hover:bg-[var(--dark-elevated)]">10</button>
              <button className="px-4 py-2 border border-[var(--border)] rounded-lg text-[var(--muted-foreground)] hover:bg-[var(--dark-elevated)]">
                Next
              </button>
            </div>
          </section>
        </div>
      </main>
  );
}