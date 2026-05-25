// import React from 'react'
// import { useFieldArray } from 'react-hook-form'
// import CalendarPicker from '../CalendarPicker'

// function Step4Experience({ control, register, watch, setValue }) {
//   const sections = {
//     experience: useFieldArray({ control, name: 'experience' }),
//     certificates: useFieldArray({ control, name: 'certificates' }),
//     achievements: useFieldArray({ control, name: 'achievements' }),
//     skills: useFieldArray({ control, name: 'skills' }),
//     other: useFieldArray({ control, name: 'otherProfessionalInfo' }),
//   }

//   const inputBase =
//     'w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition'
//   const textareaBase = `${inputBase} min-h-[100px] resize-y`
//   const selectBase = `${inputBase} appearance-none pr-10`
//   const cardBase =
//     'bg-primary/10 border-2 border-border rounded-2xl p-5 mb-5 animate-scale-in'
//   const headerBase =
//     'flex justify-between items-center pb-3 mb-4 border-b-2 border-border'
//   const removeBtn =
//     'w-8 h-8 flex items-center justify-center rounded-full border-2 border-destructive text-destructive hover:bg-destructive hover:text-white transition'
//   const addBtn =
//     'w-full p-4 mt-4 rounded-xl border-2 border-dashed border-primary text-primary font-semibold hover:bg-primary/10 hover:-translate-y-0.5 transition'

//   const renderExperienceEntry = (field, index) => {
//     const startDate = watch(`experience.${index}.startDate`)
//     const currentlyWorking = watch(`experience.${index}.currentlyWorking`)

//     return (
//       <div key={field.id} className={cardBase}>
//         <div className={headerBase}>
//           <h4 className="font-semibold">Experience {index + 1}</h4>
//           <button
//             type="button"
//             onClick={() => sections.experience.remove(index)}
//             className={removeBtn}
//           >
//             ✕
//           </button>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div>
//             <label className="block text-sm font-semibold mb-2">
//               Organization Name <span className="text-destructive">*</span>
//             </label>
//             <input
//               {...register(`experience.${index}.organizationName`)}
//               className={inputBase}
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-semibold mb-2">
//               Designation <span className="text-destructive">*</span>
//             </label>
//             <input
//               {...register(`experience.${index}.designation`)}
//               className={inputBase}
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-semibold mb-2">
//               Start Date <span className="text-destructive">*</span>
//             </label>
//             <CalendarPicker
//               value={startDate}
//               onChange={(date) =>
//                 setValue(`experience.${index}.startDate`, date)
//               }
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-semibold mb-2">End Date</label>
//             <CalendarPicker
//               value={
//                 currentlyWorking
//                   ? 'current'
//                   : watch(`experience.${index}.endDate`)
//               }
//               onChange={(date) => {
//                 if (date === 'current') {
//                   setValue(`experience.${index}.currentlyWorking`, true)
//                   setValue(`experience.${index}.endDate`, '')
//                 } else {
//                   setValue(`experience.${index}.currentlyWorking`, false)
//                   setValue(`experience.${index}.endDate`, date)
//                 }
//               }}
//               minDate={startDate}
//               allowCurrent
//             />
//           </div>

//           <div className="md:col-span-2">
//             <label className="block text-sm font-semibold mb-2">
//               Experience Certificate
//             </label>
//             <input
//               type="file"
//               accept=".pdf,.jpg,.jpeg,.png"
//               onChange={(e) => {
//                 const file = e.target.files[0]
//                 if (file && file.size <= 1024 * 1024) {
//                   setValue(
//                     `experience.${index}.experienceCertificate`,
//                     file
//                   )
//                 }
//               }}
//               className={inputBase}
//             />
//           </div>
//         </div>
//       </div>
//     )
//   }

//   const renderCertificate = (field, index) => (
//     <div key={field.id} className={cardBase}>
//       <div className={headerBase}>
//         <h4 className="font-semibold">Certificate {index + 1}</h4>
//         <button
//           type="button"
//           onClick={() => sections.certificates.remove(index)}
//           className={removeBtn}
//         >
//           ✕
//         </button>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <input
//           {...register(`certificates.${index}.title`)}
//           placeholder="Title"
//           className={inputBase}
//         />
//         <input
//           {...register(`certificates.${index}.issuer`)}
//           placeholder="Issuer"
//           className={inputBase}
//         />
//         <input
//           type="date"
//           {...register(`certificates.${index}.date`)}
//           className={inputBase}
//         />
//       </div>
//     </div>
//   )

//   const renderAchievement = (field, index) => (
//     <div key={field.id} className={cardBase}>
//       <div className={headerBase}>
//         <h4 className="font-semibold">Achievement {index + 1}</h4>
//         <button
//           type="button"
//           onClick={() => sections.achievements.remove(index)}
//           className={removeBtn}
//         >
//           ✕
//         </button>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <input
//           {...register(`achievements.${index}.title`)}
//           placeholder="Title"
//           className={inputBase}
//         />
//         <input
//           type="date"
//           {...register(`achievements.${index}.date`)}
//           className={inputBase}
//         />
//         <textarea
//           {...register(`achievements.${index}.description`)}
//           placeholder="Description"
//           className={textareaBase}
//         />
//       </div>
//     </div>
//   )

