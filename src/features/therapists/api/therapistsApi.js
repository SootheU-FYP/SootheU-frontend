import API from '../../../utils/API';

export const normalizeTherapist = (item) => {
  const fullName = item.user?.name || item.user_name || item.full_name || item.name || 'Therapist';
  return {
    id: item.id,
    fullName,
    name: fullName,
    email: item.user?.email || item.user_email || item.email || '',
    status: item.status || 'active',
    sessionFee: parseFloat(item.session_charge) || item.sessionFee || 0,
    sessionDuration: item.session_duration ?? item.sessionDuration ?? 45,
    verified: item.pmcd_verified ?? item.verified ?? false,
    verificationBadge: item.pmcd_verified ? 'PMDC Verified' : item.verificationBadge,
    specialities: (item.specialities || [])
      .map((spec) => (spec && typeof spec === 'object' ? spec.name || spec.title || '' : spec))
      .filter(Boolean),
    languages: (item.languages || [])
      .map((lang) => (lang && typeof lang === 'object' ? lang.name || lang.language || '' : lang))
      .filter(Boolean),
    certificates: item.certificates || [],
    achievements: item.achievements || [],
    educations: item.educations || [],
    bio: item.prof_details || item.bio || '',
    title: item.title || 'Licensed Therapist',
    currency: item.currency || 'USD',
    availability: item.availability || {
      days: [],
      timeSlots: [],
      sessionDuration: item.session_duration ?? 45,
    },
    address: item.address || null,
    rating: parseFloat(item.average_rating) || item.rating || 0,
    totalReviews: item.total_reviews ?? item.totalReviews ?? null,
    subscriptionType: item.subscription_type || item.subscriptionType || 'basic',
    subscriptionStart: item.subscription_start || item.subscriptionStart || null,
    subscriptionEnd: item.subscription_end || item.subscriptionEnd || null,
    createdAt: item.created_at || item.createdAt || null,
    updatedAt: item.updated_at || item.updatedAt || null,
    avatar:
      item.avatar ||
      (item.user?.name ? item.user.name.charAt(0).toUpperCase() : undefined) ||
      (item.user_name ? item.user_name.charAt(0).toUpperCase() : undefined) ||
      (item.full_name ? item.full_name.charAt(0).toUpperCase() : 'T'),
  };
};

export const therapistsApi = {
  getAll: async () => {
    const response = await API.get('/api/therapist/profile/all/');
    const data = response.data;

    if (Array.isArray(data)) {
      return data;
    }

    if (data && Array.isArray(data.results)) {
      return data.results;
    }

    return [];
  },
  normalize: normalizeTherapist,
};
