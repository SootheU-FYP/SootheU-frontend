// import React from 'react';
// import { useFieldArray } from 'react-hook-form';
// import CalendarPicker from '../CalendarPicker';
// import { Plus, X, Lock, Briefcase, Award, Star, Wrench, FileText } from 'lucide-react';

// const inputCls =
//   'w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground ' +
//   'focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition';

// const textareaCls = `${inputCls} min-h-[88px] resize-y`;

// function Section({ icon: Icon, title, children }) {
//   return (
//     <section className="space-y-4">
//       <div className="flex items-center gap-2 pb-2 border-b border-border">
//         <Icon className="w-5 h-5 text-primary" />
//         <h3 className="font-semibold text-base text-foreground">{title}</h3>
//       </div>
//       {children}
//     </section>
//   );
// }

// function AddBtn({ onClick, label }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="w-full flex items-center justify-center gap-2 py-2.5 border-2 border-dashed
//                  border-primary/50 rounded-xl text-primary text-sm font-medium hover:bg-primary/5 transition"
//     >
//       <Plus className="w-4 h-4" /> {label}
//     </button>
//   );
// }

// function RemoveBtn({ onClick }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="w-7 h-7 rounded-full border-2 border-destructive text-destructive
//                  flex items-center justify-center hover:bg-destructive hover:text-white transition shrink-0"
//     >
//       <X className="w-3.5 h-3.5" />
//     </button>
//   );
// }

// export default function Step4Experience({ control, register, watch, setValue }) {
//   const exp   = useFieldArray({ control, name: 'experience' });
//   const certs = useFieldArray({ control, name: 'certificates' });
//   const achs  = useFieldArray({ control, name: 'achievements' });
//   const skills= useFieldArray({ control, name: 'skills' });
//   const other = useFieldArray({ control, name: 'otherProfessionalInfo' });

//   return (
//     <div className="space-y-10">

//       {/* ── EXPERIENCE ── */}
//       <Section icon={Briefcase} title="Work Experience">
//         {exp.fields.map((field, i) => {
//           const locked   = !!field._locked;
//           const start    = watch(`experience.${i}.startDate`);
//           const current  = watch(`experience.${i}.currentlyWorking`);

//           return (
//             <div key={field.id}
//                  className={`rounded-xl border-2 p-4 ${locked
//                    ? 'border-amber-200 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/10'
//                    : 'border-border bg-card'}`}>
//               <div className="flex items-center justify-between mb-3">
//                 <span className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
//                   {locked && <Lock className="w-3.5 h-3.5 text-amber-600" />}
//                   Experience {i + 1}
//                 </span>
//                 {!locked && <RemoveBtn onClick={() => exp.remove(i)} />}
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                 <div>
//                   <label className="block text-xs font-medium mb-1">Organisation *</label>
//                   <input {...register(`experience.${i}.organizationName`)}
//                          readOnly={locked} className={inputCls} placeholder="Company name" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-medium mb-1">Designation *</label>
//                   <input {...register(`experience.${i}.designation`)}
//                          readOnly={locked} className={inputCls} placeholder="Job title" />
//                 </div>
//                 {!locked && (
//                   <>
//                     <div>
//                       <label className="block text-xs font-medium mb-1">Start Date</label>
//                       <CalendarPicker value={start}
//                         onChange={(d) => setValue(`experience.${i}.startDate`, d)} />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-medium mb-1">End Date</label>
//                       <CalendarPicker
//                         value={current ? 'current' : watch(`experience.${i}.endDate`)}
//                         onChange={(d) => {
//                           if (d === 'current') {
//                             setValue(`experience.${i}.currentlyWorking`, true);
//                             setValue(`experience.${i}.endDate`, '');
//                           } else {
//                             setValue(`experience.${i}.currentlyWorking`, false);
//                             setValue(`experience.${i}.endDate`, d);
//                           }
//                         }}
//                         minDate={start}
//                         allowCurrent
//                       />
//                     </div>
//                   </>
//                 )}
//               </div>
//             </div>
//           );
//         })}
//         <AddBtn onClick={() => exp.append({
//           _locked: false, organizationName: '', designation: '',
//           startDate: '', endDate: '', currentlyWorking: false
//         })} label="Add Experience" />
//       </Section>

