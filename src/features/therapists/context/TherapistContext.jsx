// /**
//  * TherapistContext.jsx
//  *
//  * Central state for the registration form.
//  * Key fixes vs previous version:
//  *  - normalizeApiEdu uses correct field names (degree, institution, field_of_study, start_year, end_year)
//  *  - Draft hydration runs BEFORE the watch() subscription starts (hydrationReady flag)
//  *  - profile.user.email / profile.user.name read correctly from new serializer
//  *  - session_charge & session_duration are top-level form fields (not inside availability)
//  */

// import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
// import { profileApi } from '../api/profileApi';
// import { useAuth } from '../../../context/AuthContext';

// const TherapistCtx = createContext(null);
// const DRAFT_KEY = 'sootheU_reg_draft_v2';  // v2 to bust stale cache
// const LOCK_KEY  = 'sootheU_reg_locks_v2';

// const lsGet = (key, fallback) => {
//   try {
//     const raw = localStorage.getItem(key);
//     return raw ? JSON.parse(raw) : fallback;
//   } catch { return fallback; }
// };
// const lsSet = (key, val) => {
//   try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
// };

// // ─── Default form shape ──────────────────────────────────────────────────────
// export const buildDefaultValues = (profile = null, user = null) => {
//   // Profile read serializer now includes user: { id, email, name, role }
//   const userName  = profile?.user?.name  || user?.name  || '';
//   const userEmail = profile?.user?.email || user?.email || '';

//   // Parse prof_details JSON if it's a string
//   let details = {};
//   if (profile?.prof_details) {
//     try {
//       details = typeof profile.prof_details === 'string'
//         ? JSON.parse(profile.prof_details)
//         : profile.prof_details;
//     } catch {}
//   }

//   return {
//     // Step 1
//     fullName:         details.fullName         || userName,
//     email:            userEmail,                 // always from auth — never editable
//     dateOfBirth:      details.dateOfBirth      || '',
//     age:              details.age              || '',
//     gender:           details.gender           || '',
//     phone:            details.phone            || '',
//     emergencyContact: details.emergencyContact || '',
//     bloodGroup:       details.bloodGroup       || '',
//     nationality:      details.nationality      || '',
//     address: {
//       street:  details.address?.street  || '',
//       city:    details.address?.city    || '',
//       country: details.address?.country || '',
//     },
//     // Step 2
//     cnicFormatted: details.cnicFormatted || '',
//     cnicDocument:  undefined,
//     // Step 3
//     education: [],   // populated from API + draft in provider
//     // Step 4
//     experience:            [],
//     certificates:          [],
//     achievements:          [],
//     skills:                [],
//     otherProfessionalInfo: [],
//     // Step 5  ← session_charge / session_duration are TOP-LEVEL here
//     specialities:     [],
//     languages:        [],
//     session_charge:   profile ? String(profile.session_charge   || '0') : '',
//     session_duration: profile ? String(profile.session_duration || '45') : '45',
//     availability: {
//       months: [], days: [], timePeriod: '',
//       sessionDuration: '', timeSlots: [], selectedSlots: [],
//     },
//     consent: false,
//   };
// };

// // ─── Normalise API education record → form shape ─────────────────────────────
// function normalizeApiEdu(edu) {
//   return {
//     _locked:       true,
//     _id:           edu.id,
//     degree:        edu.degree          || '',   // correct field name
//     institution:   edu.institution     || '',   // correct field name
//     field_of_study:edu.field_of_study  || '',
//     start_year:    edu.start_year      ? String(edu.start_year) : '',
//     end_year:      edu.end_year        ? String(edu.end_year)   : '',
//     grade:         '',                          // not stored on backend
//     degreeFile:    null,
//     document_url:  edu.document        || null, // existing file URL
//   };
// }

// // ─── Provider ─────────────────────────────────────────────────────────────────
// export const TherapistProvider = ({ children }) => {
//   const { user } = useAuth();

//   const [profileData, setProfileData] = useState(null);
//   const [loadingProfile, setLoading]  = useState(true);
//   const [profileError, setProfileError] = useState(null);

//   const [locks, setLocks] = useState(() => lsGet(LOCK_KEY, {}));
//   const [draft, setDraft] = useState(null);

//   // Flag: draft has been hydrated — watch() subscription must not fire before this
//   const hydrationReady = useRef(false);

