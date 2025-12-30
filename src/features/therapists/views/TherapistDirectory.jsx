import React, { useState, useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fetchTherapists } from '../controller/therapistController'
import TherapistCard from '../components/TherapistCard'

function TherapistDirectory() {
  const navigate = useNavigate()

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState('')
  const [therapists, setTherapists] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)

  const itemsPerPage = 10

  useEffect(() => {
    const loadTherapists = async () => {
      setLoading(true)
      const data = await fetchTherapists({
        searchQuery,
        specialty: selectedSpecialty,
      })
      setTherapists(data)
      setLoading(false)
    }
    loadTherapists()
  }, [searchQuery, selectedSpecialty])

  const allSpecialties = useMemo(() => {
    const set = new Set()
    therapists.forEach(t =>
      t.specialities?.forEach(s => set.add(s))
    )
    return Array.from(set).sort()
  }, [therapists])

  const totalPages = Math.ceil(therapists.length / itemsPerPage)

  const paginatedTherapists = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return therapists.slice(start, start + itemsPerPage)
  }, [therapists, currentPage])

  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, selectedSpecialty])

  return (
    <div className="min-h-screen bg-background px-4 py-10 overflow-x-hidden">
      <div className="mx-auto w-full max-w-6xl">

        {/* Title */}
        <motion.h1
          className="mb-8 text-center text-3xl font-bold text-primary"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Find a Therapist
        </motion.h1>

        {/* Search + Filter */}
        <motion.div
          className="mb-8 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <input
            type="text"
            placeholder="Search by name"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="
              w-full max-w-[260px]
              rounded-full border-2 border-border
              bg-card px-5 py-3 text-sm text-foreground
              placeholder:text-muted-foreground
              focus:outline-none focus:ring-2 focus:ring-ring/30
            "
          />

          <select
            value={selectedSpecialty}
            onChange={(e) => setSelectedSpecialty(e.target.value)}
            className="
              w-full max-w-[180px]
              appearance-none rounded-full border-2 border-border
              bg-card px-5 py-3 pr-10 text-sm text-foreground
              focus:outline-none focus:ring-2 focus:ring-ring/30
              bg-no-repeat bg-right
            "
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='hsl(270 25% 30%)' d='M6 9L1 4h10z'/%3E%3C/svg%3E\")",
              backgroundPosition: 'right 1rem center',
            }}
          >
            <option value="">All Specialties</option>
            {allSpecialties.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </motion.div>

        {/* Results count */}
        {!loading && (
          <p className="mb-6 text-center text-sm font-medium text-muted-foreground">
            {therapists.length} therapist{therapists.length !== 1 && 's'} found
          </p>
        )}

        {/* Loading */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-muted border-t-primary" />
            <p className="text-muted-foreground">Loading therapists...</p>
          </div>
        ) : (
          <div
            className="
              grid gap-6
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
            "
          >
            {paginatedTherapists.length > 0 ? (
              paginatedTherapists.map((therapist, i) => (
                <motion.div
                  key={therapist.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover-lift"
                >
                  <TherapistCard
                    therapist={therapist}
                    onClick={() => navigate(`/therapists/${therapist.id}`)}
                  />
                </motion.div>
              ))
            ) : (
              <div className="col-span-full rounded-2xl bg-card p-12 text-center shadow-soft">
                <p className="text-lg text-muted-foreground">
                  No therapists found matching your criteria.
                </p>
                <p className="mt-2 text-sm text-muted-foreground/70">
                  Try adjusting your search or filters.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="
                rounded-xl bg-primary px-6 py-3
                text-sm font-semibold text-primary-foreground
                transition hover:bg-primary-dark disabled:opacity-50
              "
            >
              Previous
            </button>

            <span className="text-sm font-medium text-muted-foreground">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="
                rounded-xl bg-primary px-6 py-3
                text-sm font-semibold text-primary-foreground
                transition hover:bg-primary-dark disabled:opacity-50
              "
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default TherapistDirectory
