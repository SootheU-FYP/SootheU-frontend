// /**
//  * TherapistContext.jsx
//  *
//  * Central state manager for the therapist registration flow.
//  * Responsibilities:
//  *   - Load profile from API on mount (hydrates form defaults)
//  *   - Persist draft to localStorage so data survives refresh / step navigation
//  *   - Track which sections are "locked" (submitted to backend)
//  *   - Expose merge helpers so step navigation never overwrites saved data
//  */

// import React, {
//   createContext,
//   useContext,
//   useState,
//   useEffect,
//   useCallback,
// } from 'react';
// import { profileApi } from '../api/profileApi';
// import { useAuth } from '../../../context/AuthContext';

// const TherapistCtx = createContext(null);
// const DRAFT_KEY = 'sootheU_reg_draft';
// const LOCK_KEY  = 'sootheU_reg_locks';

// // ─── helpers ────────────────────────────────────────────────────────────────

// /** Read value from localStorage, return fallback on parse error */
// const lsGet = (key, fallback) => {
//   try {
//     const raw = localStorage.getItem(key);
//     return raw ? JSON.parse(raw) : fallback;
//   } catch {
//     return fallback;
//   }
// };

// const lsSet = (key, val) => {
//   try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* quota */ }
// };

// // ─── default form values ─────────────────────────────────────────────────────
// export const buildDefaultValues = (profile = null, user = null) => ({
//   // Step 1 — Personal Info
//   fullName:         profile?.fullName  || user?.name  || '',
//   email:            profile?.email     || user?.email || '',
//   dateOfBirth:      profile?.dateOfBirth      || '',
//   age:              profile?.age              || '',
//   gender:           profile?.gender           || '',
//   phone:            profile?.phone            || '',
//   mobile:           profile?.mobile           || '',
//   landline:         profile?.landline         || '',
//   emergencyContact: profile?.emergencyContact || '',
//   cnicNumber:       profile?.cnicNumber       || '',
//   bloodGroup:       profile?.bloodGroup       || '',
//   nationality:      profile?.nationality      || '',
//   address: {
//     street:  profile?.address?.street  || '',
//     city:    profile?.address?.city    || '',
//     country: profile?.address?.country || '',
//   },
//   // Step 2 — CNIC
//   cnicFormatted: profile?.cnicFormatted || '',
//   cnicDocument:  undefined,
//   // Step 3 — Education (locked rows from API + new draft rows)
//   education: [],
//   // Step 4 — Experience / Certs / Achievements / Skills
//   experience:           [],
//   certificates:         [],
//   achievements:         [],
//   skills:               [],
//   otherProfessionalInfo:[],
//   // Step 5 — Specialities, Languages, Availability, Consent
//   specialities: [],
//   languages:    [],
//   availability: {
//     months: [], days: [], timePeriod: '',
//     sessionDuration: '', timeSlots: [], selectedSlots: [],
//   },
//   consent: false,
// });

// // ─── Provider ────────────────────────────────────────────────────────────────

// export const TherapistProvider = ({ children }) => {
//   const { user } = useAuth();

//   const [profileData, setProfileData]   = useState(null);   // raw API response
//   const [loadingProfile, setLoading]    = useState(true);
//   const [profileError, setProfileError] = useState(null);

//   /**
//    * locks — set of step names that have already been submitted
//    * e.g. { personal: true, education: true }
//    */
//   const [locks, setLocks] = useState(() => lsGet(LOCK_KEY, {}));

//   /**
//    * draft — mirrors react-hook-form defaultValues, persisted to localStorage
//    * Step components read from this to decide if a field is locked.
//    */
//   const [draft, setDraft] = useState(() => lsGet(DRAFT_KEY, null));

//   // ── Load profile from API ─────────────────────────────────────────────────
//   useEffect(() => {
//     profileApi.getMyProfile()
//       .then((p) => {
//         setProfileData(p);

//         // Merge API data INTO draft (never overwrite already-typed draft fields)
//         setDraft((prev) => {
//           const base = buildDefaultValues(
//             extractProfileDetails(p),
//             user,
//           );

//           // Specialities & Languages: merge API names with whatever is in draft
//           const apiSpecs  = (p.specialities || []).map((s) => s.name);
//           const apiLangs  = (p.languages    || []).map((l) => l.name);
//           const draftSpecs = prev?.specialities || [];
//           const draftLangs = prev?.languages    || [];

