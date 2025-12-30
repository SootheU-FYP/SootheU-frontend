// Controller for therapist data operations
// In production, these would make API calls to Django backend

import { getAllTherapists, getTherapistById } from '../model/therapists'

export const fetchTherapists = async (filters = {}) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      let therapists = getAllTherapists()
      
      // Apply filters
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase()
        therapists = therapists.filter((t) =>
          t.fullName.toLowerCase().includes(query)
        )
      }
      
      if (filters.specialty) {
        therapists = therapists.filter((t) =>
          t.specialities.includes(filters.specialty)
        )
      }
      
      resolve(therapists)
    }, 300) // Simulate network delay
  })
}

export const fetchTherapistById = async (id) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      const therapist = getTherapistById(id)
      resolve(therapist)
    }, 200)
  })
}