//       {/* ── CERTIFICATES ── */}
//       <Section icon={Award} title="Certificates">
//         {certs.fields.map((field, i) => {
//           const locked = !!field._locked;
//           return (
//             <div key={field.id}
//                  className={`rounded-xl border-2 p-4 ${locked
//                    ? 'border-amber-200 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/10'
//                    : 'border-border bg-card'}`}>
//               <div className="flex items-center justify-between mb-3">
//                 <span className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
//                   {locked && <Lock className="w-3.5 h-3.5 text-amber-600" />}
//                   Certificate {i + 1}
//                 </span>
//                 {!locked && <RemoveBtn onClick={() => certs.remove(i)} />}
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                 <input {...register(`certificates.${i}.title`)} readOnly={locked}
//                        className={inputCls} placeholder="Certificate title" />
//                 <input {...register(`certificates.${i}.issuer`)} readOnly={locked}
//                        className={inputCls} placeholder="Issuing body" />
//                 <input type="date" {...register(`certificates.${i}.date`)} readOnly={locked}
//                        className={inputCls} />
//               </div>
//             </div>
//           );
//         })}
//         <AddBtn onClick={() => certs.append({ _locked: false, title: '', issuer: '', date: '' })}
//                 label="Add Certificate" />
//       </Section>

//       {/* ── ACHIEVEMENTS ── */}
//       <Section icon={Star} title="Achievements">
//         {achs.fields.map((field, i) => {
//           const locked = !!field._locked;
//           return (
//             <div key={field.id}
//                  className={`rounded-xl border-2 p-4 ${locked
//                    ? 'border-amber-200 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/10'
//                    : 'border-border bg-card'}`}>
//               <div className="flex items-center justify-between mb-3">
//                 <span className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
//                   {locked && <Lock className="w-3.5 h-3.5 text-amber-600" />}
//                   Achievement {i + 1}
//                 </span>
//                 {!locked && <RemoveBtn onClick={() => achs.remove(i)} />}
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                 <input {...register(`achievements.${i}.title`)} readOnly={locked}
//                        className={inputCls} placeholder="Title" />
//                 <input type="date" {...register(`achievements.${i}.date`)} readOnly={locked}
//                        className={inputCls} />
//                 <div className="md:col-span-2">
//                   <textarea {...register(`achievements.${i}.description`)} readOnly={locked}
//                             className={textareaCls} placeholder="Description" />
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//         <AddBtn onClick={() => achs.append({ _locked: false, title: '', description: '', date: '' })}
//                 label="Add Achievement" />
//       </Section>

//       {/* ── SKILLS ── */}
//       <Section icon={Wrench} title="Skills">
//         {skills.fields.map((field, i) => (
//           <div key={field.id} className="flex items-center gap-3 rounded-xl border-2 border-border bg-card p-3">
//             <input {...register(`skills.${i}.skill`)} className={`${inputCls} flex-1`}
//                    placeholder="Skill name" />
//             <select {...register(`skills.${i}.level`)} className="rounded-xl border-2 border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:border-primary">
//               <option value="">Level</option>
//               <option value="beginner">Beginner</option>
//               <option value="intermediate">Intermediate</option>
//               <option value="expert">Expert</option>
//             </select>
//             <RemoveBtn onClick={() => skills.remove(i)} />
//           </div>
//         ))}
//         <AddBtn onClick={() => skills.append({ skill: '', level: '' })} label="Add Skill" />
//       </Section>

//       {/* ── OTHER ── */}
//       <Section icon={FileText} title="Other Professional Info">
//         {other.fields.map((field, i) => (
//           <div key={field.id} className="rounded-xl border-2 border-border bg-card p-4">
//             <div className="flex items-center justify-between mb-3">
//               <span className="text-sm font-medium text-muted-foreground">Info {i + 1}</span>
//               <RemoveBtn onClick={() => other.remove(i)} />
//             </div>
//             <div className="grid grid-cols-1 gap-3">
//               <input {...register(`otherProfessionalInfo.${i}.title`)} className={inputCls} placeholder="Title" />
//               <textarea {...register(`otherProfessionalInfo.${i}.description`)} className={textareaCls} placeholder="Description" />
//             </div>
//           </div>
//         ))}
//         <AddBtn onClick={() => other.append({ title: '', description: '' })} label="Add Info" />
//       </Section>

