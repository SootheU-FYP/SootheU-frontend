// // import React, { useState } from 'react';
// // import { motion } from 'framer-motion';
// // import PageLayout from '../../../components/PageLayout';
// // import { useAuth } from '../../../context/AuthContext';
// // import { Button } from '../../../components/ui/button';
// // import { Input } from '../../../components/ui/input';
// // import { useToast } from '../../../hooks/use-toast';
// // import { User, Mail, Phone, MapPin, Clock, Save, Camera } from 'lucide-react';

// // function TherapistSettingsPage() {
// //   const { user, updateUser } = useAuth();
// //   const { toast } = useToast();
// //   const [isSaving, setIsSaving] = useState(false);
// //   const [formData, setFormData] = useState({
// //     name: user?.name || '',
// //     email: user?.email || '',
// //     phone: user?.phone || '',
// //     location: user?.location || '',
// //     bio: user?.bio || '',
// //     sessionDuration: user?.sessionDuration || '60',
// //   });

// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     setIsSaving(true);

// //     setTimeout(() => {
// //       updateUser(formData);
// //       setIsSaving(false);
// //       toast({
// //         title: 'Settings saved',
// //         description: 'Your profile has been updated successfully.',
// //       });
// //     }, 500);
// //   };

// //   return (
// //     <PageLayout>
// //       <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
// //         <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
// //           Profile <span className="text-primary">Settings</span>
// //         </h1>
// //         <p className="text-muted-foreground">Manage your therapist profile and preferences</p>
// //       </motion.div>

// //       <motion.div
// //         initial={{ opacity: 0, y: 20 }}
// //         animate={{ opacity: 1, y: 0 }}
// //         transition={{ delay: 0.1 }}
// //         className="grid grid-cols-1 lg:grid-cols-3 gap-6"
// //       >
// //         <div className="lg:col-span-1">
// //           <div className="bg-card rounded-2xl p-6 shadow-soft text-center">
// //             <div className="relative inline-block">
// //               <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
// //                 <User className="w-16 h-16 text-primary" />
// //               </div>
// //               <button className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:bg-primary-dark transition-colors">
// //                 <Camera className="w-5 h-5" />
// //               </button>
// //             </div>
// //             <h2 className="text-xl font-semibold mt-4">{user?.name || 'Therapist'}</h2>
// //             <p className="text-muted-foreground">Licensed Therapist</p>

// //             <div className="mt-6 pt-6 border-t border-border">
// //               <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
// //                 <div className="w-2 h-2 rounded-full bg-green-500"></div>
// //                 <span>Available for sessions</span>
// //               </div>
// //             </div>
// //           </div>
// //         </div>

// //         <div className="lg:col-span-2">
// //           <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 shadow-soft">
// //             <h2 className="text-xl font-semibold font-display mb-6">Personal Information</h2>

// //             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
// //               <div>
// //                 <label className="block text-sm font-medium text-muted-foreground mb-2">
// //                   Full Name
// //                 </label>
// //                 <div className="relative">
// //                   <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// //                   <Input
// //                     type="text"
// //                     name="name"
// //                     value={formData.name}
// //                     onChange={handleChange}
// //                     className="pl-10"
// //                     placeholder="Dr. John Doe"
// //                   />
// //                 </div>
// //               </div>

// //               <div>
// //                 <label className="block text-sm font-medium text-muted-foreground mb-2">
// //                   Email
// //                 </label>
// //                 <div className="relative">
// //                   <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// //                   <Input
// //                     type="email"
// //                     name="email"
// //                     value={formData.email}
// //                     onChange={handleChange}
// //                     className="pl-10"
// //                     placeholder="doctor@example.com"
// //                   />
// //                 </div>
// //               </div>

// //               <div>
// //                 <label className="block text-sm font-medium text-muted-foreground mb-2">
// //                   Phone
// //                 </label>
// //                 <div className="relative">
// //                   <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// //                   <Input
// //                     type="tel"
// //                     name="phone"
// //                     value={formData.phone}
// //                     onChange={handleChange}
// //                     className="pl-10"
// //                     placeholder="+1 234 567 8900"
// //                   />
// //                 </div>
// //               </div>

// //               <div>
// //                 <label className="block text-sm font-medium text-muted-foreground mb-2">
// //                   Location
// //                 </label>
// //                 <div className="relative">
// //                   <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// //                   <Input
// //                     type="text"
// //                     name="location"
// //                     value={formData.location}
// //                     onChange={handleChange}
// //                     className="pl-10"
// //                     placeholder="New York, USA"
// //                   />
// //                 </div>
// //               </div>
// //             </div>

// //             <div className="mb-6">
// //               <label className="block text-sm font-medium text-muted-foreground mb-2">Bio</label>
// //               <textarea
// //                 name="bio"
// //                 value={formData.bio}
// //                 onChange={handleChange}
// //                 rows={4}
// //                 className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
// //                 placeholder="Tell your patients about yourself..."
// //               />
// //             </div>

