// import React from 'react';
// import { useFieldArray } from 'react-hook-form';
// import CalendarPicker from '../CalendarPicker';
// import { Lock, Plus, X, GraduationCap } from 'lucide-react';

// const inputCls = (err, locked) =>
//   `w-full px-4 py-3 rounded-xl border-2 bg-background text-foreground transition
//    focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20
//    ${err    ? 'border-destructive' : 'border-border'}
//    ${locked ? 'opacity-60 cursor-not-allowed bg-muted' : ''}`;

// export default function Step3Education({ control, register, errors, watch, setValue }) {
//   const { fields, append, remove } = useFieldArray({ control, name: 'education' });

//   // const addNew = () => append({
//   //   _locked: false, degreeTitle: '', instituteName: '',
//   //   startDate: '', endDate: '', grade: '', degreeFile: null,
//   // });
//   const addNew = () => append({
//   _locked: false, 
//   degree: '',  // Changed from degreeTitle
//   institution: '',  // Changed from instituteName
//   field_of_study: '',  // New field
//   start_year: '',  // Changed from startDate (should be year only)
//   end_year: '',  // Changed from endDate
//   grade: '', // Keep for frontend only
//   degreeFile: null,
// });

//   return (
//     <div>
//       {/* Locked entries — view only */}
//       {fields.filter((f) => f._locked).length > 0 && (
//         <div className="mb-6">
//           <div className="flex items-center gap-2 mb-3">
//             <Lock className="w-4 h-4 text-amber-600" />
//             <h3 className="text-sm font-semibold text-amber-700 dark:text-amber-400">
//               Submitted Education (read-only)
//             </h3>
//           </div>
//           <div className="space-y-3">
//             {fields.map((field, index) => {
//               if (!field._locked) return null;
//               return (
//                 <div
//                   key={field.id}
//                   className="rounded-xl border-2 border-amber-200 dark:border-amber-700
//                              bg-amber-50 dark:bg-amber-900/10 px-5 py-4 flex items-center gap-4"
//                 >
//                   <GraduationCap className="w-5 h-5 text-amber-600 shrink-0" />
//                   <div>
//                     <p className="font-semibold text-foreground">
//                       {watch(`education.${index}.degreeTitle`) || '(No degree title)'}
//                     </p>
//                     <p className="text-sm text-muted-foreground">
//                       {watch(`education.${index}.instituteName`) || '(No institution)'}
//                       {watch(`education.${index}.startDate`) && (
//                         <span className="ml-2">
//                           · {watch(`education.${index}.startDate`)}
//                           {watch(`education.${index}.endDate`) && ` – ${watch(`education.${index}.endDate`)}`}
//                         </span>
//                       )}
//                     </p>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       )}

//       {/* New (editable) entries */}
//       <div className="space-y-4">
//         {fields.map((field, index) => {
//           if (field._locked) return null;
//           const startDate = watch(`education.${index}.startDate`);

//           return (
//             <div
//               key={field.id}
//               className="rounded-2xl border-2 border-border bg-card p-5"
//             >
//               <div className="flex items-center justify-between mb-4">
//                 <span className="font-semibold text-sm text-foreground">
//                   Education Entry {index + 1}
//                 </span>
//                 <button
//                   type="button"
//                   onClick={() => remove(index)}
//                   className="w-7 h-7 rounded-full border-2 border-destructive text-destructive
//                              flex items-center justify-center hover:bg-destructive hover:text-white transition"
//                 >
//                   <X className="w-3.5 h-3.5" />
//                 </button>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-xs font-medium mb-1.5">Degree Title *</label>
//                   <input
//                     {...register(`education.${index}.degreeTitle`)}
//                     className={inputCls(errors.education?.[index]?.degreeTitle, false)}
//                     placeholder="e.g. BS Psychology"
//                   />
//                   {errors.education?.[index]?.degreeTitle && (
//                     <p className="text-destructive text-xs mt-1">
//                       {errors.education[index].degreeTitle.message}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label className="block text-xs font-medium mb-1.5">Institution *</label>
//                   <input
//                     {...register(`education.${index}.instituteName`)}
//                     className={inputCls(errors.education?.[index]?.instituteName, false)}
//                     placeholder="University name"
//                   />
//                   {errors.education?.[index]?.instituteName && (
//                     <p className="text-destructive text-xs mt-1">
//                       {errors.education[index].instituteName.message}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label className="block text-xs font-medium mb-1.5">Start Date</label>
//                   <CalendarPicker
//                     value={startDate}
//                     onChange={(d) => setValue(`education.${index}.startDate`, d)}
//                     minDate="1970-01-01"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-xs font-medium mb-1.5">End Date</label>
//                   <CalendarPicker
//                     value={watch(`education.${index}.endDate`)}
//                     onChange={(d) => setValue(`education.${index}.endDate`, d)}
//                     minDate={startDate}
//                     allowCurrent
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-xs font-medium mb-1.5">Grade / CGPA</label>
//                   <input
//                     {...register(`education.${index}.grade`)}
//                     className={inputCls(false, false)}
//                     placeholder="3.8 / A"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-xs font-medium mb-1.5">
//                     Certificate (optional)
//                   </label>
//                   <input
//                     type="file"
//                     accept=".pdf,.jpg,.jpeg,.png"
//                     onChange={(e) => {
//                       const f = e.target.files[0];
//                       if (f && f.size <= 1024 * 1024) {
//                         setValue(`education.${index}.degreeFile`, f);
//                       }
//                     }}
//                     className={`${inputCls(false, false)} cursor-pointer`}
//                   />
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       <button
//         type="button"
//         onClick={addNew}
//         className="mt-4 w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed
//                    border-primary rounded-xl text-primary font-semibold hover:bg-primary/5 transition"
//       >
//         <Plus className="w-4 h-4" />
//         Add Education
//       </button>
//     </div>
//   );
// }

