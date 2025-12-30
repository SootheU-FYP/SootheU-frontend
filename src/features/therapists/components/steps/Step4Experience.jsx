import React from 'react'
import { useFieldArray } from 'react-hook-form'
import CalendarPicker from '../CalendarPicker'

function Step4Experience({ control, register, watch, setValue }) {
  const sections = {
    experience: useFieldArray({ control, name: 'experience' }),
    certificates: useFieldArray({ control, name: 'certificates' }),
    achievements: useFieldArray({ control, name: 'achievements' }),
    skills: useFieldArray({ control, name: 'skills' }),
    other: useFieldArray({ control, name: 'otherProfessionalInfo' }),
  }

  const inputBase =
    'w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition'
  const textareaBase = `${inputBase} min-h-[100px] resize-y`
  const selectBase = `${inputBase} appearance-none pr-10`
  const cardBase =
    'bg-primary/10 border-2 border-border rounded-2xl p-5 mb-5 animate-scale-in'
  const headerBase =
    'flex justify-between items-center pb-3 mb-4 border-b-2 border-border'
  const removeBtn =
    'w-8 h-8 flex items-center justify-center rounded-full border-2 border-destructive text-destructive hover:bg-destructive hover:text-white transition'
  const addBtn =
    'w-full p-4 mt-4 rounded-xl border-2 border-dashed border-primary text-primary font-semibold hover:bg-primary/10 hover:-translate-y-0.5 transition'

  const renderExperienceEntry = (field, index) => {
    const startDate = watch(`experience.${index}.startDate`)
    const currentlyWorking = watch(`experience.${index}.currentlyWorking`)

    return (
      <div key={field.id} className={cardBase}>
        <div className={headerBase}>
          <h4 className="font-semibold">Experience {index + 1}</h4>
          <button
            type="button"
            onClick={() => sections.experience.remove(index)}
            className={removeBtn}
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-2">
              Organization Name <span className="text-destructive">*</span>
            </label>
            <input
              {...register(`experience.${index}.organizationName`)}
              className={inputBase}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Designation <span className="text-destructive">*</span>
            </label>
            <input
              {...register(`experience.${index}.designation`)}
              className={inputBase}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Start Date <span className="text-destructive">*</span>
            </label>
            <CalendarPicker
              value={startDate}
              onChange={(date) =>
                setValue(`experience.${index}.startDate`, date)
              }
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">End Date</label>
            <CalendarPicker
              value={
                currentlyWorking
                  ? 'current'
                  : watch(`experience.${index}.endDate`)
              }
              onChange={(date) => {
                if (date === 'current') {
                  setValue(`experience.${index}.currentlyWorking`, true)
                  setValue(`experience.${index}.endDate`, '')
                } else {
                  setValue(`experience.${index}.currentlyWorking`, false)
                  setValue(`experience.${index}.endDate`, date)
                }
              }}
              minDate={startDate}
              allowCurrent
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold mb-2">
              Experience Certificate
            </label>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => {
                const file = e.target.files[0]
                if (file && file.size <= 1024 * 1024) {
                  setValue(
                    `experience.${index}.experienceCertificate`,
                    file
                  )
                }
              }}
              className={inputBase}
            />
          </div>
        </div>
      </div>
    )
  }

  const renderCertificate = (field, index) => (
    <div key={field.id} className={cardBase}>
      <div className={headerBase}>
        <h4 className="font-semibold">Certificate {index + 1}</h4>
        <button
          type="button"
          onClick={() => sections.certificates.remove(index)}
          className={removeBtn}
        >
          ✕
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          {...register(`certificates.${index}.title`)}
          placeholder="Title"
          className={inputBase}
        />
        <input
          {...register(`certificates.${index}.issuer`)}
          placeholder="Issuer"
          className={inputBase}
        />
        <input
          type="date"
          {...register(`certificates.${index}.date`)}
          className={inputBase}
        />
      </div>
    </div>
  )

  const renderAchievement = (field, index) => (
    <div key={field.id} className={cardBase}>
      <div className={headerBase}>
        <h4 className="font-semibold">Achievement {index + 1}</h4>
        <button
          type="button"
          onClick={() => sections.achievements.remove(index)}
          className={removeBtn}
        >
          ✕
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          {...register(`achievements.${index}.title`)}
          placeholder="Title"
          className={inputBase}
        />
        <input
          type="date"
          {...register(`achievements.${index}.date`)}
          className={inputBase}
        />
        <textarea
          {...register(`achievements.${index}.description`)}
          placeholder="Description"
          className={textareaBase}
        />
      </div>
    </div>
  )

  const renderSkill = (field, index) => (
    <div key={field.id} className={cardBase}>
      <div className={headerBase}>
        <h4 className="font-semibold">Skill {index + 1}</h4>
        <button
          type="button"
          onClick={() => sections.skills.remove(index)}
          className={removeBtn}
        >
          ✕
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          {...register(`skills.${index}.skill`)}
          placeholder="Skill"
          className={inputBase}
        />
        <select {...register(`skills.${index}.level`)} className={selectBase}>
          <option value="">Level</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="expert">Expert</option>
        </select>
      </div>
    </div>
  )

  const renderOther = (field, index) => (
    <div key={field.id} className={cardBase}>
      <div className={headerBase}>
        <h4 className="font-semibold">Other Info {index + 1}</h4>
        <button
          type="button"
          onClick={() => sections.other.remove(index)}
          className={removeBtn}
        >
          ✕
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          {...register(`otherProfessionalInfo.${index}.title`)}
          placeholder="Title"
          className={inputBase}
        />
        <textarea
          {...register(`otherProfessionalInfo.${index}.description`)}
          placeholder="Description"
          className={textareaBase}
        />
      </div>
    </div>
  )

  return (
    <div className="space-y-10">
      <header>
        <h2 className="text-xl font-semibold">Experience & Professional Info</h2>
        <p className="text-muted-foreground text-sm">
          Add your professional experience and achievements
        </p>
      </header>

      {/* EXPERIENCE */}
      <section>
        <h3 className="font-semibold mb-3">Experience</h3>
        {sections.experience.fields.map(renderExperienceEntry)}
        <button
          type="button"
          onClick={() =>
            sections.experience.append({
              organizationName: '',
              designation: '',
              startDate: '',
              endDate: '',
              currentlyWorking: false,
              experienceCertificate: null,
            })
          }
          className={addBtn}
        >
          + Add Experience
        </button>
      </section>

      {/* CERTIFICATES */}
      <section>
        <h3 className="font-semibold mb-3">Certificates</h3>
        {sections.certificates.fields.map(renderCertificate)}
        <button
          type="button"
          onClick={() =>
            sections.certificates.append({ title: '', issuer: '', date: '', file: null })
          }
          className={addBtn}
        >
          + Add Certificate
        </button>
      </section>

      {/* ACHIEVEMENTS */}
      <section>
        <h3 className="font-semibold mb-3">Achievements</h3>
        {sections.achievements.fields.map(renderAchievement)}
        <button
          type="button"
          onClick={() =>
            sections.achievements.append({ title: '', description: '', date: '' })
          }
          className={addBtn}
        >
          + Add Achievement
        </button>
      </section>

      {/* SKILLS */}
      <section>
        <h3 className="font-semibold mb-3">Skills</h3>
        {sections.skills.fields.map(renderSkill)}
        <button
          type="button"
          onClick={() =>
            sections.skills.append({ skill: '', level: '' })
          }
          className={addBtn}
        >
          + Add Skill
        </button>
      </section>

      {/* OTHER */}
      <section>
        <h3 className="font-semibold mb-3">Other Professional Info</h3>
        {sections.other.fields.map(renderOther)}
        <button
          type="button"
          onClick={() =>
            sections.other.append({ title: '', description: '' })
          }
          className={addBtn}
        >
          + Add Info
        </button>
      </section>
    </div>
  )
}

export default Step4Experience