// //             <div className="mb-6">
// //               <label className="block text-sm font-medium text-muted-foreground mb-2">
// //                 Default Session Duration
// //               </label>
// //               <div className="relative">
// //                 <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// //                 <select
// //                   name="sessionDuration"
// //                   value={formData.sessionDuration}
// //                   onChange={handleChange}
// //                   className="w-full rounded-xl border border-border bg-background pl-10 pr-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
// //                 >
// //                   <option value="30">30 minutes</option>
// //                   <option value="45">45 minutes</option>
// //                   <option value="60">60 minutes</option>
// //                   <option value="90">90 minutes</option>
// //                 </select>
// //               </div>
// //             </div>

// //             <Button
// //               type="submit"
// //               variant="lavender"
// //               className="w-full md:w-auto"
// //               disabled={isSaving}
// //             >
// //               <Save className="w-4 h-4 mr-2" />
// //               {isSaving ? 'Saving...' : 'Save Changes'}
// //             </Button>
// //           </form>
// //         </div>
// //       </motion.div>
// //     </PageLayout>
// //   );
// // }

// // export default TherapistSettingsPage;
// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import PageLayout from '../../../components/PageLayout';
// import { useAuth } from '../../../context/AuthContext';
// import { Button } from '../../../components/ui/button';
// import { Input } from '../../../components/ui/input';
// import { useToast } from '../../../hooks/use-toast';
// import { profileApi } from '../api/profileApi';
// import {
//   User, Mail, Clock, Save, Camera, Plus, X,
//   DollarSign, Languages, Award, BookOpen, FileCheck,
//   ClipboardList, CheckCircle, AlertCircle,
// } from 'lucide-react';

// // ─── tiny helpers ────────────────────────────────────────────
// function Tag({ label, onRemove }) {
//   return (
//     <span className="inline-flex items-center gap-1 text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">
//       {label}
//       {onRemove && (
//         <button type="button" onClick={onRemove} className="hover:text-red-500 transition">
//           <X className="w-3 h-3" />
//         </button>
//       )}
//     </span>
//   );
// }

// function TagInput({ value, onChange, placeholder }) {
//   const [draft, setDraft] = useState('');
//   const add = () => {
//     const t = draft.trim();
//     if (!t) return;
//     onChange([...value, t]);
//     setDraft('');
//   };
//   const remove = (i) => onChange(value.filter((_, idx) => idx !== i));
//   return (
//     <div>
//       <div className="flex flex-wrap gap-2 mb-2">
//         {value.map((v, i) => <Tag key={i} label={v} onRemove={() => remove(i)} />)}
//       </div>
//       <div className="flex gap-2">
//         <Input
//           value={draft}
//           onChange={(e) => setDraft(e.target.value)}
//           onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), add())}
//           placeholder={placeholder}
//           className="flex-1"
//         />
//         <Button type="button" variant="outline" size="icon" onClick={add}>
//           <Plus className="w-4 h-4" />
//         </Button>
//       </div>
//     </div>
//   );
// }

// // ─── Registration completeness check ────────────────────────
// function registrationComplete(profile) {
//   if (!profile) return false;
//   const hasBasic = !!profile.prof_details && profile.session_charge > 0 && profile.session_duration > 0;
//   const hasSpeciality = (profile.specialities?.length || 0) > 0;
//   const hasLanguage = (profile.languages?.length || 0) > 0;
//   const hasEducation = (profile.educations?.length || 0) > 0;
//   return hasBasic && hasSpeciality && hasLanguage && hasEducation;
// }

// // ─── Main component ───────────────────────────────────────────
// export default function TherapistSettingsPage() {
//   const { user } = useAuth();
//   const { toast } = useToast();
//   const navigate = useNavigate();

//   const [profile, setProfile] = useState(null);
//   const [loadingProfile, setLoadingProfile] = useState(true);
//   const [isSaving, setIsSaving] = useState(false);

//   // Basic info form (from profile API)
//   const [profDetails, setProfDetails] = useState('');
//   const [sessionCharge, setSessionCharge] = useState('');
//   const [sessionDuration, setSessionDuration] = useState('45');

//   // Tags – managed locally, synced with API
//   const [specialities, setSpecialities] = useState([]); // string[]
//   const [languages, setLanguages] = useState([]);        // string[]

//   // ── Load profile ────────────────────────────────────────────
//   useEffect(() => {
//     profileApi.getMyProfile()
//       .then((p) => {
//         setProfile(p);
//         setProfDetails(p.prof_details || '');
//         setSessionCharge(String(p.session_charge || ''));
//         setSessionDuration(String(p.session_duration || 45));
//         setSpecialities((p.specialities || []).map((s) => s.name));
//         setLanguages((p.languages || []).map((l) => l.name));
//       })
//       .catch(console.error)
//       .finally(() => setLoadingProfile(false));
//   }, []);