import React from 'react';
import { useFieldArray } from 'react-hook-form';
import { Lock, Plus, X, GraduationCap } from 'lucide-react';

const inputCls = (err, locked) =>
  `w-full px-4 py-3 rounded-xl border-2 bg-background text-foreground transition
   focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20
   ${err ? 'border-destructive' : 'border-border'}
   ${locked ? 'opacity-60 cursor-not-allowed bg-muted' : ''}`;

export default function Step3Education({ control, register, errors, watch, setValue }) {
  const { fields, append, remove } = useFieldArray({ control, name: 'education' });

  const addNew = () => append({
    _locked: false,
    degree: '',           // Changed from degreeTitle
    institution: '',      // Changed from instituteName
    field_of_study: '',   // New field for backend
    start_year: '',       // Changed from startDate (year only)
    end_year: '',         // Changed from endDate (year only)
    grade: '',            // Frontend only, not sent to backend
    degreeFile: null,
  });

  const currentYear = new Date().getFullYear();

  return (
    <div>
      {/* Locked entries — view only */}
      {fields.filter((f) => f._locked).length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Lock className="w-4 h-4 text-amber-600" />
            <h3 className="text-sm font-semibold text-amber-700 dark:text-amber-400">
              Submitted Education (read-only)
            </h3>
          </div>
          <div className="space-y-3">
            {fields.map((field, index) => {
              if (!field._locked) return null;
              return (
                <div
                  key={field.id}
                  className="rounded-xl border-2 border-amber-200 dark:border-amber-700
                             bg-amber-50 dark:bg-amber-900/10 px-5 py-4"
                >
                  <div className="flex items-start gap-4">
                    <GraduationCap className="w-5 h-5 text-amber-600 shrink-0 mt-1" />
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">
                        {watch(`education.${index}.degree`) || '(No degree)'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {watch(`education.${index}.institution`) || '(No institution)'}
                        {watch(`education.${index}.field_of_study`) && (
                          <span className="ml-2">
                            · {watch(`education.${index}.field_of_study`)}
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {watch(`education.${index}.start_year`) && (
                          <span>{watch(`education.${index}.start_year`)}</span>
                        )}
                        {watch(`education.${index}.end_year`) && (
                          <span> – {watch(`education.${index}.end_year`)}</span>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* New (editable) entries */}
      <div className="space-y-4">
        {fields.map((field, index) => {
          if (field._locked) return null;

          return (
            <div
              key={field.id}
              className="rounded-2xl border-2 border-border bg-card p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-semibold text-sm text-foreground">
                  Education Entry {index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="w-7 h-7 rounded-full border-2 border-destructive text-destructive
                             flex items-center justify-center hover:bg-destructive hover:text-white transition"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1.5">
                    Degree <span className="text-destructive">*</span>
                  </label>
                  <input
                    {...register(`education.${index}.degree`)}
                    className={inputCls(errors.education?.[index]?.degree, false)}
                    placeholder="e.g. MS Psychology"
                  />
                  {errors.education?.[index]?.degree && (
                    <p className="text-destructive text-xs mt-1">
                      {errors.education[index].degree.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5">
                    Institution <span className="text-destructive">*</span>
                  </label>
                  <input
                    {...register(`education.${index}.institution`)}
                    className={inputCls(errors.education?.[index]?.institution, false)}
                    placeholder="University name"
                  />
                  {errors.education?.[index]?.institution && (
                    <p className="text-destructive text-xs mt-1">
                      {errors.education[index].institution.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5">
                    Field of Study
                  </label>
                  <input
                    {...register(`education.${index}.field_of_study`)}
                    className={inputCls(false, false)}
                    placeholder="e.g. Clinical Psychology"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5">
                    Grade / CGPA
                  </label>
                  <input
                    {...register(`education.${index}.grade`)}
                    className={inputCls(false, false)}
                    placeholder="3.8 / A"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5">
                    Start Year <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="number"
                    {...register(`education.${index}.start_year`)}
                    className={inputCls(errors.education?.[index]?.start_year, false)}
                    placeholder="2018"
                    min="1950"
                    max={currentYear}
                    step="1"
                  />
                  {errors.education?.[index]?.start_year && (
                    <p className="text-destructive text-xs mt-1">
                      {errors.education[index].start_year.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5">
                    End Year
                  </label>
                  <input
                    type="number"
                    {...register(`education.${index}.end_year`)}
                    className={inputCls(false, false)}
                    placeholder="2020"
                    min="1950"
                    max={currentYear}
                    step="1"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-medium mb-1.5">
                    Certificate (optional)
                  </label>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => {
                      const f = e.target.files[0];
                      if (f && f.size <= 1024 * 1024) {
                        setValue(`education.${index}.degreeFile`, f);
                      } else if (f) {
                        alert('File size must be less than 1MB');
                      }
                    }}
                    className={`${inputCls(false, false)} cursor-pointer`}
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    PDF, JPG, or PNG (max 1MB)
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={addNew}
        className="mt-4 w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed
                   border-primary rounded-xl text-primary font-semibold hover:bg-primary/5 transition"
      >
        <Plus className="w-4 h-4" />
        Add Education
      </button>
    </div>
  );
}