import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { therapistsApi } from '../api/therapistsApi';
import TherapistCard from '../components/TherapistCard';
import PageLayout from '../../../components/PageLayout';

function TherapistDirectory() {
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [therapists, setTherapists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {
    const loadTherapists = async () => {
      setLoading(true);
      try {
        const data = await therapistsApi.getAll();
        const normalized = Array.isArray(data) ? data.map(therapistsApi.normalize) : [];
        setTherapists(normalized);
      } catch (error) {
        console.error('Failed to load therapists', error);
        setTherapists([]);
      } finally {
        setLoading(false);
      }
    };
    loadTherapists();
  }, []);

  const allSpecialties = useMemo(() => {
    const set = new Set();
    therapists.forEach((t) =>
      t.specialities?.forEach((s) => {
        const name = typeof s === 'object' ? s.name || s.title || '' : s;
        if (name) set.add(name);
      })
    );
    return Array.from(set).sort();
  }, [therapists]);

  const filteredTherapists = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return therapists.filter((therapist) => {
      const nameValue = therapist.fullName || therapist.user?.name || therapist.name || '';
      const matchesName = nameValue.toLowerCase().includes(query);
      const matchesSpecialty = selectedSpecialty
        ? therapist.specialities?.includes(selectedSpecialty)
        : true;

      return matchesName && matchesSpecialty;
    });
  }, [therapists, searchQuery, selectedSpecialty]);

  const totalPages = Math.ceil(filteredTherapists.length / itemsPerPage);

  const paginatedTherapists = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredTherapists.slice(start, start + itemsPerPage);
  }, [filteredTherapists, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedSpecialty]);

  return (
    <PageLayout title="Find a Therapist">
      <div className="min-h-screen bg-background px-4 py-10 overflow-x-hidden">
        <div className="mx-auto w-full max-w-6xl">
          {/* Search + Filter */}
          <motion.div
            className="mb-8 flex flex-wrap items-center justify-around gap-x-96"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <input
              type="text"
              placeholder="Search by name"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="
              w-full sm:max-w-[260px] md:max-w-sm lg:max-w-md
              rounded-full border-2 border-border
              bg-card px-5 py-3 text-sm text-foreground
              placeholder:text-muted-foreground
              focus:outline-none focus:ring-2 focus:ring-ring/30 
              mb-3
            "
            />

            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="
              w-full sm:max-w-[180px] lg:max-w-[220px]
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
              {allSpecialties.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </motion.div>

          {/* Results count */}
          {!loading && (
            <p className="mb-6 text-center text-sm font-medium text-muted-foreground">
              {filteredTherapists.length} therapist{filteredTherapists.length !== 1 && 's'} found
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
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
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
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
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
    </PageLayout>
  );
}

export default TherapistDirectory;
