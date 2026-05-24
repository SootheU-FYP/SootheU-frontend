import React, { useState, useEffect } from 'react'
import { FaCircleArrowLeft } from 'react-icons/fa6';

import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
// import { fetchTherapistById } from '../controller/therapistController'
import PageLayout from '../../../components/PageLayout'
function TherapistProfileView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [therapist, setTherapist] = useState(null)
  const [loading, setLoading] = useState(true)

  const isMobile = window.innerWidth <= 640

  useEffect(() => {
    const loadTherapist = async () => {
      setLoading(true)
      // const data = await fetchTherapistById(id)
      setTherapist(data)
      setLoading(false)
    }
    loadTherapist()
  }, [id])

  /* -------------------- Loading -------------------- */
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-8">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-muted border-t-primary" />
        <p className="text-muted-foreground">Loading therapist profile...</p>
      </div>
    )
  }

  /* -------------------- Not Found -------------------- */
  if (!therapist) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-8">
        <h2 className="text-2xl font-bold text-primary">Therapist not found</h2>
        <button
          onClick={() => navigate('/therapists')}
          className="rounded-xl border border-border bg-card px-6 py-3 font-semibold text-primary shadow-soft hover:bg-muted"
        >
          Go Back
        </button>
      </div>
    )
  }

  const hasAvailability = therapist.availability?.days?.length > 0

  /* -------------------- Page -------------------- */
  return (
    <PageLayout >
    <div className="min-h-screen bg-background px-3 py-6 pb-32 sm:px-4">
      {/* Back Button */}
      <motion.button
  onClick={() => navigate('/appointments')}
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="
    mb-4 w-full rounded-xl border border-border bg-card px-6 py-3
    flex items-center gap-3 font-semibold text-primary shadow-soft hover:bg-muted
    sm:fixed sm:left-8 sm:top-8 sm:z-50 sm:w-auto
  "
>
  <FaCircleArrowLeft className="w-6 h-6" />
  Back to Appointments
</motion.button>


      <div className="mx-auto mt-0 w-full max-w-6xl sm:mt-16">
        {/* ---------------- Header ---------------- */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl bg-card p-6 shadow-soft sm:p-8"
        >
          <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
            {/* Avatar */}
            <div className="flex h-28 w-28 items-center justify-center rounded-2xl 
            bg-gradient-to-br from-mood-calm to-primary
             text-5xl font-bold text-white shadow-lg">
              {therapist.avatar || 'T'}
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="mb-2 flex flex-wrap items-center justify-center gap-3 sm:justify-start mt-10">
                <h1 className="text-3xl font-bold text-foreground">
                  {therapist.fullName || therapist.name}
                </h1>

                {therapist.verified && (
                  <div className="flex items-center gap-2 rounded-xl bg-[hsl(120_40%_90%)] px-4 py-2 text-sm font-semibold text-[hsl(120_45%_30%)]">
                    ✓ {therapist.verificationBadge || 'PMDC Verified'}
                  </div>
                )}
              </div>

              <p className="mb-4 text-lg font-medium text-muted-foreground">
                {therapist.title || 'Therapist'}
              </p>

              {/* Rating */}
              <div className="mb-4 flex items-center justify-center gap-2 sm:justify-start">
                <span className="text-2xl">⭐</span>
                <span className="text-xl font-bold text-primary">
                  {therapist.rating || 'N/A'}
                </span>
                {therapist.totalReviews && (
                  <span className="text-sm text-muted-foreground">
                    ({therapist.totalReviews} reviews)
                  </span>
                )}
              </div>

              {/* Meta */}
              <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground sm:justify-start">
                {therapist.address && (
                  <span>📍 {therapist.address.city}, {therapist.address.country}</span>
                )}
                {therapist.languages?.length > 0 && (
                  <span>🗣️ {therapist.languages.join(', ')}</span>
                )}
              </div>
            </div>
          </div>

          {/* Header CTA */}
          <motion.button
            disabled={!hasAvailability}
            whileHover={hasAvailability ? { scale: 1.05 } : {}}
            whileTap={hasAvailability ? { scale: 0.95 } : {}}
            onClick={() => hasAvailability && navigate(`/therapists/${id}/appointments/book/time`)}
            className={`
              mt-6 w-full rounded-xl px-6 py-4 text-lg font-semibold text-white
              transition
              ${hasAvailability
                ? 'bg-primary hover:bg-primary-dark'
                : 'cursor-not-allowed bg-muted opacity-60'}
            `}
          >
            Book Appointment
          </motion.button>
        </motion.div>

        {/* ---------------- Content Grid ---------------- */}
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {therapist.bio && (
              <Section title="About">
                <p className="leading-relaxed text-muted-foreground">
                  {therapist.bio}
                </p>
              </Section>
            )}

            {therapist.specialities?.length > 0 && (
              <Section title="Specialities">
                <div className="flex flex-wrap gap-3">
                  {therapist.specialities.map((spec, i) => (
                    <span
                      key={i}
                      className="rounded-xl bg-secondary px-4 py-2 text-sm font-semibold text-primary"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </Section>
            )}

            {therapist.education?.length > 0 && (
              <Section title="Education">
                <div className="space-y-4">
                  {therapist.education.map((edu, i) => (
                    <div
                      key={i}
                      className="rounded-xl bg-muted p-5 border-l-4 border-primary"
                    >
                      <h3 className="font-semibold text-primary">{edu.degreeTitle}</h3>
                      <p className="text-muted-foreground">{edu.instituteName}</p>
                      <p className="text-sm text-muted-foreground">
                        {edu.startDate && new Date(edu.startDate).getFullYear()} –{' '}
                        {edu.endDate === 'current' || !edu.endDate
                          ? 'Present'
                          : new Date(edu.endDate).getFullYear()}
                      </p>
                      {edu.grade && (
                        <p className="text-sm text-muted-foreground">
                          Grade: {edu.grade}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {therapist.experience?.length > 0 && (
              <Section title="Experience">
                <div className="space-y-4">
                  {therapist.experience.map((exp, i) => (
                    <div
                      key={i}
                      className="rounded-xl bg-muted p-5 border-l-4 border-primary"
                    >
                      <h3 className="font-semibold text-primary">
                        {exp.organizationName}
                      </h3>
                      <p className="text-muted-foreground">{exp.designation}</p>
                      <p className="text-sm text-muted-foreground">
                        {exp.startDate && new Date(exp.startDate).toLocaleDateString()} –{' '}
                        {exp.currentlyWorking || exp.endDate === 'current'
                          ? 'Present'
                          : exp.endDate && new Date(exp.endDate).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              </Section>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-6 lg:sticky lg:top-8 h-fit">
            <BookingCard title="Session Fees">
              <div>
                <div className="text-2xl font-bold text-primary">
                  {therapist.currency || 'USD'} ${therapist.sessionFee || 'N/A'}
                </div>
                <div className="text-sm text-muted-foreground">per session</div>
              </div>
            </BookingCard>

            <BookingCard title="Availability">
              {hasAvailability ? (
                <div className="space-y-4 text-sm">
                  <InfoRow label="Days" value={therapist.availability.days.join(', ')} />
                  {therapist.availability.timePeriod && (
                    <InfoRow label="Time Period" value={therapist.availability.timePeriod} />
                  )}
                  {therapist.availability.sessionDuration && (
                    <InfoRow
                      label="Session Duration"
                      value={`${therapist.availability.sessionDuration} minutes`}
                    />
                  )}
                  {therapist.availability.timeSlots?.length > 0 && (
                    <div>
                      <div className="mb-2 font-medium text-muted-foreground">
                        Available Slots
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {therapist.availability.timeSlots.slice(0, 5).map((slot, i) => (
                          <span
                            key={i}
                            className="rounded-lg bg-secondary px-3 py-1 text-xs font-medium text-primary"
                          >
                            {slot}
                          </span>
                        ))}
                        {therapist.availability.timeSlots.length > 5 && (
                          <span className="rounded-lg bg-muted px-3 py-1 text-xs text-muted-foreground">
                            +{therapist.availability.timeSlots.length - 5} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <p className="italic text-muted-foreground">No availability set</p>
              )}
            </BookingCard>

            {!isMobile && (
              <motion.button
                disabled={!hasAvailability}
                whileHover={hasAvailability ? { scale: 1.02 } : {}}
                whileTap={hasAvailability ? { scale: 0.98 } : {}}
                onClick={() => hasAvailability && navigate(`/therapists/${id}/appointments/book/time`)} 
                className={`
                  w-full rounded-xl px-6 py-4 text-lg font-semibold text-white
                  ${hasAvailability
                    ? 'bg-primary hover:bg-primary-dark'
                    : 'cursor-not-allowed bg-muted opacity-60'}
                `}
              >
                Book Appointment
              </motion.button>
            )}
          </div>
        </div>

        {/* Mobile Sticky CTA */}
        {isMobile && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.4 }}
            className="fixed inset-x-0 bottom-0 z-50 bg-card p-4 shadow-[0_-8px_24px_-8px_rgba(0,0,0,0.15)]"
          >
            <button
              disabled={!hasAvailability}
              onClick={() => hasAvailability && navigate(`/therapists/${id}/appointments/book/time`)}
              className={`
                w-full rounded-xl px-6 py-4 text-lg font-semibold text-white
                ${hasAvailability
                  ? 'bg-primary hover:bg-primary-dark'
                  : 'cursor-not-allowed bg-muted opacity-60'}
              `}
            >
              Book Appointment
            </button>
          </motion.div>
        )}
      </div>
    </div>
    </PageLayout>
  )
}

/* ---------- Reusable Components ---------- */

function Section({ title, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="rounded-2xl bg-card p-6 shadow-soft"
    >
      <h2 className="mb-4 text-2xl font-bold text-foreground">{title}</h2>
      {children}
    </motion.section>
  )
}

function BookingCard({ title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="rounded-2xl bg-card p-6 shadow-soft"
    >
      <h3 className="mb-4 text-xl font-bold text-foreground">{title}</h3>
      {children}
    </motion.div>
  )
}

function InfoRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="font-medium text-muted-foreground">{label}</span>
      <span className="text-right font-medium text-primary">{value}</span>
    </div>
  )
}

export default TherapistProfileView