//   // useEffect(() => {
//   //   profileApi.getMyProfile()
//   //     .then((p) => {
//   //       setProfileData(p);

//   //       const base        = buildDefaultValues(p, user);
//   //       const saved       = lsGet(DRAFT_KEY, null);
//   //       const apiSpecs    = (p.specialities || []).map((s) => s.name);
//   //       const apiLangs    = (p.languages    || []).map((l) => l.name);
//   //       const apiEdu      = (p.educations   || []).map(normalizeApiEdu);
//   //       const draftNewEdu = (saved?.education || []).filter((e) => !e._locked);

//   //       const merged = {
//   //         ...base,
//   //         ...(saved || {}),
//   //         // These must never be overwritten by empty draft values
//   //         email:            base.email,          // always from server
//   //         session_charge:   saved?.session_charge   || base.session_charge,
//   //         session_duration: saved?.session_duration || base.session_duration,
//   //         // Merge tags
//   //         specialities: mergeUnique(apiSpecs, saved?.specialities || []),
//   //         languages:    mergeUnique(apiLangs, saved?.languages    || []),
//   //         // Locked API rows + any new rows the user started typing
//   //         education: [...apiEdu, ...draftNewEdu],
//   //         // Preserve availability state fully
//   //         availability: saved?.availability || base.availability,
//   //       };

//   //       lsSet(DRAFT_KEY, merged);
//   //       setDraft(merged);
//   //     })
//   //     .catch((err) => {
//   //       setProfileError(err.message || 'Failed to load profile');
//   //       const saved = lsGet(DRAFT_KEY, null);
//   //       const base  = buildDefaultValues(null, user);
//   //       const restored = saved ? { ...base, ...saved, email: user?.email || base.email } : base;
//   //       setDraft(restored);
//   //       lsSet(DRAFT_KEY, restored);
//   //     })
//   //     .finally(() => {
//   //       setLoading(false);
//   //       // Hydration complete — watch() can now start
//   //       hydrationReady.current = true;
//   //     });
//   // // eslint-disable-next-line react-hooks/exhaustive-deps
//   // }, []);

// // In TherapistContext.jsx, update the useEffect that loads profile
// useEffect(() => {
//   profileApi.getMyProfile()
//     .then((p) => {
//       setProfileData(p);

//       const base = buildDefaultValues(p, user);
//       const saved = lsGet(DRAFT_KEY, null);
//       const apiSpecs = (p.specialities || []).map((s) => s.name);
//       const apiLangs = (p.languages || []).map((l) => l.name);
//       const apiEdu = (p.educations || []).map(normalizeApiEdu);
//       const draftNewEdu = (saved?.education || []).filter((e) => !e._locked);

//       // FIX: Always preserve session_charge from API or saved draft
//       // Priority: saved draft > API > default
//       let sessionCharge = '0';
//       let sessionDuration = '45';
      
//       if (saved?.session_charge !== undefined && saved?.session_charge !== '') {
//         sessionCharge = saved.session_charge;
//       } else if (p.session_charge !== undefined && p.session_charge !== null) {
//         sessionCharge = String(p.session_charge);
//       } else if (base.session_charge) {
//         sessionCharge = base.session_charge;
//       }
      
//       if (saved?.session_duration !== undefined && saved?.session_duration !== '') {
//         sessionDuration = saved.session_duration;
//       } else if (p.session_duration !== undefined && p.session_duration !== null) {
//         sessionDuration = String(p.session_duration);
//       } else if (base.session_duration) {
//         sessionDuration = base.session_duration;
//       }

//       const merged = {
//         ...base,
//         ...(saved || {}),
//         email: base.email,
//         session_charge: sessionCharge,
//         session_duration: sessionDuration,
//         specialities: mergeUnique(apiSpecs, saved?.specialities || []),
//         languages: mergeUnique(apiLangs, saved?.languages || []),
//         education: [...apiEdu, ...draftNewEdu],
//         availability: saved?.availability || base.availability,
//       };