//   const renderSkill = (field, index) => (
//     <div key={field.id} className={cardBase}>
//       <div className={headerBase}>
//         <h4 className="font-semibold">Skill {index + 1}</h4>
//         <button
//           type="button"
//           onClick={() => sections.skills.remove(index)}
//           className={removeBtn}
//         >
//           ✕
//         </button>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <input
//           {...register(`skills.${index}.skill`)}
//           placeholder="Skill"
//           className={inputBase}
//         />
//         <select {...register(`skills.${index}.level`)} className={selectBase}>
//           <option value="">Level</option>
//           <option value="beginner">Beginner</option>
//           <option value="intermediate">Intermediate</option>
//           <option value="expert">Expert</option>
//         </select>
//       </div>
//     </div>
//   )

//   const renderOther = (field, index) => (
//     <div key={field.id} className={cardBase}>
//       <div className={headerBase}>
//         <h4 className="font-semibold">Other Info {index + 1}</h4>
//         <button
//           type="button"
//           onClick={() => sections.other.remove(index)}
//           className={removeBtn}
//         >
//           ✕
//         </button>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <input
//           {...register(`otherProfessionalInfo.${index}.title`)}
//           placeholder="Title"
//           className={inputBase}
//         />
//         <textarea
//           {...register(`otherProfessionalInfo.${index}.description`)}
//           placeholder="Description"
//           className={textareaBase}
//         />
//       </div>
//     </div>
//   )

//   return (
//     <div className="space-y-10">
//       <header>
//         <h2 className="text-xl font-semibold">Experience & Professional Info</h2>
//         <p className="text-muted-foreground text-sm">
//           Add your professional experience and achievements
//         </p>
//       </header>

//       {/* EXPERIENCE */}
//       <section>
//         <h3 className="font-semibold mb-3">Experience</h3>
//         {sections.experience.fields.map(renderExperienceEntry)}
//         <button
//           type="button"
//           onClick={() =>
//             sections.experience.append({
//               organizationName: '',
//               designation: '',
//               startDate: '',
//               endDate: '',
//               currentlyWorking: false,
//               experienceCertificate: null,
//             })
//           }
//           className={addBtn}
//         >
//           + Add Experience
//         </button>
//       </section>

//       {/* CERTIFICATES */}
//       <section>
//         <h3 className="font-semibold mb-3">Certificates</h3>
//         {sections.certificates.fields.map(renderCertificate)}
//         <button
//           type="button"
//           onClick={() =>
//             sections.certificates.append({ title: '', issuer: '', date: '', file: null })
//           }
//           className={addBtn}
//         >
//           + Add Certificate
//         </button>
//       </section>

//       {/* ACHIEVEMENTS */}
//       <section>
//         <h3 className="font-semibold mb-3">Achievements</h3>
//         {sections.achievements.fields.map(renderAchievement)}
//         <button
//           type="button"
//           onClick={() =>
//             sections.achievements.append({ title: '', description: '', date: '' })
//           }
//           className={addBtn}
//         >
//           + Add Achievement
//         </button>
//       </section>

//       {/* SKILLS */}
//       <section>
//         <h3 className="font-semibold mb-3">Skills</h3>
//         {sections.skills.fields.map(renderSkill)}
//         <button
//           type="button"
//           onClick={() =>
//             sections.skills.append({ skill: '', level: '' })
//           }
//           className={addBtn}
//         >
//           + Add Skill
//         </button>
//       </section>

//       {/* OTHER */}
//       <section>
//         <h3 className="font-semibold mb-3">Other Professional Info</h3>
//         {sections.other.fields.map(renderOther)}
//         <button
//           type="button"
//           onClick={() =>
//             sections.other.append({ title: '', description: '' })
//           }
//           className={addBtn}
//         >
//           + Add Info
//         </button>
//       </section>
//     </div>
//   )
// }

// export default Step4Experience




import React from 'react';
import { useFieldArray } from 'react-hook-form';
import CalendarPicker from '../CalendarPicker';
import { Plus, X, Lock, Briefcase, Award, Star, Wrench, FileText } from 'lucide-react';

const inputCls =
  'w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground ' +
  'focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition';