//           // Build education: locked entries from API + un-locked new entries from draft
//           const apiEdu     = (p.educations   || []);
//           const draftNewEdu = (prev?.education || []).filter((e) => !e._locked);

//           const merged = {
//             ...base,
//             ...(prev || {}),                         // keep anything user already typed
//             fullName:    prev?.fullName    || base.fullName,
//             email:       prev?.email       || base.email,
//             specialities: [...new Set([...apiSpecs, ...draftSpecs])],
//             languages:    [...new Set([...apiLangs, ...draftLangs])],
//             education: [
//               ...apiEdu.map(normalizeApiEdu),
//               ...draftNewEdu,
//             ],
//           };

//           lsSet(DRAFT_KEY, merged);
//           return merged;
//         });
//       })
//       .catch((err) => {
//         setProfileError(err.message || 'Failed to load profile');
//         // Still restore whatever was in localStorage
//         if (!draft) {
//           const base = buildDefaultValues(null, user);
//           setDraft(base);
//           lsSet(DRAFT_KEY, base);
//         }
//       })
//       .finally(() => setLoading(false));
//   // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   // ── Merge step data into draft ────────────────────────────────────────────
//   /**
//    * Call this on every step change (Next / Back / Skip).
//    * Uses merge, never replaces, so skipping never clears data.
//    */
//   const mergeDraft = useCallback((partial) => {
//     setDraft((prev) => {
//       const next = deepMerge(prev || {}, partial);
//       lsSet(DRAFT_KEY, next);
//       return next;
//     });
//   }, []);

//   /** Mark a section as locked (called after successful API save) */
//   const lockSection = useCallback((sectionKey) => {
//     setLocks((prev) => {
//       const next = { ...prev, [sectionKey]: true };
//       lsSet(LOCK_KEY, next);
//       return next;
//     });
//   }, []);

//   const isLocked = useCallback((sectionKey) => !!locks[sectionKey], [locks]);

//   /** Clear draft + locks (call after final submit or to reset) */
//   const clearDraft = useCallback(() => {
//     localStorage.removeItem(DRAFT_KEY);
//     localStorage.removeItem(LOCK_KEY);
//     setDraft(null);
//     setLocks({});
//   }, []);

//   const value = {
//     profileData,
//     loadingProfile,
//     profileError,
//     draft,
//     mergeDraft,
//     locks,
//     lockSection,
//     isLocked,
//     clearDraft,
//   };

//   return <TherapistCtx.Provider value={value}>{children}</TherapistCtx.Provider>;
// };

// export const useTherapist = () => {
//   const ctx = useContext(TherapistCtx);
//   if (!ctx) throw new Error('useTherapist must be used within TherapistProvider');
//   return ctx;
// };

// // ─── Utilities ───────────────────────────────────────────────────────────────

// /** Map backend profile fields to Step 1 defaults */
// function extractProfileDetails(p) {
//   let details = {};
//   if (p?.prof_details) {
//     try {
//       const parsed = typeof p.prof_details === 'string'
//         ? JSON.parse(p.prof_details)
//         : p.prof_details;
//       details = parsed || {};
//     } catch { /* plain string */ }
//   }
//   return {
//     ...details,
//     email: p?.user?.email || p?.email || details.email || '',
//     fullName: p?.user?.name || p?.name || details.fullName || '',
//   };
// }

// /** Convert a backend education object to form shape and mark locked */
// function normalizeApiEdu(edu) {
//   return {
//     _locked: true,          // this entry came from the backend — read-only in the form
//     _id: edu.id,
//     degreeTitle:   edu.degree        || '',
//     instituteName: edu.institution   || '',
//     startDate:     edu.start_year    ? String(edu.start_year) : '',
//     endDate:       edu.end_year      ? String(edu.end_year)   : '',
//     grade:         edu.grade         || '',
//     degreeFile:    null,
//   };
// }