//       lsSet(DRAFT_KEY, merged);
//       setDraft(merged);
//     })
//     .catch((err) => {
//       setProfileError(err.message || 'Failed to load profile');
//       const saved = lsGet(DRAFT_KEY, null);
//       const base = buildDefaultValues(null, user);
//       const restored = saved ? { ...base, ...saved, email: user?.email || base.email } : base;
//       setDraft(restored);
//       lsSet(DRAFT_KEY, restored);
//     })
//     .finally(() => {
//       setLoading(false);
//       hydrationReady.current = true;
//     });
// }, []);


//   const mergeDraft = useCallback((partial) => {
//     // Never write until hydration is complete — prevents empty defaults from
//     // overwriting the loaded draft
//     if (!hydrationReady.current) return;
//     setDraft((prev) => {
//       if (!prev) return prev;
//       const next = { ...prev, ...partial };
//       lsSet(DRAFT_KEY, next);
//       return next;
//     });
//   }, []);

//   const lockSection = useCallback((sectionKey) => {
//     setLocks((prev) => {
//       const next = { ...prev, [sectionKey]: true };
//       lsSet(LOCK_KEY, next);
//       return next;
//     });
//   }, []);

//   const isLocked = useCallback((key) => !!locks[key], [locks]);

//   const clearDraft = useCallback(() => {
//     localStorage.removeItem(DRAFT_KEY);
//     localStorage.removeItem(LOCK_KEY);
//     hydrationReady.current = false;
//     setDraft(null);
//     setLocks({});
//   }, []);

//   return (
//     <TherapistCtx.Provider value={{
//       profileData, loadingProfile, profileError,
//       draft, mergeDraft, hydrationReady,
//       locks, lockSection, isLocked, clearDraft,
//     }}>
//       {children}
//     </TherapistCtx.Provider>
//   );
// };

// export const useTherapist = () => {
//   const ctx = useContext(TherapistCtx);
//   if (!ctx) throw new Error('useTherapist must be used within TherapistProvider');
//   return ctx;
// };

// function mergeUnique(a, b) {
//   return [...new Set([...a, ...b])];
// }

/**
 * TherapistContext.jsx
 *
 * Central state for the registration form.
 * Key fixes:
 *  - Preserves session_charge and session_duration values
 *  - Properly hydrates from API and localStorage
 *  - Maintains availability slots
 */

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { profileApi } from '../api/profileApi';
import { useAuth } from '../../../context/AuthContext';

const TherapistCtx = createContext(null);
const DRAFT_KEY = 'sootheU_reg_draft_v2';
const LOCK_KEY  = 'sootheU_reg_locks_v2';

const lsGet = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
};

const lsSet = (key, val) => {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
};

// ─── Default form shape ──────────────────────────────────────────────────────
export const buildDefaultValues = (profile = null, user = null) => {
  const userName  = profile?.user?.name  || user?.name  || '';
  const userEmail = profile?.user?.email || user?.email || '';

  let details = {};
  if (profile?.prof_details) {
    try {
      details = typeof profile.prof_details === 'string'
        ? JSON.parse(profile.prof_details)
        : profile.prof_details;
    } catch {}
  }

  return {
    // Step 1
    fullName:         details.fullName         || userName,
    email:            userEmail,
    dateOfBirth:      details.dateOfBirth      || '',
    age:              details.age              || '',
    gender:           details.gender           || '',
    phone:            details.phone            || '',
    emergencyContact: details.emergencyContact || '',
    bloodGroup:       details.bloodGroup       || '',
    nationality:      details.nationality      || '',
    address: {
      street:  details.address?.street  || '',
      city:    details.address?.city    || '',
      country: details.address?.country || '',
    },
    // Step 2
    cnicFormatted: details.cnicFormatted || '',
    cnicDocument:  undefined,
    // Step 3
    education: [],
    // Step 4
    experience:            [],
    certificates:          [],
    achievements:          [],
    skills:                [],
    otherProfessionalInfo: [],
    // Step 5 - session fields at top level
    session_charge:   profile?.session_charge ? String(profile.session_charge) : '',
    session_duration: profile?.session_duration ? String(profile.session_duration) : '45',
    specialities:     [],
    languages:        [],
    availability: {
      months: [],
      days: [],
      timePeriod: '',
      sessionDuration: '',
      sessionCharge: '',
      timeSlots: [],
      selectedSlots: [],
    },
    consent: false,
  };
};