const textareaCls = `${inputCls} min-h-[88px] resize-y`;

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
  const exp   = useFieldArray({ control, name: 'experience' });
  const certs = useFieldArray({ control, name: 'certificates' });
  const achs  = useFieldArray({ control, name: 'achievements' });
  const skills= useFieldArray({ control, name: 'skills' });
  const other = useFieldArray({ control, name: 'otherProfessionalInfo' });

  return (
    <div className="space-y-10">

      {/* ── EXPERIENCE ── */}
      <Section icon={Briefcase} title="Work Experience">
        {exp.fields.map((field, i) => {
          const locked   = !!field._locked;
          const start    = watch(`experience.${i}.startDate`);
          const current  = watch(`experience.${i}.currentlyWorking`);

          return (
            <div key={field.id}
                 className={`rounded-xl border-2 p-4 ${locked
                   ? 'border-amber-200 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/10'
                   : 'border-border bg-card'}`}>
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
                  <input {...register(`experience.${i}.organizationName`)}
                         readOnly={locked} className={inputCls} placeholder="Company name" />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Designation *</label>
                  <input {...register(`experience.${i}.designation`)}
                         readOnly={locked} className={inputCls} placeholder="Job title" />
                </div>
                {!locked && (
                  <>
                    <div>
                      <label className="block text-xs font-medium mb-1">Start Date</label>
                      <CalendarPicker value={start}
                        onChange={(d) => setValue(`experience.${i}.startDate`, d)} />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">End Date</label>
                      <CalendarPicker
                        value={current ? 'current' : watch(`experience.${i}.endDate`)}
                        onChange={(d) => {
                          if (d === 'current') {
                            setValue(`experience.${i}.currentlyWorking`, true);
                            setValue(`experience.${i}.endDate`, '');
                          } else {
                            setValue(`experience.${i}.currentlyWorking`, false);
                            setValue(`experience.${i}.endDate`, d);
                          }
                        }}
                        minDate={start}
                        allowCurrent
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}
        <AddBtn onClick={() => exp.append({
          _locked: false, organizationName: '', designation: '',
          startDate: '', endDate: '', currentlyWorking: false
        })} label="Add Experience" />
      </Section>

      {/* ── CERTIFICATES ── */}
      <Section icon={Award} title="Certificates">
        {certs.fields.map((field, i) => {
          const locked = !!field._locked;
          return (
            <div key={field.id}
                 className={`rounded-xl border-2 p-4 ${locked
                   ? 'border-amber-200 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/10'
                   : 'border-border bg-card'}`}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                  {locked && <Lock className="w-3.5 h-3.5 text-amber-600" />}
                  Certificate {i + 1}
                </span>
                {!locked && <RemoveBtn onClick={() => certs.remove(i)} />}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input {...register(`certificates.${i}.title`)} readOnly={locked}
                       className={inputCls} placeholder="Certificate title" />
                <input {...register(`certificates.${i}.issuer`)} readOnly={locked}
                       className={inputCls} placeholder="Issuing body" />
                <input type="date" {...register(`certificates.${i}.date`)} readOnly={locked}
                       className={inputCls} />
              </div>
            </div>
          );
        })}
        <AddBtn onClick={() => certs.append({ _locked: false, title: '', issuer: '', date: '' })}
                label="Add Certificate" />
      </Section>

      {/* ── ACHIEVEMENTS ── */}
      <Section icon={Star} title="Achievements">
        {achs.fields.map((field, i) => {
          const locked = !!field._locked;
          return (
            <div key={field.id}
                 className={`rounded-xl border-2 p-4 ${locked
                   ? 'border-amber-200 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/10'
                   : 'border-border bg-card'}`}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                  {locked && <Lock className="w-3.5 h-3.5 text-amber-600" />}
                  Achievement {i + 1}
                </span>
                {!locked && <RemoveBtn onClick={() => achs.remove(i)} />}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input {...register(`achievements.${i}.title`)} readOnly={locked}
                       className={inputCls} placeholder="Title" />
                <input type="date" {...register(`achievements.${i}.date`)} readOnly={locked}
                       className={inputCls} />
                <div className="md:col-span-2">
                  <textarea {...register(`achievements.${i}.description`)} readOnly={locked}
                            className={textareaCls} placeholder="Description" />
                </div>
              </div>
            </div>
          );
        })}
        <AddBtn onClick={() => achs.append({ _locked: false, title: '', description: '', date: '' })}
                label="Add Achievement" />
      </Section>

      {/* ── SKILLS ── */}
      <Section icon={Wrench} title="Skills">
        {skills.fields.map((field, i) => (
          <div key={field.id} className="flex items-center gap-3 rounded-xl border-2 border-border bg-card p-3">
            <input {...register(`skills.${i}.skill`)} className={`${inputCls} flex-1`}
                   placeholder="Skill name" />
            <select {...register(`skills.${i}.level`)} className="rounded-xl border-2 border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:border-primary">
              <option value="">Level</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="expert">Expert</option>
            </select>
            <RemoveBtn onClick={() => skills.remove(i)} />
          </div>
        ))}
        <AddBtn onClick={() => skills.append({ skill: '', level: '' })} label="Add Skill" />
      </Section>

      {/* ── OTHER ── */}
      <Section icon={FileText} title="Other Professional Info">
        {other.fields.map((field, i) => (
          <div key={field.id} className="rounded-xl border-2 border-border bg-card p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-muted-foreground">Info {i + 1}</span>
              <RemoveBtn onClick={() => other.remove(i)} />
            </div>
            <div className="grid grid-cols-1 gap-3">
              <input {...register(`otherProfessionalInfo.${i}.title`)} className={inputCls} placeholder="Title" />
              <textarea {...register(`otherProfessionalInfo.${i}.description`)} className={textareaCls} placeholder="Description" />
            </div>
          </div>
        ))}
        <AddBtn onClick={() => other.append({ title: '', description: '' })} label="Add Info" />
      </Section>

    </div>
  );
}