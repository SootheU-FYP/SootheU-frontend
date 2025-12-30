import React from 'react'
import { useFieldArray } from 'react-hook-form'
import CalendarPicker from '../CalendarPicker'

function Step3Education({ control, register, errors, watch, setValue }) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'education',
  })

  const addEducation = () => {
    append({
      degreeTitle: '',
      instituteName: '',
      startDate: '',
      endDate: '',
      grade: '',
      degreeFile: null,
    })
  }

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold mb-1">Education Details</h2>
      <p className="text-sm text-muted-foreground mb-8">
        Add your educational qualifications
      </p>

      {/* Education List */}
      <div className="flex flex-col gap-6 mb-6">
        {fields.map((field, index) => {
          const startDate = watch(`education.${index}.startDate`)
          const endDate = watch(`education.${index}.endDate`)

          return (
            <div
              key={field.id}
              className="bg-primary/10 border-2 border-border rounded-2xl p-6 animate-fade-up"
            >
              {/* Card Header */}
              <div className="flex justify-between items-center pb-4 mb-5 border-b-2 border-border">
                <h3 className="text-lg font-semibold">
                  Education {index + 1}
                </h3>

                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    aria-label="Remove education"
                    className="
                      w-8 h-8 rounded-full border-2 border-destructive
                      text-destructive text-lg
                      flex items-center justify-center
                      transition hover:bg-destructive hover:text-white hover:scale-110
                    "
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Form Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Degree Title */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">
                    Degree Title <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    {...register(`education.${index}.degreeTitle`)}
                    placeholder="e.g., Bachelor of Science"
                    className={`
                      w-full px-4 py-3 rounded-xl border-2 bg-background
                      transition focus:outline-none focus:ring-2 focus:ring-primary/20
                      ${errors.education?.[index]?.degreeTitle
                        ? 'border-destructive'
                        : 'border-border'}
                    `}
                  />
                  {errors.education?.[index]?.degreeTitle && (
                    <span className="text-destructive text-xs mt-1 block animate-fade-up">
                      {errors.education[index].degreeTitle.message}
                    </span>
                  )}
                </div>

                {/* Institute Name */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">
                    Institute Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    {...register(`education.${index}.instituteName`)}
                    placeholder="Enter institute name"
                    className={`
                      w-full px-4 py-3 rounded-xl border-2 bg-background
                      transition focus:outline-none focus:ring-2 focus:ring-primary/20
                      ${errors.education?.[index]?.instituteName
                        ? 'border-destructive'
                        : 'border-border'}
                    `}
                  />
                  {errors.education?.[index]?.instituteName && (
                    <span className="text-destructive text-xs mt-1 block animate-fade-up">
                      {errors.education[index].instituteName.message}
                    </span>
                  )}
                </div>

                {/* Start Date */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">
                    Start Date <span className="text-destructive">*</span>
                  </label>
                  <CalendarPicker
                    value={startDate}
                    onChange={(date) =>
                      setValue(`education.${index}.startDate`, date)
                    }
                    minDate="1900-01-01"
                  />
                  {errors.education?.[index]?.startDate && (
                    <span className="text-destructive text-xs mt-1 block animate-fade-up">
                      {errors.education[index].startDate.message}
                    </span>
                  )}
                </div>

                {/* End Date */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">
                    End Date <span className="text-destructive">*</span>
                  </label>
                  <CalendarPicker
                    value={endDate}
                    onChange={(date) =>
                      setValue(`education.${index}.endDate`, date)
                    }
                    minDate={startDate}
                    allowCurrent
                  />
                  {errors.education?.[index]?.endDate && (
                    <span className="text-destructive text-xs mt-1 block animate-fade-up">
                      {errors.education[index].endDate.message}
                    </span>
                  )}
                </div>

                {/* Grade */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">
                    Grade / CGPA <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    {...register(`education.${index}.grade`)}
                    placeholder="e.g., 3.8 / A"
                    className={`
                      w-full px-4 py-3 rounded-xl border-2 bg-background
                      transition focus:outline-none focus:ring-2 focus:ring-primary/20
                      ${errors.education?.[index]?.grade
                        ? 'border-destructive'
                        : 'border-border'}
                    `}
                  />
                  {errors.education?.[index]?.grade && (
                    <span className="text-destructive text-xs mt-1 block animate-fade-up">
                      {errors.education[index].grade.message}
                    </span>
                  )}
                </div>

                {/* Degree File */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">
                    Degree Certificate
                  </label>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => {
                      const file = e.target.files[0]
                      if (!file) return
                      if (file.size > 1024 * 1024) {
                        alert('File size must be less than 1MB')
                        return
                      }
                      setValue(`education.${index}.degreeFile`, file)
                    }}
                    className="
                      w-full px-4 py-3 rounded-xl border-2 bg-background
                      cursor-pointer transition focus:ring-2 focus:ring-primary/20
                    "
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Add Education Button */}
      <button
        type="button"
        onClick={addEducation}
        className="
          w-full p-4 border-2 border-dashed border-primary
          rounded-xl text-primary font-semibold
          transition hover:bg-primary/10 hover:-translate-y-0.5
        "
      >
        + Add Education
      </button>

      {errors.education && typeof errors.education.message === 'string' && (
        <span className="text-destructive text-xs mt-3 block animate-fade-up">
          {errors.education.message}
        </span>
      )}
    </div>
  )
}

export default Step3Education
