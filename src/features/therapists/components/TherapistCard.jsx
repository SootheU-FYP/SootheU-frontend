import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
function TherapistCard({ therapist, onClick }) {
    const navigate = useNavigate()
  const timeSlots = therapist.availability?.timeSlots || []
  const visibleSlots = timeSlots.slice(0, 3)

  const availabilityStatus =
    therapist.availability?.days?.length > 0 ? 'Available' : 'Not Available'

  const sessionDuration = therapist.availability?.sessionDuration || 'N/A'
  const daysOfWeek = therapist.availability?.days?.join(', ') || 'Not specified'

  return (
    <motion.div
      onClick={onClick}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="
        group relative flex h-full cursor-pointer flex-col
        overflow-hidden rounded-2xl border-2 border-border
        bg-card p-6 shadow-soft transition-all
        hover:border-primary hover:shadow-lg
        sm:p-6
      "
    >
      {/* Top hover gradient bar */}
      <div
        className="
          absolute inset-x-0 top-0 h-1
          origin-left scale-x-0
          bg-gradient-to-r from-primary to-primary-dark
          transition-transform duration-300
          group-hover:scale-x-100
        "
      />

      {/* Header */}
      <div className="mb-4 flex items-start justify-between">
        <div
          className="
            flex h-20 w-20 shrink-0 items-center justify-center
            rounded-xl text-2xl font-semibold text-white
            bg-gradient-to-br from-primary to-primary-dark
            shadow-md sm:h-20 sm:w-20
          "
        >
          {therapist.avatar || 'T'}
        </div>

        {therapist.verified && (
          <div
            className="
              flex items-center gap-1 rounded-xl
              bg-[hsl(120_40%_90%)]
              px-3 py-1 text-xs font-semibold
              text-[hsl(120_45%_30%)]
            "
          >
            <span className="text-sm">✓</span>
            {therapist.verificationBadge || 'Verified'}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex-1">
        <h3 className="mb-1 text-xl font-bold text-primary">
          {therapist.fullName || therapist.name}
        </h3>

        <p className="mb-3 text-sm font-medium text-muted-foreground">
          {therapist.title || 'Therapist'}
        </p>

        {/* Rating */}
        <div className="mb-4 flex items-center gap-2">
          <span className="text-lg">⭐</span>
          <span className="font-semibold text-primary">
            {therapist.rating || 'N/A'}
          </span>
          {therapist.totalReviews && (
            <span className="text-xs text-muted-foreground">
              ({therapist.totalReviews} reviews)
            </span>
          )}
        </div>

        {/* Specialities */}
        <div className="mb-4 flex flex-wrap gap-2">
          {therapist.specialities?.slice(0, 3).map((spec, idx) => (
            <span
              key={idx}
              className="
                rounded-xl bg-secondary px-3 py-1
                text-xs font-medium text-primary
              "
            >
              {spec}
            </span>
          ))}

          {therapist.specialities?.length > 3 && (
            <span
              className="
                rounded-xl bg-muted px-3 py-1
                text-xs font-medium text-muted-foreground
              "
            >
              +{therapist.specialities.length - 3} more
            </span>
          )}
        </div>

        {/* Bio */}
        <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {therapist.bio || 'Professional therapist...'}
        </p>

        {/* Details */}
        <div className="space-y-2 border-t border-border pt-4 text-sm">
          <DetailRow
            label="Availability"
            value={availabilityStatus}
            valueClass={
              availabilityStatus === 'Available'
                ? 'text-[hsl(120_45%_35%)]'
                : 'text-[hsl(0_55%_45%)]'
            }
          />

          <DetailRow
            label="Session Duration"
            value={`${sessionDuration} min`}
          />

          <DetailRow
            label="Days"
            value={daysOfWeek}
            valueClass="text-right text-xs"
          />

          {/* Time Slots */}
          {timeSlots.length > 0 && (
            <div className="flex items-start justify-between gap-2">
              <span className="font-medium text-muted-foreground">
                Time Slots:
              </span>

              <span className="flex flex-wrap justify-end gap-1 text-right">
                {visibleSlots.map((slot, idx) => (
                  <span
                    key={idx}
                    className={`
                      inline-block rounded-xl border px-2 py-1 text-[11px] font-medium
                      ${
                        availabilityStatus === 'Available'
                          ? 'bg-[hsl(120_40%_90%)] text-[hsl(120_45%_30%)] border-[hsl(120_35%_80%)]'
                          : 'bg-[hsl(0_70%_90%)] text-[hsl(0_55%_45%)] border-[hsl(0_60%_80%)]'
                      }
                    `}
                  >
                    {slot}
                  </span>
                ))}

                {timeSlots.length > 3 && (
                  <span className="text-xs text-muted-foreground">
                    +{timeSlots.length - 3} more
                  </span>
                )}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between gap-4 border-t border-border pt-4 sm:flex-row flex-col">
        <div>
          <div className="text-2xl font-bold text-primary">
            {therapist.sessionFee ||
              therapist.price?.replace('/session', '') ||
              'N/A'}
          </div>
          <div className="text-xs text-muted-foreground">
            {therapist.currency || 'USD'}/session
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="
            w-full rounded-xl bg-primary px-6 py-3
            text-sm font-semibold text-primary-foreground
            transition hover:bg-primary-dark
            sm:w-auto
          "
          onClick={() => navigate(`/therapists/${therapist.id}`)}
        >
          View Profile
        </motion.button>
      </div>
    </motion.div>
  )
}

/* Reusable row */
function DetailRow({ label, value, valueClass = '' }) {
  return (
    <div className="flex items-center justify-between">
      <span className="font-medium text-muted-foreground">{label}:</span>
      <span className={`font-semibold text-primary ${valueClass}`}>
        {value}
      </span>
    </div>
  )
}

export default TherapistCard