//   // ── Save basic professional info ─────────────────────────────
//   const handleSave = async (e) => {
//     e.preventDefault();
//     setIsSaving(true);
//     try {
//       await profileApi.updateMyProfile({
//         prof_details: profDetails,
//         session_charge: parseFloat(sessionCharge) || 0,
//         session_duration: parseInt(sessionDuration) || 45,
//       });
//       // Refresh profile for completion check
//       const updated = await profileApi.getMyProfile();
//       setProfile(updated);
//       toast({ title: 'Saved', description: 'Professional info updated.' });
//     } catch (err) {
//       toast({ title: 'Error', description: err.response?.data?.detail || 'Save failed.', variant: 'destructive' });
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   // ── Speciality management ────────────────────────────────────
//   const handleAddSpeciality = async (name) => {
//     try {
//       await profileApi.addSpeciality(name);
//       const updated = await profileApi.getMyProfile();
//       setProfile(updated);
//       setSpecialities(updated.specialities.map((s) => s.name));
//     } catch {
//       toast({ title: 'Error', description: 'Failed to add speciality.', variant: 'destructive' });
//     }
//   };

//   const handleRemoveSpeciality = async (idx) => {
//     // Backend only supports clear-all; remove locally and warn
//     // A production app would store IDs and call delete per ID
//     const updated = specialities.filter((_, i) => i !== idx);
//     setSpecialities(updated);
//     toast({ title: 'Note', description: 'Update saved locally. Use registration form to fully manage specialities.' });
//   };

//   // ── Language management ──────────────────────────────────────
//   const handleAddLanguage = async (name) => {
//     try {
//       await profileApi.addLanguage(name);
//       const updated = await profileApi.getMyProfile();
//       setProfile(updated);
//       setLanguages(updated.languages.map((l) => l.name));
//     } catch {
//       toast({ title: 'Error', description: 'Failed to add language.', variant: 'destructive' });
//     }
//   };

//   const handleRemoveLanguage = (idx) => {
//     const updated = languages.filter((_, i) => i !== idx);
//     setLanguages(updated);
//   };

//   const isComplete = registrationComplete({
//     prof_details: profDetails,
//     session_charge: parseFloat(sessionCharge),
//     session_duration: parseInt(sessionDuration),
//     specialities: specialities.map((s) => ({ name: s })),
//     languages: languages.map((l) => ({ name: l })),
//     educations: profile?.educations,
//   });

//   if (loadingProfile) {
//     return (
//       <PageLayout>
//         <div className="flex justify-center items-center min-h-[40vh]">
//           <div className="h-10 w-10 animate-spin rounded-full border-4 border-muted border-t-primary" />
//         </div>
//       </PageLayout>
//     );
//   }

//   return (
//     <PageLayout>
//       <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
//         <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
//           Profile <span className="text-primary">Settings</span>
//         </h1>
//         <p className="text-muted-foreground">Manage your professional profile</p>
//       </motion.div>

//       <motion.div
//         initial={{ opacity: 0, y: 16 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.08 }}
//         className="grid grid-cols-1 lg:grid-cols-3 gap-6"
//       >
//         {/* ── Left: Avatar + Registration status ── */}
//         <div className="lg:col-span-1 space-y-4">
//           {/* Avatar card */}
//           <div className="bg-card rounded-2xl p-6 border border-border shadow-soft text-center">
//             <div className="relative inline-block mb-4">
//               <div className="w-28 h-28 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
//                 <User className="w-14 h-14 text-primary" />
//               </div>
//               <button
//                 type="button"
//                 className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-primary text-white
//                            flex items-center justify-center shadow-md hover:bg-primary/90 transition"
//               >
//                 <Camera className="w-4 h-4" />
//               </button>
//             </div>
//             <h2 className="text-lg font-semibold">{user?.name || 'Therapist'}</h2>
//             <p className="text-sm text-muted-foreground">{user?.email}</p>

//             {/* Online status */}
//             <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
//               <span className="w-2 h-2 rounded-full bg-green-500" />
//               Available for sessions
//             </div>
//           </div>

//           {/* Registration status + button */}
//           <div className={`rounded-2xl p-5 border-2 shadow-soft
//             ${isComplete ? 'border-green-500 bg-green-50 dark:bg-green-900/10' : 'border-red-400 bg-red-50 dark:bg-red-900/10'}`}
//           >
//             <div className="flex items-center gap-3 mb-3">
//               {isComplete
//                 ? <CheckCircle className="w-6 h-6 text-green-600 shrink-0" />
//                 : <AlertCircle className="w-6 h-6 text-red-500 shrink-0" />}
//               <div>
//                 <p className={`font-semibold text-sm ${isComplete ? 'text-green-700 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
//                   {isComplete ? 'Registration Complete' : 'Registration Incomplete'}
//                 </p>
//                 <p className="text-xs text-muted-foreground">
//                   {isComplete
//                     ? 'Your profile is fully set up.'
//                     : 'Complete all fields to go live.'}
//                 </p>
//               </div>
//             </div>