// ─── Normalise API education record ─────────────────────────────────────────
function normalizeApiEdu(edu) {
  return {
    _locked:       true,
    _id:           edu.id,
    degree:        edu.degree || '',
    institution:   edu.institution || '',
    field_of_study: edu.field_of_study || '',
    start_year:    edu.start_year ? String(edu.start_year) : '',
    end_year:      edu.end_year ? String(edu.end_year) : '',
    grade:         '',
    degreeFile:    null,
    document_url:  edu.document || null,
  };
}

// ─── Provider ─────────────────────────────────────────────────────────────────
export const TherapistProvider = ({ children }) => {
  const { user } = useAuth();

  const [profileData, setProfileData] = useState(null);
  const [loadingProfile, setLoading]  = useState(true);
  const [profileError, setProfileError] = useState(null);

  const [locks, setLocks] = useState(() => lsGet(LOCK_KEY, {}));
  const [draft, setDraft] = useState(null);
  const hydrationReady = useRef(false);

  useEffect(() => {
    profileApi.getMyProfile()
      .then((p) => {
        setProfileData(p);

        const base = buildDefaultValues(p, user);
        const saved = lsGet(DRAFT_KEY, null);
        const apiSpecs = (p.specialities || []).map((s) => s.name);
        const apiLangs = (p.languages || []).map((l) => l.name);
        const apiEdu = (p.educations || []).map(normalizeApiEdu);
        const draftNewEdu = (saved?.education || []).filter((e) => !e._locked);

        // Preserve session_charge and session_duration
        let sessionCharge = '0';
        let sessionDuration = '45';
        
        if (saved?.session_charge !== undefined && saved?.session_charge !== '') {
          sessionCharge = saved.session_charge;
        } else if (p.session_charge !== undefined && p.session_charge !== null) {
          sessionCharge = String(p.session_charge);
        } else if (base.session_charge) {
          sessionCharge = base.session_charge;
        }
        
        if (saved?.session_duration !== undefined && saved?.session_duration !== '') {
          sessionDuration = saved.session_duration;
        } else if (p.session_duration !== undefined && p.session_duration !== null) {
          sessionDuration = String(p.session_duration);
        } else if (base.session_duration) {
          sessionDuration = base.session_duration;
        }

        const merged = {
          ...base,
          ...(saved || {}),
          email: base.email,
          session_charge: sessionCharge,
          session_duration: sessionDuration,
          specialities: [...new Set([...apiSpecs, ...(saved?.specialities || [])])],
          languages: [...new Set([...apiLangs, ...(saved?.languages || [])])],
          education: [...apiEdu, ...draftNewEdu],
          availability: saved?.availability || base.availability,
        };

        lsSet(DRAFT_KEY, merged);
        setDraft(merged);
      })
      .catch((err) => {
        setProfileError(err.message || 'Failed to load profile');
        const saved = lsGet(DRAFT_KEY, null);
        const base = buildDefaultValues(null, user);
        const restored = saved ? { ...base, ...saved, email: user?.email || base.email } : base;
        setDraft(restored);
        lsSet(DRAFT_KEY, restored);
      })
      .finally(() => {
        setLoading(false);
        hydrationReady.current = true;
      });
  }, [user]);

  const mergeDraft = useCallback((partial) => {
    if (!hydrationReady.current) return;
    setDraft((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...partial };
      lsSet(DRAFT_KEY, next);
      return next;
    });
  }, []);

  const lockSection = useCallback((sectionKey) => {
    setLocks((prev) => {
      const next = { ...prev, [sectionKey]: true };
      lsSet(LOCK_KEY, next);
      return next;
    });
  }, []);

  const isLocked = useCallback((key) => !!locks[key], [locks]);

  const clearDraft = useCallback(() => {
    localStorage.removeItem(DRAFT_KEY);
    localStorage.removeItem(LOCK_KEY);
    hydrationReady.current = false;
    setDraft(null);
    setLocks({});
  }, []);

  return (
    <TherapistCtx.Provider value={{
      profileData, loadingProfile, profileError,
      draft, mergeDraft, hydrationReady,
      locks, lockSection, isLocked, clearDraft,
    }}>
      {children}
    </TherapistCtx.Provider>
  );
};

export const useTherapist = () => {
  const ctx = useContext(TherapistCtx);
  if (!ctx) throw new Error('useTherapist must be used within TherapistProvider');
  return ctx;
};