//     </div>
//   );
// }



import React from 'react';
import { useFieldArray } from 'react-hook-form';
import { Plus, X, Lock, Briefcase, Award, Star, Wrench, FileText } from 'lucide-react';

const inputCls = (locked = false) =>
  `w-full px-4 py-3 rounded-xl border-2 bg-background text-foreground transition
   focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20
   border-border
   ${locked ? 'opacity-60 cursor-not-allowed bg-muted' : ''}`;

const textareaCls = (locked = false) => `${inputCls(locked)} min-h-[88px] resize-y`;

function Section({ icon: Icon, title, children }) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2 pb-2 border-b border-border">
        <Icon className="w-5 h-5 text-primary" />
        <h3 className="font-semibold text-base text-foreground">{title}</h3>
      </div>
      {children}
    </section>
  );
}

function AddBtn({ onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center justify-center gap-2 py-2.5 border-2 border-dashed
                 border-primary/50 rounded-xl text-primary text-sm font-medium hover:bg-primary/5 transition"
    >
      <Plus className="w-4 h-4" /> {label}
    </button>
  );
}

function RemoveBtn({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-7 h-7 rounded-full border-2 border-destructive text-destructive
                 flex items-center justify-center hover:bg-destructive hover:text-white transition shrink-0"
    >
      <X className="w-3.5 h-3.5" />
    </button>
  );
}

