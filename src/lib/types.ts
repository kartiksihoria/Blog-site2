export const RELIGIONS = [
  'Hindu', 'Muslim', 'Christian', 'Sikh', 'Jain', 'Buddhist', 'Parsi', 'Other',
] as const;

export const COMMUNITIES = [
  'Brahmin', 'Kshatriya', 'Vaishya', 'Shudra', 'Reddy', 'Kamma', 'Kapu', 'Vokkaliga',
  'Lingayat', 'Maratha', 'Patel', 'Jat', 'Rajput', 'Kayastha', 'Bania', 'Aggarwal',
  'Gupta', 'Sharma', 'Iyer', 'Iyengar', 'Nair', 'Menon', 'Pillai', 'Mudaliar',
  'Chettiar', 'Nadar', 'Thevar', 'Gounder', 'Other',
] as const;

export const MOTHER_TONGUES = [
  'Hindi', 'English', 'Bengali', 'Telugu', 'Marathi', 'Tamil', 'Urdu', 'Gujarati',
  'Kannada', 'Malayalam', 'Punjabi', 'Odia', 'Assamese', 'Maithili', 'Santali',
  'Kashmiri', 'Sindhi', 'Konkani', 'Nepali', 'Other',
] as const;

export const EDUCATION_LEVELS = [
  'High School', 'Diploma', 'Bachelor\'s Degree', 'Master\'s Degree', 'Doctorate (PhD)',
  'Professional Degree (MD, LLB, CA, etc.)', 'Other',
] as const;

export const OCCUPATIONS = [
  'Software Engineer / IT Professional', 'Doctor / Healthcare', 'Engineer (Non-IT)',
  'Teacher / Professor / Academic', 'Chartered Accountant / Finance', 'Lawyer / Legal',
  'Government Officer', 'Defence / Police', 'Business Owner / Entrepreneur',
  'Corporate Professional', 'Creative Arts / Media', 'Research / Scientist',
  'Not Working', 'Other',
] as const;

export const EMPLOYED_IN_OPTIONS = [
  { value: 'private', label: 'Private Sector' },
  { value: 'government', label: 'Government / Public Sector' },
  { value: 'business', label: 'Business / Self Employed' },
  { value: 'defence', label: 'Defence / Paramilitary' },
  { value: 'self_employed', label: 'Self Employed / Freelancer' },
  { value: 'not_working', label: 'Not Working' },
] as const;

export const ANNUAL_INCOME_RANGES = [
  'Below 3 Lakhs', '3-5 Lakhs', '5-7 Lakhs', '7-10 Lakhs', '10-15 Lakhs',
  '15-20 Lakhs', '20-30 Lakhs', '30-50 Lakhs', '50 Lakhs - 1 Crore',
  'Above 1 Crore', 'Prefer not to say',
] as const;

export const FAMILY_VALUES_OPTIONS = [
  { value: 'orthodox', label: 'Orthodox' },
  { value: 'traditional', label: 'Traditional' },
  { value: 'moderate', label: 'Moderate' },
  { value: 'liberal', label: 'Liberal' },
] as const;

export const MARITAL_STATUS_OPTIONS = [
  { value: 'never_married', label: 'Never Married' },
  { value: 'divorced', label: 'Divorced' },
  { value: 'widowed', label: 'Widowed' },
  { value: 'annulled', label: 'Annulled' },
] as const;

export const DIET_OPTIONS = [
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'non_vegetarian', label: 'Non-Vegetarian' },
  { value: 'eggetarian', label: 'Eggetarian' },
  { value: 'vegan', label: 'Vegan' },
] as const;

export const PROFILE_FOR_OPTIONS = [
  { value: 'self', label: 'Myself' },
  { value: 'son', label: 'My Son' },
  { value: 'daughter', label: 'My Daughter' },
  { value: 'brother', label: 'My Brother' },
  { value: 'sister', label: 'My Sister' },
  { value: 'relative', label: 'Relative / Friend' },
] as const;