// /** Deep-merge two plain objects (no arrays replaced, only merged by key) */
// function deepMerge(target, source) {
//   const result = { ...target };
//   for (const key of Object.keys(source)) {
//     const sv = source[key];
//     const tv = target[key];
//     if (sv === null || sv === undefined) continue;
//     // Arrays: concat unique items (for specialities/languages), or just use source if target is empty
//     if (Array.isArray(sv)) {
//       if (Array.isArray(tv) && tv.length > 0) {
//         // Only replace if source actually has content
//         result[key] = sv.length > 0 ? sv : tv;
//       } else {
//         result[key] = sv;
//       }
//     } else if (typeof sv === 'object') {
//       result[key] = deepMerge(tv || {}, sv);
//     } else {
//       // Scalar: keep target if already filled, take source otherwise
//       result[key] = tv !== '' && tv !== undefined && tv !== null ? tv : sv;
//     }
//   }
//   return result;
// }

/**
 * TherapistContext.jsx
 *
 * Central state manager for the therapist registration flow.
 * Responsibilities:
 *   - Load profile from API on mount (hydrates form defaults)
 *   - Persist draft to localStorage so data survives refresh / step navigation
 *   - Track which sections are "locked" (submitted to backend)
 *   - Expose merge helpers so step navigation never overwrites saved data
 */

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';
import { profileApi } from '../api/profileApi';
import { useAuth } from '../../../context/AuthContext';

const TherapistCtx = createContext(null);
const DRAFT_KEY = 'sootheU_reg_draft';
const LOCK_KEY  = 'sootheU_reg_locks';

// ─── helpers ────────────────────────────────────────────────────────────────

/** Read value from localStorage, return fallback on parse error */
const lsGet = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const lsSet = (key, val) => {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* quota */ }
};

// ─── default form values ─────────────────────────────────────────────────────
export const buildDefaultValues = (profile = null, user = null) => ({
  // Step 1 — Personal Info
  fullName:         profile?.fullName  || user?.name  || '',
  email:            profile?.email     || user?.email || '',
  dateOfBirth:      profile?.dateOfBirth      || '',
  age:              profile?.age              || '',
  gender:           profile?.gender           || '',
  phone:            profile?.phone            || '',
  mobile:           profile?.mobile           || '',
  landline:         profile?.landline         || '',
  emergencyContact: profile?.emergencyContact || '',
  cnicNumber:       profile?.cnicNumber       || '',
  bloodGroup:       profile?.bloodGroup       || '',
  nationality:      profile?.nationality      || '',
  address: {
    street:  profile?.address?.street  || '',
    city:    profile?.address?.city    || '',
    country: profile?.address?.country || '',
  },
  // Step 2 — CNIC
  cnicFormatted: profile?.cnicFormatted || '',
  cnicDocument:  undefined,
  // Step 3 — Education (locked rows from API + new draft rows)
  education: [],
  // Step 4 — Experience / Certs / Achievements / Skills
  experience:           [],
  certificates:         [],
  achievements:         [],
  skills:               [],
  otherProfessionalInfo:[],
  // Step 5 — Specialities, Languages, Availability, Consent
  specialities: [],
  languages:    [],
  availability: {
    months: [], days: [], timePeriod: '',
    sessionDuration: '', timeSlots: [], selectedSlots: [],
  },
  consent: false,
});

// ─── Provider ────────────────────────────────────────────────────────────────

