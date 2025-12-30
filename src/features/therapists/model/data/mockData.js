// Mock data for the dashboard

export const doctorInfo = {
  name: 'Dr. Azan',
  avatar: 'DA',
  joinDate: new Date('2023-01-15'),
}

export const visitsToday = {
  total: 24,
  newPatients: {
    count: 8,
    change: 12.5, // percentage
  },
  oldPatients: {
    count: 16,
    change: -5.2,
  },
}

export const revenueData = {
  weekly: [
    { label: 'Mon', revenue: 1200, appointments: 8 },
    { label: 'Tue', revenue: 1500, appointments: 10 },
    { label: 'Wed', revenue: 1800, appointments: 12 },
    { label: 'Thu', revenue: 1400, appointments: 9 },
    { label: 'Fri', revenue: 2000, appointments: 14 },
    { label: 'Sat', revenue: 1600, appointments: 11 },
    { label: 'Sun', revenue: 1100, appointments: 7 },
  ],
  monthly: [
    { label: 'Jan', revenue: 45000, appointments: 280 },
    { label: 'Feb', revenue: 48000, appointments: 295 },
    { label: 'Mar', revenue: 52000, appointments: 310 },
    { label: 'Apr', revenue: 49000, appointments: 290 },
    { label: 'May', revenue: 55000, appointments: 330 },
    { label: 'Jun', revenue: 58000, appointments: 350 },
  ],
  yearly: [
    { label: '2021', revenue: 480000, appointments: 3200 },
    { label: '2022', revenue: 520000, appointments: 3500 },
    { label: '2023', revenue: 580000, appointments: 3800 },
    { label: '2024', revenue: 620000, appointments: 4100 },
  ],
}

export const appointments = [
  { date: '2025-12-15', time: '10:00 AM', status: 'completed', patientId: 'p1' },
  { date: '2025-12-15', time: '11:30 AM', status: 'completed', patientId: 'p2' },
  { date: '2025-12-15', time: '02:00 PM', status: 'scheduled', patientId: 'p3' },
  { date: '2025-12-16', time: '09:00 AM', status: 'scheduled', patientId: 'p4' },
  { date: '2025-12-31', time: '10:30 AM', status: 'cancelled', patientId: 'p5' },
  { date: '2025-12-31', time: '11:00 AM', status: 'scheduled', patientId: 'p1' },
  { date: '2025-12-31', time: '03:00 PM', status: 'scheduled', patientId: 'p6' },
]

export const patients = [
  {
    id: 'p1',
    name: 'Sarah Johnson',
    avatar: 'SJ',
    visitReason: 'Anxiety Management',
    lastVisit: '2024-01-10',
    totalVisits: 12,
    status: 'active',
  },
  {
    id: 'p2',
    name: 'Michael Chen',
    avatar: 'MC',
    visitReason: 'Depression Therapy',
    lastVisit: '2024-01-08',
    totalVisits: 8,
    status: 'active',
  },
  {
    id: 'p3',
    name: 'Emily Davis',
    avatar: 'ED',
    visitReason: 'Stress Counseling',
    lastVisit: '2024-01-12',
    totalVisits: 5,
    status: 'active',
  },
  {
    id: 'p4',
    name: 'James Wilson',
    avatar: 'JW',
    visitReason: 'PTSD Treatment',
    lastVisit: '2024-01-09',
    totalVisits: 15,
    status: 'active',
  },
  {
    id: 'p5',
    name: 'Lisa Anderson',
    avatar: 'LA',
    visitReason: 'Couples Therapy',
    lastVisit: '2024-01-11',
    totalVisits: 6,
    status: 'active',
  },
  {
    id: 'p6',
    name: 'Robert Taylor',
    avatar: 'RT',
    visitReason: 'ADHD Management',
    lastVisit: '2024-01-13',
    totalVisits: 10,
    status: 'active',
  },
]

export const patientDetails = {
  p1: {
    ...patients[0],
    appointments: [
      {
        date: '2024-01-15',
        day: 'Monday',
        time: '10:00 AM',
        duration: '60 min',
        description: 'Anxiety management session focusing on coping strategies',
        prescription: 'Continue current medication. Practice breathing exercises daily.',
        fee: 150,
        status: 'completed',
      },
      {
        date: '2024-01-10',
        day: 'Wednesday',
        time: '11:00 AM',
        duration: '60 min',
        description: 'Follow-up session on progress',
        prescription: 'Maintain current treatment plan',
        fee: 150,
        status: 'completed',
      },
    ],
  },
  p2: {
    ...patients[1],
    appointments: [
      {
        date: '2024-01-15',
        day: 'Monday',
        time: '11:30 AM',
        duration: '45 min',
        description: 'Depression therapy session',
        prescription: 'Adjust medication dosage as discussed',
        fee: 120,
        status: 'completed',
      },
    ],
  },
  // Add more patient details as needed
}

export const chatMessages = {
  p1: [
    { id: 1, sender: 'patient', text: 'Hello doctor, I have a question about my medication', time: '10:30 AM', date: '2024-01-14' },
    { id: 2, sender: 'doctor', text: 'Hello Sarah, I\'m here to help. What would you like to know?', time: '10:35 AM', date: '2024-01-14' },
    { id: 3, sender: 'patient', text: 'Should I take it in the morning or evening?', time: '10:36 AM', date: '2024-01-14' },
    { id: 4, sender: 'doctor', text: 'It\'s best to take it in the morning with breakfast for better absorption.', time: '10:40 AM', date: '2024-01-14' },
  ],
  p2: [
    { id: 1, sender: 'patient', text: 'Hi Dr. Azan, can we reschedule our next appointment?', time: '09:15 AM', date: '2024-01-14' },
    { id: 2, sender: 'doctor', text: 'Of course, Michael. What time works better for you?', time: '09:20 AM', date: '2024-01-14' },
  ],
  // Add more chat messages
}

export const patientIntakeData = {
  weekly: {
    high: { count: 45, cancelled: 3, completed: 42, trend: 'up' },
    medium: { count: 30, cancelled: 5, completed: 25, trend: 'stable' },
    low: { count: 15, cancelled: 2, completed: 13, trend: 'down' },
  },
  monthly: {
    high: { count: 180, cancelled: 12, completed: 168, trend: 'up' },
    medium: { count: 120, cancelled: 18, completed: 102, trend: 'stable' },
    low: { count: 60, cancelled: 8, completed: 52, trend: 'down' },
  },
  yearly: {
    high: { count: 2160, cancelled: 144, completed: 2016, trend: 'up' },
    medium: { count: 1440, cancelled: 216, completed: 1224, trend: 'stable' },
    low: { count: 720, cancelled: 96, completed: 624, trend: 'down' },
  },
}

