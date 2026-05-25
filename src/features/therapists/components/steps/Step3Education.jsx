// import React from 'react'
// import { useFieldArray } from 'react-hook-form'
// import CalendarPicker from '../CalendarPicker'

// function Step3Education({ control, register, errors, watch, setValue }) {
//   const { fields, append, remove } = useFieldArray({
//     control,
//     name: 'education',
//   })

//   const addEducation = () => {
//     append({
//       degreeTitle: '',
//       instituteName: '',
//       startDate: '',
//       endDate: '',
//       grade: '',
//       degreeFile: null,
//     })
//   }

//   return (
//     <div className="animate-fade-in">
//       <h2 className="text-2xl font-bold mb-1">Education Details</h2>
//       <p className="text-sm text-muted-foreground mb-8">
//         Add your educational qualifications
//       </p>

//       {/* Education List */}
//       <div className="flex flex-col gap-6 mb-6">
//         {fields.map((field, index) => {
//           const startDate = watch(`education.${index}.startDate`)
//           const endDate = watch(`education.${index}.endDate`)

//           return (
//             <div
//               key={field.id}
//               className="bg-primary/10 border-2 border-border rounded-2xl p-6 animate-fade-up"
//             >
//               {/* Card Header */}
//               <div className="flex justify-between items-center pb-4 mb-5 border-b-2 border-border">
//                 <h3 className="text-lg font-semibold">
//                   Education {index + 1}
//                 </h3>

//                 {fields.length > 1 && (
//                   <button
//                     type="button"
//                     onClick={() => remove(index)}
//                     aria-label="Remove education"
//                     className="
//                       w-8 h-8 rounded-full border-2 border-destructive
//                       text-destructive text-lg
//                       flex items-center justify-center
//                       transition hover:bg-destructive hover:text-white hover:scale-110
//                     "
//                   >
//                     ✕
//                   </button>
//                 )}
//               </div>

//               {/* Form Grid */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                 {/* Degree Title */}
//                 <div className="mb-6">
//                   <label className="block text-sm font-semibold mb-2">
//                     Degree Title <span className="text-destructive">*</span>
//                   </label>
//                   <input
//                     type="text"
//                     {...register(`education.${index}.degreeTitle`)}
//                     placeholder="e.g., Bachelor of Science"
//                     className={`
//                       w-full px-4 py-3 rounded-xl border-2 bg-background
//                       transition focus:outline-none focus:ring-2 focus:ring-primary/20
//                       ${errors.education?.[index]?.degreeTitle
//                         ? 'border-destructive'
//                         : 'border-border'}
//                     `}
//                   />
//                   {errors.education?.[index]?.degreeTitle && (
//                     <span className="text-destructive text-xs mt-1 block animate-fade-up">
//                       {errors.education[index].degreeTitle.message}
//                     </span>
//                   )}
//                 </div>

//                 {/* Institute Name */}
//                 <div className="mb-6">
//                   <label className="block text-sm font-semibold mb-2">
//                     Institute Name <span className="text-destructive">*</span>
//                   </label>
//                   <input
//                     type="text"
//                     {...register(`education.${index}.instituteName`)}
//                     placeholder="Enter institute name"
//                     className={`
//                       w-full px-4 py-3 rounded-xl border-2 bg-background
//                       transition focus:outline-none focus:ring-2 focus:ring-primary/20
//                       ${errors.education?.[index]?.instituteName
//                         ? 'border-destructive'
//                         : 'border-border'}
//                     `}
//                   />
//                   {errors.education?.[index]?.instituteName && (
//                     <span className="text-destructive text-xs mt-1 block animate-fade-up">
//                       {errors.education[index].instituteName.message}
//                     </span>
//                   )}
//                 </div>

//                 {/* Start Date */}
//                 <div className="mb-6">
//                   <label className="block text-sm font-semibold mb-2">
//                     Start Date <span className="text-destructive">*</span>
//                   </label>
//                   <CalendarPicker
//                     value={startDate}
//                     onChange={(date) =>
//                       setValue(`education.${index}.startDate`, date)
//                     }
//                     minDate="1900-01-01"
//                   />
//                   {errors.education?.[index]?.startDate && (
//                     <span className="text-destructive text-xs mt-1 block animate-fade-up">
//                       {errors.education[index].startDate.message}
//                     </span>
//                   )}
//                 </div>

//                 {/* End Date */}
//                 <div className="mb-6">
//                   <label className="block text-sm font-semibold mb-2">
//                     End Date <span className="text-destructive">*</span>
//                   </label>
//                   <CalendarPicker
//                     value={endDate}
//                     onChange={(date) =>
//                       setValue(`education.${index}.endDate`, date)
//                     }
//                     minDate={startDate}
//                     allowCurrent
//                   />
//                   {errors.education?.[index]?.endDate && (
//                     <span className="text-destructive text-xs mt-1 block animate-fade-up">
//                       {errors.education[index].endDate.message}
//                     </span>
//                   )}
//                 </div>