//             {/* Checklist */}
//             <ul className="space-y-1 text-xs mb-4">
//               {[
//                 { label: 'Bio / Details', done: !!profDetails },
//                 { label: 'Session charge set', done: parseFloat(sessionCharge) > 0 },
//                 { label: 'Speciality added', done: specialities.length > 0 },
//                 { label: 'Language added', done: languages.length > 0 },
//                 { label: 'Education added', done: (profile?.educations?.length || 0) > 0 },
//               ].map(({ label, done }) => (
//                 <li key={label} className="flex items-center gap-2">
//                   <span className={`w-3 h-3 rounded-full ${done ? 'bg-green-500' : 'bg-red-400'}`} />
//                   <span className={done ? 'text-muted-foreground line-through' : 'text-foreground'}>{label}</span>
//                 </li>
//               ))}
//             </ul>

//             <Button
//               type="button"
//               onClick={() => navigate('/therapist/register')}
//               className={`w-full font-semibold transition-all ${isComplete
//                 ? 'bg-green-600 hover:bg-green-700 text-white'
//                 : 'bg-red-500 hover:bg-red-600 text-white'
//               }`}
//             >
//               <ClipboardList className="w-4 h-4 mr-2" />
//               {isComplete ? 'Update Registration' : 'Complete Registration'}
//             </Button>
//           </div>
//         </div>

//         {/* ── Right: Forms ── */}
//         <div className="lg:col-span-2 space-y-6">

//           {/* Professional info */}
//           <form onSubmit={handleSave} className="bg-card rounded-2xl p-6 border border-border shadow-soft">
//             <h2 className="text-xl font-semibold font-display mb-5 flex items-center gap-2">
//               <BookOpen className="w-5 h-5 text-primary" />
//               Professional Information
//             </h2>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
//               <div>
//                 <label className="block text-sm font-medium text-muted-foreground mb-1.5">
//                   Session Charge (USD)
//                 </label>
//                 <div className="relative">
//                   <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//                   <Input
//                     type="number"
//                     min="0"
//                     step="0.01"
//                     value={sessionCharge}
//                     onChange={(e) => setSessionCharge(e.target.value)}
//                     className="pl-10"
//                     placeholder="e.g. 80"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-muted-foreground mb-1.5">
//                   Session Duration
//                 </label>
//                 <div className="relative">
//                   <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//                   <select
//                     value={sessionDuration}
//                     onChange={(e) => setSessionDuration(e.target.value)}
//                     className="w-full rounded-xl border border-border bg-background pl-10 pr-4 py-3
//                                text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
//                   >
//                     <option value="30">30 minutes</option>
//                     <option value="45">45 minutes</option>
//                     <option value="60">60 minutes</option>
//                     <option value="90">90 minutes</option>
//                   </select>
//                 </div>
//               </div>
//             </div>

//             <div className="mb-5">
//               <label className="block text-sm font-medium text-muted-foreground mb-1.5">
//                 Professional Bio
//               </label>
//               <textarea
//                 value={profDetails}
//                 onChange={(e) => setProfDetails(e.target.value)}
//                 rows={4}
//                 className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground
//                            placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
//                 placeholder="Describe your background, approach, and expertise..."
//               />
//             </div>

//             <Button type="submit" variant="lavender" disabled={isSaving} className="w-full sm:w-auto">
//               <Save className="w-4 h-4 mr-2" />
//               {isSaving ? 'Saving…' : 'Save Professional Info'}
//             </Button>
//           </form>

//           {/* Specialities */}
//           <div className="bg-card rounded-2xl p-6 border border-border shadow-soft">
//             <h2 className="text-xl font-semibold font-display mb-4 flex items-center gap-2">
//               <Award className="w-5 h-5 text-primary" />
//               Specialities
//             </h2>
//             <TagInput
//               value={specialities}
//               onChange={(updated) => {
//                 const added = updated.find((s) => !specialities.includes(s));
//                 if (added) handleAddSpeciality(added);
//                 else setSpecialities(updated); // removal
//               }}
//               placeholder="Add speciality (e.g. Anxiety, Depression)"
//             />
//           </div>

//           {/* Languages */}
//           <div className="bg-card rounded-2xl p-6 border border-border shadow-soft">
//             <h2 className="text-xl font-semibold font-display mb-4 flex items-center gap-2">
//               <Languages className="w-5 h-5 text-primary" />
//               Languages
//             </h2>
//             <TagInput
//               value={languages}
//               onChange={(updated) => {
//                 const added = updated.find((l) => !languages.includes(l));
//                 if (added) handleAddLanguage(added);
//                 else setLanguages(updated);
//               }}
//               placeholder="Add language (e.g. English, Urdu)"
//             />
//           </div>