export default function Step4Experience({ control, register, watch, setValue }) {
  const exp = useFieldArray({ control, name: 'experience' });
  const certs = useFieldArray({ control, name: 'certificates' });
  const achs = useFieldArray({ control, name: 'achievements' });
  const skills = useFieldArray({ control, name: 'skills' });
  const other = useFieldArray({ control, name: 'otherProfessionalInfo' });

  const currentYear = new Date().getFullYear();

  return (
    <div className="space-y-10">

      {/* ── EXPERIENCE ── */}
      <Section icon={Briefcase} title="Work Experience">
        {exp.fields.map((field, i) => {
          const locked = !!field._locked;
          const start = watch(`experience.${i}.startDate`);
          const current = watch(`experience.${i}.currentlyWorking`);

          return (
            <div
              key={field.id}
              className={`rounded-xl border-2 p-4 ${locked
                ? 'border-amber-200 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/10'
                : 'border-border bg-card'}`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                  {locked && <Lock className="w-3.5 h-3.5 text-amber-600" />}
                  Experience {i + 1}
                </span>
                {!locked && <RemoveBtn onClick={() => exp.remove(i)} />}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1">Organisation *</label>
                  <input
                    {...register(`experience.${i}.organizationName`)}
                    readOnly={locked}
                    className={inputCls(locked)}
                    placeholder="Company name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Designation *</label>
                  <input
                    {...register(`experience.${i}.designation`)}
                    readOnly={locked}
                    className={inputCls(locked)}
                    placeholder="Job title"
                  />
                </div>
                {!locked && (
                  <>
                    <div>
                      <label className="block text-xs font-medium mb-1">Start Date</label>
                      <input
                        type="month"
                        {...register(`experience.${i}.startDate`)}
                        className={inputCls(false)}
                        placeholder="2020-01"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">End Date</label>
                      <div className="flex gap-2 items-center">
                        <input
                          type="month"
                          {...register(`experience.${i}.endDate`)}
                          disabled={current}
                          className={`${inputCls(false)} flex-1`}
                          placeholder="2023-12"
                        />
                        <label className="flex items-center gap-1 text-sm whitespace-nowrap">
                          <input
                            type="checkbox"
                            {...register(`experience.${i}.currentlyWorking`)}
                            className="w-4 h-4"
                          />
                          Current
                        </label>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}
        <AddBtn
          onClick={() => exp.append({
            _locked: false,
            organizationName: '',
            designation: '',
            startDate: '',
            endDate: '',
            currentlyWorking: false
          })}
          label="Add Experience"
        />
      </Section>

      {/* ── CERTIFICATES ── */}
      <Section icon={Award} title="Certificates">
        {certs.fields.map((field, i) => {
          const locked = !!field._locked;
          return (
            <div
              key={field.id}
              className={`rounded-xl border-2 p-4 ${locked
                ? 'border-amber-200 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/10'
                : 'border-border bg-card'}`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                  {locked && <Lock className="w-3.5 h-3.5 text-amber-600" />}
                  Certificate {i + 1}
                </span>
                {!locked && <RemoveBtn onClick={() => certs.remove(i)} />}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1">Title *</label>
                  <input
                    {...register(`certificates.${i}.title`)}
                    readOnly={locked}
                    className={inputCls(locked)}
                    placeholder="Certificate title"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Issuer *</label>
                  <input
                    {...register(`certificates.${i}.issuer`)}
                    readOnly={locked}
                    className={inputCls(locked)}
                    placeholder="Issuing body"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Issued Date *</label>
                  <input
                    type="date"
                    {...register(`certificates.${i}.issued_date`)}
                    readOnly={locked}
                    className={inputCls(locked)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Expiry Date</label>
                  <input
                    type="date"
                    {...register(`certificates.${i}.expiry_date`)}
                    readOnly={locked}
                    className={inputCls(locked)}
                  />
                </div>
              </div>
            </div>
          );
        })}
        <AddBtn
          onClick={() => certs.append({
            _locked: false,
            title: '',
            issuer: '',
            issued_date: '',
            expiry_date: ''
          })}
          label="Add Certificate"
        />
      </Section>

      {/* ── ACHIEVEMENTS ── */}
      <Section icon={Star} title="Achievements">
        {achs.fields.map((field, i) => {
          const locked = !!field._locked;
          return (
            <div
              key={field.id}
              className={`rounded-xl border-2 p-4 ${locked
                ? 'border-amber-200 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/10'
                : 'border-border bg-card'}`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                  {locked && <Lock className="w-3.5 h-3.5 text-amber-600" />}
                  Achievement {i + 1}
                </span>
                {!locked && <RemoveBtn onClick={() => achs.remove(i)} />}
              </div>
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1">Title *</label>
                  <input
                    {...register(`achievements.${i}.title`)}
                    readOnly={locked}
                    className={inputCls(locked)}
                    placeholder="Achievement title"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Achieved Date</label>
                  <input
                    type="date"
                    {...register(`achievements.${i}.achieved_date`)}
                    readOnly={locked}
                    className={inputCls(locked)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Description</label>
                  <textarea
                    {...register(`achievements.${i}.description`)}
                    readOnly={locked}
                    className={textareaCls(locked)}
                    rows="3"
                    placeholder="Describe your achievement..."
                  />
                </div>
              </div>
            </div>
          );
        })}
        <AddBtn
          onClick={() => achs.append({
            _locked: false,
            title: '',
            description: '',
            achieved_date: ''
          })}
          label="Add Achievement"
        />
      </Section>

      {/* ── SKILLS ── */}
      <Section icon={Wrench} title="Skills">
        {skills.fields.map((field, i) => (
          <div key={field.id} className="flex items-center gap-3 rounded-xl border-2 border-border bg-card p-3">
            <input
              {...register(`skills.${i}.skill`)}
              className={`${inputCls(false)} flex-1`}
              placeholder="Skill name"
            />
            <select
              {...register(`skills.${i}.level`)}
              className="rounded-xl border-2 border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
            >
              <option value="">Level</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
              <option value="expert">Expert</option>
            </select>
            <RemoveBtn onClick={() => skills.remove(i)} />
          </div>
        ))}
        <AddBtn
          onClick={() => skills.append({ skill: '', level: '' })}
          label="Add Skill"
        />
      </Section>

      {/* ── OTHER PROFESSIONAL INFO ── */}
      <Section icon={FileText} title="Other Professional Info">
        {other.fields.map((field, i) => (
          <div key={field.id} className="rounded-xl border-2 border-border bg-card p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-muted-foreground">Info {i + 1}</span>
              <RemoveBtn onClick={() => other.remove(i)} />
            </div>
            <div className="grid grid-cols-1 gap-3">
              <input
                {...register(`otherProfessionalInfo.${i}.title`)}
                className={inputCls(false)}
                placeholder="Title"
              />
              <textarea
                {...register(`otherProfessionalInfo.${i}.description`)}
                className={textareaCls(false)}
                rows="3"
                placeholder="Description"
              />
            </div>
          </div>
        ))}
        <AddBtn
          onClick={() => other.append({ title: '', description: '' })}
          label="Add Professional Info"
        />
      </Section>

    </div>
  );
}