//                 {/* Grade */}
//                 <div className="mb-6">
//                   <label className="block text-sm font-semibold mb-2">
//                     Grade / CGPA <span className="text-destructive">*</span>
//                   </label>
//                   <input
//                     type="text"
//                     {...register(`education.${index}.grade`)}
//                     placeholder="e.g., 3.8 / A"
//                     className={`
//                       w-full px-4 py-3 rounded-xl border-2 bg-background
//                       transition focus:outline-none focus:ring-2 focus:ring-primary/20
//                       ${errors.education?.[index]?.grade
//                         ? 'border-destructive'
//                         : 'border-border'}
//                     `}
//                   />
//                   {errors.education?.[index]?.grade && (
//                     <span className="text-destructive text-xs mt-1 block animate-fade-up">
//                       {errors.education[index].grade.message}
//                     </span>
//                   )}
//                 </div>

//                 {/* Degree File */}
//                 <div className="mb-6">
//                   <label className="block text-sm font-semibold mb-2">
//                     Degree Certificate
//                   </label>
//                   <input
//                     type="file"
//                     accept=".pdf,.jpg,.jpeg,.png"
//                     onChange={(e) => {
//                       const file = e.target.files[0]
//                       if (!file) return
//                       if (file.size > 1024 * 1024) {
//                         alert('File size must be less than 1MB')
//                         return
//                       }
//                       setValue(`education.${index}.degreeFile`, file)
//                     }}
//                     className="
//                       w-full px-4 py-3 rounded-xl border-2 bg-background
//                       cursor-pointer transition focus:ring-2 focus:ring-primary/20
//                     "
//                   />
//                 </div>
//               </div>
//             </div>
//           )
//         })}
//       </div>

//       {/* Add Education Button */}
//       <button
//         type="button"
//         onClick={addEducation}
//         className="
//           w-full p-4 border-2 border-dashed border-primary
//           rounded-xl text-primary font-semibold
//           transition hover:bg-primary/10 hover:-translate-y-0.5
//         "
//       >
//         + Add Education
//       </button>

//       {errors.education && typeof errors.education.message === 'string' && (
//         <span className="text-destructive text-xs mt-3 block animate-fade-up">
//           {errors.education.message}
//         </span>
//       )}
//     </div>
//   )
// }

// export default Step3Education


import React from 'react';
import { useFieldArray } from 'react-hook-form';
import CalendarPicker from '../CalendarPicker';
import { Lock, Plus, X, GraduationCap } from 'lucide-react';

const inputCls = (err, locked) =>
  `w-full px-4 py-3 rounded-xl border-2 bg-background text-foreground transition
   focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20
   ${err    ? 'border-destructive' : 'border-border'}
   ${locked ? 'opacity-60 cursor-not-allowed bg-muted' : ''}`;

export default function Step3Education({ control, register, errors, watch, setValue }) {
  const { fields, append, remove } = useFieldArray({ control, name: 'education' });

  const addNew = () => append({
    _locked: false, degreeTitle: '', instituteName: '',
    startDate: '', endDate: '', grade: '', degreeFile: null,
  });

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
                             bg-amber-50 dark:bg-amber-900/10 px-5 py-4 flex items-center gap-4"
                >
                  <GraduationCap className="w-5 h-5 text-amber-600 shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">
                      {watch(`education.${index}.degreeTitle`) || '(No degree title)'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {watch(`education.${index}.instituteName`) || '(No institution)'}
                      {watch(`education.${index}.startDate`) && (
                        <span className="ml-2">
                          · {watch(`education.${index}.startDate`)}
                          {watch(`education.${index}.endDate`) && ` – ${watch(`education.${index}.endDate`)}`}
                        </span>
                      )}
                    </p>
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
          const startDate = watch(`education.${index}.startDate`);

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
                  <label className="block text-xs font-medium mb-1.5">Degree Title *</label>
                  <input
                    {...register(`education.${index}.degreeTitle`)}
                    className={inputCls(errors.education?.[index]?.degreeTitle, false)}
                    placeholder="e.g. BS Psychology"
                  />
                  {errors.education?.[index]?.degreeTitle && (
                    <p className="text-destructive text-xs mt-1">
                      {errors.education[index].degreeTitle.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5">Institution *</label>
                  <input
                    {...register(`education.${index}.instituteName`)}
                    className={inputCls(errors.education?.[index]?.instituteName, false)}
                    placeholder="University name"
                  />
                  {errors.education?.[index]?.instituteName && (
                    <p className="text-destructive text-xs mt-1">
                      {errors.education[index].instituteName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5">Start Date</label>
                  <CalendarPicker
                    value={startDate}
                    onChange={(d) => setValue(`education.${index}.startDate`, d)}
                    minDate="1970-01-01"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5">End Date</label>
                  <CalendarPicker
                    value={watch(`education.${index}.endDate`)}
                    onChange={(d) => setValue(`education.${index}.endDate`, d)}
                    minDate={startDate}
                    allowCurrent
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5">Grade / CGPA</label>
                  <input
                    {...register(`education.${index}.grade`)}
                    className={inputCls(false, false)}
                    placeholder="3.8 / A"
                  />
                </div>

                <div>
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
                      }
                    }}
                    className={`${inputCls(false, false)} cursor-pointer`}
                  />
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