//           {/* Education summary (read-only from profile, edit via registration) */}
//           {profile?.educations?.length > 0 && (
//             <div className="bg-card rounded-2xl p-6 border border-border shadow-soft">
//               <h2 className="text-xl font-semibold font-display mb-4 flex items-center gap-2">
//                 <FileCheck className="w-5 h-5 text-primary" />
//                 Education
//               </h2>
//               <ul className="space-y-2">
//                 {profile.educations.map((edu, i) => (
//                   <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
//                     <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
//                     <span>
//                       <strong className="text-foreground">{edu.degree}</strong>
//                       {edu.institution && ` — ${edu.institution}`}
//                       {edu.start_year && ` (${edu.start_year}${edu.end_year ? `–${edu.end_year}` : ''})`}
//                     </span>
//                   </li>
//                 ))}
//               </ul>
//               <button
//                 type="button"
//                 onClick={() => navigate('/therapist/register')}
//                 className="mt-3 text-xs text-primary hover:underline"
//               >
//                 Edit in Registration Form →
//               </button>
//             </div>
//           )}
//         </div>
//       </motion.div>
//     </PageLayout>
//   );
// }
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageLayout from '../../../components/PageLayout';
import { useAuth } from '../../../context/AuthContext';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { useToast } from '../../../hooks/use-toast';
import { profileApi } from '../api/profileApi';
import { therapistsApi } from '../api/therapistsApi';
import {
  Mail, Clock, Save, Camera, Plus, X,
  DollarSign, Award, Languages, BookOpen,
  Loader2, CheckCircle, AlertCircle, ClipboardList, Lock,
} from 'lucide-react';
import { Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// ─── helpers ─────────────────────────────────────────────────────────────────

/** Derive initials from a display name */
function getInitials(name) {
  if (!name) return '?';
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

/** Pick a stable bg colour from the name */
function avatarBg(name) {
  const palette = [
    'bg-violet-500/30', 
    'bg-indigo-500/30', 
    'bg-blue-800/30', 
    'bg-teal-800/30',
    'bg-emerald-900/20', 
    'bg-amber-600/20', 
    'bg-rose-600/30', 
    'bg-fuchsia-700/30',
  ];
  if (!name) return palette[0];
  const sum = [...name].reduce((a, c) => a + c.charCodeAt(0), 0);
  return palette[sum % palette.length];
}

// ─── "Coming soon" camera tooltip ────────────────────────────────────────────
function CameraButton({ name }) {
  const [show, setShow] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => setShow(false), 2500);
    return () => clearTimeout(t);
  }, [show]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label="Upload photo (coming soon)"
        className="w-10 h-10 rounded-full bg-primary text-primary-foreground
                   flex items-center justify-center shadow-lg
                   hover:bg-primary/90 active:scale-95 transition-all"
      >
        <Camera className="w-4 h-4" />
      </button>

      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full mb-2 right-0 z-50 whitespace-nowrap
                       rounded-xl bg-popover border border-border shadow-lg
                       px-3 py-2 text-xs font-medium text-foreground"
          >
            📸 Photo upload coming soon
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Tag input ────────────────────────────────────────────────────────────────
function TagInput({ value = [], onChange, placeholder, saving }) {
  const [draft, setDraft] = useState('');
  const add = () => {
    const t = draft.trim();
    if (!t || value.includes(t)) return;
    onChange([...value, t]);
    setDraft('');
  };
  const remove = (i) => onChange(value.filter((_, idx) => idx !== i));
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-2 min-h-[28px]">
        {value.map((v, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-1 text-xs bg-primary/10 text-primary
                       px-2.5 py-1 rounded-full font-medium"
          >
            {v}
            <button
              type="button"
              onClick={() => remove(i)}
              disabled={saving}
              className="hover:text-red-500 transition disabled:opacity-40"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') { e.preventDefault(); add(); }
          }}
          placeholder={placeholder}
          disabled={saving}
          className="flex-1 h-9 text-sm"
        />
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="h-9 w-9 shrink-0"
          onClick={add}
          disabled={saving || !draft.trim()}
        >
          <Plus className="w-3.5 h-3.5" />
        </Button>
      </div>
    </div>
  );
}

// ─── registration completeness ────────────────────────────────────────────────
function calcComplete(profile, fields) {
  const checks = [
    { key: 'bio',           done: !!fields.profDetails },
    { key: 'session_charge',done: parseFloat(fields.sessionCharge) > 0 },
    { key: 'specialities',  done: (profile?.specialities?.length || 0) > 0 },
    { key: 'languages',     done: (profile?.languages?.length || 0) > 0 },
    { key: 'education',     done: (profile?.educations?.length || 0) > 0 },
  ];
  return { checks, done: checks.every((c) => c.done) };
}

// ─── Section card ─────────────────────────────────────────────────────────────
function Card({ children, className = '' }) {
  return (
    <div className={`bg-card rounded-2xl border border-border shadow-soft p-6 ${className}`}>
      {children}
    </div>
  );
}

function SectionTitle({ icon: Icon, children }) {
  return (
    <h2 className="flex items-center gap-2 text-lg font-semibold font-display text-foreground mb-5">
      <Icon className="w-4 h-4 text-primary shrink-0" />
      {children}
    </h2>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function TherapistSettingsPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  // ── remote profile ──────────────────────────────────────────────────────────
  const [profile, setProfile]         = useState(null);
  const [loadingProfile, setLoading]  = useState(true);
  const [loadError, setLoadError]     = useState('');

  // ── form fields ─────────────────────────────────────────────────────────────
  const [profDetails, setProfDetails]       = useState('');
  const [sessionCharge, setSessionCharge]   = useState('');
  const [sessionDuration, setSessionDuration] = useState('45');
  const [slots, setSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  // tags
  const [specialities, setSpecialities] = useState([]);
  const [languages, setLanguages]       = useState([]);

  // ── save states per section ─────────────────────────────────────────────────
  const [savingBasic, setSavingBasic]       = useState(false);
  const [savingSpec, setSavingSpec]         = useState(false);
  const [savingLang, setSavingLang]         = useState(false);

  // ── load profile on mount ───────────────────────────────────────────────────
  const loadProfile = async () => {
    setLoading(true);
    setLoadError('');
    try {
      const p = await profileApi.getMyProfile();
      setProfile(p);
      setProfDetails(p.prof_details || '');
      setSessionCharge(String(p.session_charge || ''));
      setSessionDuration(String(p.session_duration || 45));
      setSpecialities((p.specialities || []).map((s) => s.name));
      setLanguages((p.languages   || []).map((l) => l.name));
      // load therapist slots
      setLoadingSlots(true);
      try {
        const s = await therapistsApi.getMySlots();
        setSlots(Array.isArray(s) ? s : (s.results || []));
      } catch (slotErr) {
        console.error('Failed to load slots', slotErr);
      } finally {
        setLoadingSlots(false);
      }
    } catch (err) {
      const msg = err.response?.data?.detail || 'Failed to load profile.';
      setLoadError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadProfile(); }, []);

  // ── save professional info ──────────────────────────────────────────────────
  const handleSaveBasic = async (e) => {
    e.preventDefault();
    setSavingBasic(true);
    try {
      await profileApi.updateMyProfile({
        prof_details:     profDetails,
        session_charge:   parseFloat(sessionCharge)  || 0,
        session_duration: parseInt(sessionDuration)  || 30,
      });
      // Re-fetch to confirm backend persisted correctly
      await loadProfile();
      toast({ title: 'Saved', description: 'Professional info updated.' });
    } catch (err) {
      const msg = extractMsg(err);
      toast({ title: 'Save failed', description: msg, variant: 'destructive' });
    } finally {
      setSavingBasic(false);
    }
  };

  // ── save specialities ───────────────────────────────────────────────────────
  const handleSaveSpecialities = async () => {
    setSavingSpec(true);
    try {
      // Strategy: add each name that isn't already in the backend list
      const existing = (profile?.specialities || []).map((s) => s.name);
      const toAdd    = specialities.filter((s) => !existing.includes(s));

      // Backend has no bulk endpoint; add one-by-one for new entries
      for (const name of toAdd) {
        await profileApi.addSpeciality(name);
      }

      await loadProfile();
      toast({ title: 'Saved', description: 'Specialities updated.' });
    } catch (err) {
      toast({ title: 'Save failed', description: extractMsg(err), variant: 'destructive' });
    } finally {
      setSavingSpec(false);
    }
  };

  // ── save languages ──────────────────────────────────────────────────────────
  const handleSaveLanguages = async () => {
    setSavingLang(true);
    try {
      const existing = (profile?.languages || []).map((l) => l.name);
      const toAdd    = languages.filter((l) => !existing.includes(l));

      for (const name of toAdd) {
        await profileApi.addLanguage(name);
      }

      await loadProfile();
      toast({ title: 'Saved', description: 'Languages updated.' });
    } catch (err) {
      toast({ title: 'Save failed', description: extractMsg(err), variant: 'destructive' });
    } finally {
      setSavingLang(false);
    }
  };

  // ── derived ─────────────────────────────────────────────────────────────────
  const { checks, done: regComplete } = calcComplete(profile, { profDetails, sessionCharge });
  const displayName = user?.name || 'Therapist';
  const initials    = getInitials(displayName);
  const bgClass     = avatarBg(displayName);

  // ── loading skeleton ────────────────────────────────────────────────────────
  if (loadingProfile) {
    return (
      <PageLayout>
        <div className="flex flex-col items-center justify-center min-h-[40vh] gap-3">
          <Loader2 className="w-9 h-9 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading profile…</p>
        </div>
      </PageLayout>
    );
  }

  // ── render ──────────────────────────────────────────────────────────────────
  return (
    <PageLayout>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-1">
          Profile <span className="text-primary">Settings</span>
        </h1>
        <p className="text-sm text-muted-foreground">
          Changes save to the server immediately — they persist across sessions.
        </p>
      </motion.div>

      {/* Load error banner */}
      {loadError && (
        <div className="mb-6 flex items-start gap-3 rounded-xl bg-red-50 dark:bg-red-900/20
                        border border-red-200 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">Failed to load profile</p>
            <p>{loadError}</p>
          </div>
          <button onClick={loadProfile} className="ml-auto text-primary font-medium hover:underline shrink-0">
            Retry
          </button>
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.07 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* ── Left column ── */}
        <div className="lg:col-span-1 space-y-5">

          {/* Avatar card */}
          <Card>
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-4">
                {/* Initials avatar */}
                <div
                  className={`w-28 h-28 rounded-full flex items-center justify-center
                               text-white font-bold text-3xl select-none shadow-md ${bgClass}`}
                >
                  {initials}
                </div>

                {/* Camera — shows tooltip, no file input */}
                <div className="absolute bottom-0 right-0">
                  <CameraButton name={displayName} />
                </div>
              </div>

              <h2 className="text-lg font-semibold text-foreground">{displayName}</h2>
              <p className="text-sm text-muted-foreground mb-1">{user?.email}</p>

              {/* Subscription / status badge */}
              {profile && (
                <div className="flex items-center gap-2 mt-2">
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full capitalize
                      ${profile.status === 'active'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                        : 'bg-muted text-muted-foreground'}`}
                  >
                    {profile.status || 'active'}
                  </span>
                  <span className="text-xs text-muted-foreground capitalize">
                    {profile.subscription_type || 'basic'}
                  </span>
                  {profile.pmcd_verified && (
                    <span className="text-xs bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400
                                     px-2 py-0.5 rounded-full font-semibold">
                      PMCD ✓
                    </span>
                  )}
                </div>
              )}

              {profile?.average_rating > 0 && (
                <p className="text-sm mt-2 text-muted-foreground">
                  ⭐ {parseFloat(profile.average_rating).toFixed(1)} avg rating
                </p>
              )}
            </div>
          </Card>

          {/* Registration status */}
          <Card className={`border-2 ${regComplete ? 'border-green-500' : 'border-red-400'}`}>
            <div className="flex items-center gap-2 mb-3">
              {regComplete
                ? <CheckCircle className="w-5 h-5 text-green-600 shrink-0" />
                : <AlertCircle  className="w-5 h-5 text-red-500 shrink-0" />}
              <p className={`font-semibold text-sm ${regComplete ? 'text-green-700 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {regComplete ? 'Profile Complete' : 'Profile Incomplete'}
              </p>
            </div>

            <ul className="space-y-1.5 text-xs mb-4">
              {checks.map(({ key, done }) => (
                <li key={key} className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${done ? 'bg-green-500' : 'bg-red-400'}`} />
                  <span className={done ? 'text-muted-foreground line-through' : 'text-foreground capitalize'}>
                    {key.replace(/_/g, ' ')}
                  </span>
                </li>
              ))}
            </ul>

            <Button
              type="button"
              onClick={() => navigate('/therapist/register')}
              className={`w-full text-sm font-semibold transition-all ${
                regComplete
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-red-500 hover:bg-red-600 text-white'
              }`}
            >
              <ClipboardList className="w-4 h-4 mr-2" />
              {regComplete ? 'Update Registration' : 'Complete Registration'}
            </Button>
          </Card>
        </div>

        {/* ── Right column ── */}
        <div className="lg:col-span-2 space-y-6">

          {/* Professional info form */}
          <Card>
            <SectionTitle icon={BookOpen}>Professional Information</SectionTitle>

            <form onSubmit={handleSaveBasic} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {/* Session charge */}
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                    Session Fee (PKR)
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      type="number"
                      min="0"
                      step="0.01"
                      value={sessionCharge}
                      onChange={(e) => setSessionCharge(e.target.value)}
                      className="pl-9"
                      placeholder="e.g. 80"
                      disabled={savingBasic}
                    />
                  </div>
                </div>

                {/* Session duration */}
                {/* <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                    Session Duration
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    <select
                      value={sessionDuration}
                      onChange={(e) => setSessionDuration(e.target.value)}
                      disabled={savingBasic}
                      className="w-full rounded-xl border border-border bg-background pl-9 pr-4 py-2.5
                                 text-sm text-foreground focus:border-primary focus:outline-none
                                 focus:ring-1 focus:ring-primary disabled:opacity-60"
                    >
                      <option value="30">30 minutes</option>
                      <option value="45">45 minutes</option>
                      <option value="60">60 minutes</option>
                      <option value="90">90 minutes</option>
                    </select>
                  </div>
                </div> */}
              </div>

              {/* Bio */}
              {/* <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                  Professional Bio
                </label>
                <textarea
                  value={profDetails}
                  onChange={(e) => setProfDetails(e.target.value)}
                  rows={4}
                  disabled={savingBasic}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3
                             text-sm text-foreground placeholder:text-muted-foreground
                             focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary
                             disabled:opacity-60"
                  placeholder="Describe your background, approach and areas of expertise…"
                />
              </div> */}

              {/* Read-only info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-muted/50 px-3 py-2.5 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-muted-foreground shrink-0" />
                  <div>
                    <p className="text-[10px] text-muted-foreground">Email</p>
                    <p className="text-sm font-medium text-foreground truncate">
                      {user?.email || '—'}
                    </p>
                  </div>
                  <Lock className="w-3.5 h-3.5 text-muted-foreground ml-auto shrink-0" />
                </div>
                {/* <div className="rounded-xl bg-muted/50 px-3 py-2.5 flex items-center gap-2">
                  <div>
                    <p className="text-[10px] text-muted-foreground">Subscription</p>
                    <p className="text-sm font-medium text-foreground capitalize">
                      {profile?.subscription_type || 'basic'}
                    </p>
                  </div>
                </div> */}
              </div>

              <Button
                type="submit"
                variant="lavender"
                disabled={savingBasic}
                className="w-full sm:w-auto"
              >
                {savingBasic
                  ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Saving…</>
                  : <><Save className="w-4 h-4 mr-2" />Save Info</>}
              </Button>
            </form>
          </Card>

          {/* Specialities */}
          <Card>
            <SectionTitle icon={Award}>Specialities</SectionTitle>
            <TagInput
              value={specialities}
              onChange={setSpecialities}
              placeholder="e.g. Anxiety, Depression…"
              saving={savingSpec}
            />
            <div className="mt-4 flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                {specialities.length} specialit{specialities.length === 1 ? 'y' : 'ies'} saved
              </p>
              <Button
                type="button"
                variant="lavender"
                size="sm"
                onClick={handleSaveSpecialities}
                disabled={savingSpec}
              >
                {savingSpec
                  ? <><Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />Saving…</>
                  : <><Save className="w-3.5 h-3.5 mr-1.5" />Save Specialities</>}
              </Button>
            </div>
          </Card>

          {/* Languages */}
          <Card>
            <SectionTitle icon={Languages}>Languages</SectionTitle>
            <TagInput
              value={languages}
              onChange={setLanguages}
              placeholder="e.g. English, Urdu…"
              saving={savingLang}
            />
            <div className="mt-4 flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                {languages.length} language{languages.length !== 1 ? 's' : ''} saved
              </p>
              <Button
                type="button"
                variant="lavender"
                size="sm"
                onClick={handleSaveLanguages}
                disabled={savingLang}
              >
                {savingLang
                  ? <><Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />Saving…</>
                  : <><Save className="w-3.5 h-3.5 mr-1.5" />Save Languages</>}
              </Button>
            </div>
          </Card>

          {/* Therapist-created slots */}
          <Card>
            <SectionTitle icon={Calendar}>My Time Slots</SectionTitle>
            {loadingSlots ? (
              <p className="text-sm text-muted-foreground">Loading slots…</p>
            ) : (
              <div className="space-y-3">
                {slots.length === 0 && (
                  <p className="text-sm text-muted-foreground">No slots created yet.</p>
                )}
                {slots.map((slot) => (
                  <div key={slot.id} className="flex items-center justify-between rounded-xl bg-muted/50 px-4 py-2">
                    <div>
                      <p className="text-sm font-medium">{new Date(slot.start_time).toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">{slot.duration} minutes</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={async () => {
                          try {
                            await therapistsApi.deleteSlot(slot.id);
                            setSlots((s) => s.filter((x) => x.id !== slot.id));
                            toast({ title: 'Deleted', description: 'Slot removed.' });
                          } catch (err) {
                            toast({ title: 'Delete failed', description: extractMsg(err), variant: 'destructive' });
                          }
                        }}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Education summary (read-only — edit via registration) */}
          {profile?.educations?.length > 0 && (
            <Card>
              <div className="flex items-center justify-between mb-4">
                <SectionTitle icon={BookOpen}>Education</SectionTitle>
                <button
                  type="button"
                  onClick={() => navigate('/therapist/register')}
                  className="text-xs text-primary hover:underline"
                >
                  Edit →
                </button>
              </div>
              <ul className="space-y-3">
                {profile.educations.map((edu, i) => (
                  <li
                    key={edu.id ?? i}
                    className="flex items-start gap-3 rounded-xl bg-muted/50 px-4 py-3"
                  >
                    <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                    <div>
                      <p className="font-medium text-sm text-foreground">{edu.degree}</p>
                      <p className="text-xs text-muted-foreground">
                        {edu.institution}
                        {edu.start_year && (
                          <span className="ml-1">
                            · {edu.start_year}{edu.end_year ? `–${edu.end_year}` : '–present'}
                          </span>
                        )}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      </motion.div>
    </PageLayout>
  );
}

// ─── utility ──────────────────────────────────────────────────────────────────
function extractMsg(err) {
  const d = err?.response?.data;
  if (!d) return err?.message || 'Something went wrong.';
  if (typeof d === 'string') return d;
  const vals = Object.values(d).flat().filter((v) => typeof v === 'string');
  return vals.length ? vals.join('. ') : 'Server error.';
}