export const TherapistProvider = ({ children }) => {
  const { user } = useAuth();

  const [profileData, setProfileData]   = useState(null);   // raw API response
  const [loadingProfile, setLoading]    = useState(true);
  const [profileError, setProfileError] = useState(null);

  /**
   * locks — set of step names that have already been submitted
   * e.g. { personal: true, education: true }
   */
  const [locks, setLocks] = useState(() => lsGet(LOCK_KEY, {}));

  /**
   * draft — mirrors react-hook-form defaultValues, persisted to localStorage
   * Step components read from this to decide if a field is locked.
   */
  const [draft, setDraft] = useState(() => lsGet(DRAFT_KEY, null));

  // ── Load profile from API ─────────────────────────────────────────────────
  useEffect(() => {
    profileApi.getMyProfile()
      .then((p) => {
        setProfileData(p);

        // Merge API data INTO draft (never overwrite already-typed draft fields)
        setDraft((prev) => {
          const base = buildDefaultValues(
            extractProfileDetails(p),
            user,
          );

          // Specialities & Languages: merge API names with whatever is in draft
          const apiSpecs  = (p.specialities || []).map((s) => s.name);
          const apiLangs  = (p.languages    || []).map((l) => l.name);
          const draftSpecs = prev?.specialities || [];
          const draftLangs = prev?.languages    || [];

          // Build education: locked entries from API + un-locked new entries from draft
          const apiEdu     = (p.educations   || []);
          const draftNewEdu = (prev?.education || []).filter((e) => !e._locked);

          const merged = {
            ...base,
            ...(prev || {}),                         // keep anything user already typed
            fullName:    prev?.fullName    || base.fullName,
            email:       prev?.email       || base.email,
            specialities: [...new Set([...apiSpecs, ...draftSpecs])],
            languages:    [...new Set([...apiLangs, ...draftLangs])],
            education: [
              ...apiEdu.map(normalizeApiEdu),
              ...draftNewEdu,
            ],
          };

          lsSet(DRAFT_KEY, merged);
          return merged;
        });
      })
      .catch((err) => {
        setProfileError(err.message || 'Failed to load profile');
        // Still restore whatever was in localStorage
        if (!draft) {
          const base = buildDefaultValues(null, user);
          setDraft(base);
          lsSet(DRAFT_KEY, base);
        }
      })
      .finally(() => setLoading(false));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Merge step data into draft ────────────────────────────────────────────
  /**
   * Call this on every step change (Next / Back / Skip).
   * Uses merge, never replaces, so skipping never clears data.
   */
  const mergeDraft = useCallback((partial) => {
    setDraft((prev) => {
      const next = deepMerge(prev || {}, partial);
      lsSet(DRAFT_KEY, next);
      return next;
    });
  }, []);

  /** Mark a section as locked (called after successful API save) */
  const lockSection = useCallback((sectionKey) => {
    setLocks((prev) => {
      const next = { ...prev, [sectionKey]: true };
      lsSet(LOCK_KEY, next);
      return next;
    });
  }, []);

  const isLocked = useCallback((sectionKey) => !!locks[sectionKey], [locks]);

  /** Clear draft + locks (call after final submit or to reset) */
  const clearDraft = useCallback(() => {
    localStorage.removeItem(DRAFT_KEY);
    localStorage.removeItem(LOCK_KEY);
    setDraft(null);
    setLocks({});
  }, []);

  const value = {
    profileData,
    loadingProfile,
    profileError,
    draft,
    mergeDraft,
    locks,
    lockSection,
    isLocked,
    clearDraft,
  };

  return <TherapistCtx.Provider value={value}>{children}</TherapistCtx.Provider>;
};

export const useTherapist = () => {
  const ctx = useContext(TherapistCtx);
  if (!ctx) throw new Error('useTherapist must be used within TherapistProvider');
  return ctx;
};

// ─── Utilities ───────────────────────────────────────────────────────────────

/** Map backend profile fields to Step 1 defaults */
function extractProfileDetails(p) {
  let details = {};
  if (p?.prof_details) {
    try {
      const parsed = typeof p.prof_details === 'string'
        ? JSON.parse(p.prof_details)
        : p.prof_details;
      details = parsed || {};
    } catch { /* plain string */ }
  }
  return {
    ...details,
    email: p?.user?.email || p?.email || details.email || '',
    fullName: p?.user?.name || p?.name || details.fullName || '',
  };
}

/** Convert a backend education object to form shape and mark locked */
function normalizeApiEdu(edu) {
  return {
    _locked: true,          // this entry came from the backend — read-only in the form
    _id: edu.id,
    degreeTitle:   edu.degree        || '',
    instituteName: edu.institution   || '',
    startDate:     edu.start_year    ? String(edu.start_year) : '',
    endDate:       edu.end_year      ? String(edu.end_year)   : '',
    grade:         edu.grade         || '',
    degreeFile:    null,
  };
}

/** Deep-merge two plain objects (no arrays replaced, only merged by key) */
function deepMerge(target, source) {
  const result = { ...target };
  for (const key of Object.keys(source)) {
    const sv = source[key];
    const tv = target[key];
    if (sv === null || sv === undefined) continue;
    // Arrays: concat unique items (for specialities/languages), or just use source if target is empty
    if (Array.isArray(sv)) {
      if (Array.isArray(tv) && tv.length > 0) {
        // Only replace if source actually has content
        result[key] = sv.length > 0 ? sv : tv;
      } else {
        result[key] = sv;
      }
    } else if (typeof sv === 'object') {
      result[key] = deepMerge(tv || {}, sv);
    } else {
      // Scalar: keep target if already filled, take source otherwise
      result[key] = tv !== '' && tv !== undefined && tv !== null ? tv : sv;
    }
  }
  return result;
}
