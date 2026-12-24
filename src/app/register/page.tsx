'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { PROFILE_FOR_OPTIONS, RELIGIONS, COMMUNITIES, MOTHER_TONGUES, EDUCATION_LEVELS, OCCUPATIONS, EMPLOYED_IN_OPTIONS, ANNUAL_INCOME_RANGES, FAMILY_VALUES_OPTIONS, MARITAL_STATUS_OPTIONS, DIET_OPTIONS } from '@/lib/types';

const steps = [
  { id: 1, title: 'Basic Info', description: 'Who is this profile for?' },
  { id: 2, title: 'Personal Details', description: 'About the person' },
  { id: 3, title: 'Professional & Education', description: 'Career and qualifications' },
  { id: 4, title: 'Family Background', description: 'Family details and values' },
  { id: 5, title: 'Partner Preferences', description: 'What you are looking for' },
];

export default function RegisterPage() {
  const searchParams = useSearchParams();
  const [currentStep, setCurrentStep] = useState(1);
  const [maxDate, setMaxDate] = useState('');

  useEffect(() => {
    setMaxDate(new Date().toISOString().split('T')[0]);
  }, []);

  useEffect(() => {
    const profileFor = searchParams.get('profileFor');
    if (profileFor && PROFILE_FOR_OPTIONS.some(opt => opt.value === profileFor)) {
      setFormData(prev => ({ ...prev, profileFor }));
    }
  }, [searchParams]);

  const [formData, setFormData] = useState({
    // Step 1
    profileFor: '',
    fullName: '',
    gender: '',
    dateOfBirth: '',
    phone: '',
    email: '',
    religion: '',
    community: '',
    // Step 2
    height: '',
    maritalStatus: '',
    diet: '',
    motherTongue: '',
    physicalStatus: 'normal',
    // Step 3
    education: '',
    college: '',
    occupation: '',
    employedIn: '',
    annualIncome: '',
    workLocation: '',
    // Step 4
    familyType: '',
    familyValues: '',
    fathersOccupation: '',
    mothersOccupation: '',
    siblings: '',
    // Step 5
    partnerAgeMin: '18',
    partnerAgeMax: '60',
    partnerHeightMin: '140',
    partnerHeightMax: '200',
    partnerReligion: [],
    partnerCommunity: [],
    partnerEducation: [],
    partnerProfession: [],
    partnerLocations: [],
    partnerMaritalStatus: [],
    partnerDiet: [],
    partnerFamilyType: [],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.profileFor) newErrors.profileFor = 'Required';
      if (!formData.fullName.trim()) newErrors.fullName = 'Required';
      if (!formData.gender) newErrors.gender = 'Required';
      if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Required';
      if (!formData.phone.trim()) newErrors.phone = 'Required';
      if (!formData.email.trim()) newErrors.email = 'Required';
      if (!formData.religion) newErrors.religion = 'Required';
      if (!formData.community) newErrors.community = 'Required';
    }

    if (step === 2) {
      if (!formData.height) newErrors.height = 'Required';
      if (!formData.maritalStatus) newErrors.maritalStatus = 'Required';
      if (!formData.diet) newErrors.diet = 'Required';
      if (!formData.motherTongue) newErrors.motherTongue = 'Required';
    }

    if (step === 3) {
      if (!formData.education) newErrors.education = 'Required';
      if (!formData.occupation) newErrors.occupation = 'Required';
      if (!formData.employedIn) newErrors.employedIn = 'Required';
    }

    if (step === 4) {
      if (!formData.familyType) newErrors.familyType = 'Required';
      if (!formData.familyValues) newErrors.familyValues = 'Required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length));
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(currentStep)) {
      // Submit to API
      console.log('Submitting:', formData);
      alert('Profile created successfully! (Demo - would save to database)');
    }
  };

  const progress = (currentStep / steps.length) * 100;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Header */}
      <header className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="/" className="text-xl font-bold text-amber-600 dark:text-amber-400">
              Community Matrimony
            </a>
            <a href="/login" className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white font-medium">
              Login
            </a>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 sticky top-16 z-40">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative h-2 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between mt-4">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`flex flex-col items-center ${
                  index === steps.length - 1 ? 'flex-1' : 'flex-1'
                }`}
              >
                <div
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center
                    text-sm font-semibold transition-all
                    ${currentStep > step.id
                      ? 'bg-amber-600 text-white'
                      : currentStep === step.id
                      ? 'bg-amber-600 text-white ring-4 ring-amber-600/20'
                      : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-500 dark:text-zinc-400'
                    }
                  `}
                >
                  {currentStep > step.id ? (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    step.id
                  )}
                </div>
                <span className={`text-xs mt-1 font-medium ${
                  currentStep >= step.id ? 'text-zinc-900 dark:text-white' : 'text-zinc-500 dark:text-zinc-400'
                }`}>
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 shadow-sm">
          {/* Step Indicator */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
              {steps[currentStep - 1].title}
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 mt-1">
              {steps[currentStep - 1].description}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Step 1: Basic Info */}
            {currentStep === 1 && (
              <div className="space-y-6" data-step="1">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    Profile For <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.profileFor}
                    onChange={(e) => handleChange('profileFor', e.target.value)}
                    className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="">Select</option>
                    {PROFILE_FOR_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  {errors.profileFor && <p className="text-red-500 text-sm mt-1">{errors.profileFor}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="Full name"
                    className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent ${
                      errors.fullName ? 'border-red-500' : 'border-zinc-300 dark:border-zinc-600'
                    }`}
                  />
                  {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Gender <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.gender}
                      onChange={(e) => handleChange('gender', e.target.value)}
                      className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Date of Birth <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                      max={maxDate}
                      className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent ${
                        errors.dateOfBirth ? 'border-red-500' : 'border-zinc-300 dark:border-zinc-600'
                      }`}
                    />
                    {errors.dateOfBirth && <p className="text-red-500 text-sm mt-1">{errors.dateOfBirth}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+91 98765 43210"
                      className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent ${
                        errors.phone ? 'border-red-500' : 'border-zinc-300 dark:border-zinc-600'
                      }`}
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                    <p className="text-xs text-zinc-500 mt-1">We'll send an OTP for verification</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="email@example.com"
                      className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent ${
                        errors.email ? 'border-red-500' : 'border-zinc-300 dark:border-zinc-600'
                      }`}
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Religion <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.religion}
                      onChange={(e) => handleChange('religion', e.target.value)}
                      className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="">Select</option>
                      {RELIGIONS.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                    {errors.religion && <p className="text-red-500 text-sm mt-1">{errors.religion}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Community <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.community}
                      onChange={(e) => handleChange('community', e.target.value)}
                      className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="">Select</option>
                      {COMMUNITIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    {errors.community && <p className="text-red-500 text-sm mt-1">{errors.community}</p>}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Personal Details */}
            {currentStep === 2 && (
              <div className="space-y-6" data-step="2">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Height (cm) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.height}
                      onChange={(e) => handleChange('height', e.target.value)}
                      placeholder="e.g., 165"
                      min="100"
                      max="250"
                      className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent ${
                        errors.height ? 'border-red-500' : 'border-zinc-300 dark:border-zinc-600'
                      }`}
                    />
                    {errors.height && <p className="text-red-500 text-sm mt-1">{errors.height}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Marital Status <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.maritalStatus}
                      onChange={(e) => handleChange('maritalStatus', e.target.value)}
                      className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="">Select</option>
                      {MARITAL_STATUS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                    {errors.maritalStatus && <p className="text-red-500 text-sm mt-1">{errors.maritalStatus}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Diet <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.diet}
                      onChange={(e) => handleChange('diet', e.target.value)}
                      className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="">Select</option>
                      {DIET_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                    {errors.diet && <p className="text-red-500 text-sm mt-1">{errors.diet}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Mother Tongue <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.motherTongue}
                      onChange={(e) => handleChange('motherTongue', e.target.value)}
                      className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="">Select</option>
                      {MOTHER_TONGUES.map((m) => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                    {errors.motherTongue && <p className="text-red-500 text-sm mt-1">{errors.motherTongue}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    Physical Status
                  </label>
                  <div className="flex gap-6">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="physicalStatus"
                        value="normal"
                        checked={formData.physicalStatus === 'normal'}
                        onChange={(e) => handleChange('physicalStatus', e.target.value)}
                        className="w-4 h-4 text-amber-600 border-zinc-300 focus:ring-amber-500"
                      />
                      <span className="text-zinc-700 dark:text-zinc-300">Normal</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="physicalStatus"
                        value="physically_challenged"
                        checked={formData.physicalStatus === 'physically_challenged'}
                        onChange={(e) => handleChange('physicalStatus', e.target.value)}
                        className="w-4 h-4 text-amber-600 border-zinc-300 focus:ring-amber-500"
                      />
                      <span className="text-zinc-700 dark:text-zinc-300">Physically Challenged</span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Professional & Education */}
            {currentStep === 3 && (
              <div className="space-y-6" data-step="3">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    Highest Education <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.education}
                    onChange={(e) => handleChange('education', e.target.value)}
                    className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="">Select</option>
                    {EDUCATION_LEVELS.map((e) => (
                      <option key={e} value={e}>{e}</option>
                    ))}
                  </select>
                  {errors.education && <p className="text-red-500 text-sm mt-1">{errors.education}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    College / University
                  </label>
                  <input
                    type="text"
                    value={formData.college}
                    onChange={(e) => handleChange('college', e.target.value)}
                    placeholder="e.g., IIT Delhi, Delhi University"
                    className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    Occupation <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.occupation}
                    onChange={(e) => handleChange('occupation', e.target.value)}
                    className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="">Select</option>
                    {OCCUPATIONS.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                  {errors.occupation && <p className="text-red-500 text-sm mt-1">{errors.occupation}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Employed In <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.employedIn}
                      onChange={(e) => handleChange('employedIn', e.target.value)}
                      className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="">Select</option>
                      {EMPLOYED_IN_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                    {errors.employedIn && <p className="text-red-500 text-sm mt-1">{errors.employedIn}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Annual Income
                    </label>
                    <select
                      value={formData.annualIncome}
                      onChange={(e) => handleChange('annualIncome', e.target.value)}
                      className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="">Select (Optional)</option>
                      {ANNUAL_INCOME_RANGES.map((i) => (
                        <option key={i} value={i}>{i}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    Work Location
                  </label>
                  <input
                    type="text"
                    value={formData.workLocation}
                    onChange={(e) => handleChange('workLocation', e.target.value)}
                    placeholder="City, State"
                    className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
              </div>
            )}

            {/* Step 4: Family Background */}
            {currentStep === 4 && (
              <div className="space-y-6" data-step="4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Family Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.familyType}
                      onChange={(e) => handleChange('familyType', e.target.value)}
                      className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="">Select</option>
                      <option value="joint">Joint Family</option>
                      <option value="nuclear">Nuclear Family</option>
                    </select>
                    {errors.familyType && <p className="text-red-500 text-sm mt-1">{errors.familyType}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Family Values <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.familyValues}
                      onChange={(e) => handleChange('familyValues', e.target.value)}
                      className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="">Select</option>
                      {FAMILY_VALUES_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                    {errors.familyValues && <p className="text-red-500 text-sm mt-1">{errors.familyValues}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Father's Occupation
                    </label>
                    <input
                      type="text"
                      value={formData.fathersOccupation}
                      onChange={(e) => handleChange('fathersOccupation', e.target.value)}
                      placeholder="e.g., Retired Government Officer"
                      className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Mother's Occupation
                    </label>
                    <input
                      type="text"
                      value={formData.mothersOccupation}
                      onChange={(e) => handleChange('mothersOccupation', e.target.value)}
                      placeholder="e.g., Homemaker"
                      className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    Number of Siblings
                  </label>
                  <input
                    type="number"
                    value={formData.siblings}
                    onChange={(e) => handleChange('siblings', e.target.value)}
                    placeholder="0"
                    min="0"
                    max="20"
                    className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>

                <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
                  <h4 className="font-medium text-amber-800 dark:text-amber-200 mb-2">Optional: Horoscope Details</h4>
                  <p className="text-sm text-amber-700 dark:text-amber-300">
                    You can add Rashi, Nakshatra, Gothram, and Kundali details later from your profile settings.
                  </p>
                </div>
              </div>
            )}

            {/* Step 5: Partner Preferences */}
            {currentStep === 5 && (
              <div className="space-y-6" data-step="5">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                  <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">Partner Preferences</h4>
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    Help us find better matches. All fields are optional - you can update these anytime.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Age Range
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={formData.partnerAgeMin}
                        onChange={(e) => handleChange('partnerAgeMin', e.target.value)}
                        min="18"
                        max="60"
                        className="flex-1 px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="Min"
                      />
                      <span className="text-zinc-500">to</span>
                      <input
                        type="number"
                        value={formData.partnerAgeMax}
                        onChange={(e) => handleChange('partnerAgeMax', e.target.value)}
                        min="18"
                        max="60"
                        className="flex-1 px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="Max"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Height Range (cm)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={formData.partnerHeightMin}
                        onChange={(e) => handleChange('partnerHeightMin', e.target.value)}
                        min="100"
                        max="250"
                        className="flex-1 px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="Min"
                      />
                      <span className="text-zinc-500">to</span>
                      <input
                        type="number"
                        value={formData.partnerHeightMax}
                        onChange={(e) => handleChange('partnerHeightMax', e.target.value)}
                        min="100"
                        max="250"
                        className="flex-1 px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="Max"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Preferred Religion(s)
                    </label>
                    <select
                      multiple
                      value={formData.partnerReligion}
                      onChange={(e) => {
                        const selected = Array.from(e.target.selectedOptions).map(opt => opt.value);
                        handleChange('partnerReligion', selected);
                      }}
                      className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent min-h-[120px]"
                    >
                      {RELIGIONS.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                    <p className="text-xs text-zinc-500 mt-1">Hold Ctrl/Cmd to select multiple</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Preferred Community(ies)
                    </label>
                    <select
                      multiple
                      value={formData.partnerCommunity}
                      onChange={(e) => {
                        const selected = Array.from(e.target.selectedOptions).map(opt => opt.value);
                        handleChange('partnerCommunity', selected);
                      }}
                      className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent min-h-[120px]"
                    >
                      {COMMUNITIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    <p className="text-xs text-zinc-500 mt-1">Hold Ctrl/Cmd to select multiple</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Preferred Education
                    </label>
                    <select
                      multiple
                      value={formData.partnerEducation}
                      onChange={(e) => {
                        const selected = Array.from(e.target.selectedOptions).map(opt => opt.value);
                        handleChange('partnerEducation', selected);
                      }}
                      className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent min-h-[120px]"
                    >
                      {EDUCATION_LEVELS.map((e) => (
                        <option key={e} value={e}>{e}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Preferred Profession(s)
                    </label>
                    <select
                      multiple
                      value={formData.partnerProfession}
                      onChange={(e) => {
                        const selected = Array.from(e.target.selectedOptions).map(opt => opt.value);
                        handleChange('partnerProfession', selected);
                      }}
                      className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent min-h-[120px]"
                    >
                      {OCCUPATIONS.map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    Preferred Locations
                  </label>
                  <select
                    multiple
                    value={formData.partnerLocations}
                    onChange={(e) => {
                      const selected = Array.from(e.target.selectedOptions).map(opt => opt.value);
                      handleChange('partnerLocations', selected);
                    }}
                    className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent min-h-[100px]"
                  >
                    <option value="delhi">Delhi / NCR</option>
                    <option value="mumbai">Mumbai</option>
                    <option value="bangalore">Bangalore</option>
                    <option value="hyderabad">Hyderabad</option>
                    <option value="chennai">Chennai</option>
                    <option value="pune">Pune</option>
                    <option value="kolkata">Kolkata</option>
                    <option value="ahmedabad">Ahmedabad</option>
                    <option value="kochi">Kochi</option>
                    <option value="other">Other Cities</option>
                  </select>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-10 pt-6 border-t border-zinc-200 dark:border-zinc-800">
              <button
                type="button"
                onClick={handleBack}
                disabled={currentStep === 1}
                className="px-6 py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Back
              </button>
              <div className="flex gap-4 ml-auto">
                {currentStep < steps.length ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-8 py-3 bg-amber-600 text-white rounded-lg font-medium hover:bg-amber-700 transition-colors"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-8 py-3 bg-amber-600 text-white rounded-lg font-medium hover:bg-amber-700 transition-colors"
                  >
                    Create Profile
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </main>

      <footer className="bg-zinc-900 text-zinc-400 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm">
          © 2024 Community Matrimony. Built with care for our community.
        </div>
      </footer>
    </div>
  );
}