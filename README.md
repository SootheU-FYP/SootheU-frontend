# SootheU Frontend

## Project Purpose
SootheU aims to deliver a smart, accessible mental-health platform that blends AI-driven emotional support with professional therapy services. It provides users with an avatar-based chatbot for real-time mood regulation, sentiment analysis, and personalized CBT-inspired guidance. Alongside this, the system connects users to certified therapists through secure scheduling and payment workflows. The goal is to close the gap between self-help tools and formal mental-health care through a scalable, digital-first experience.


## Project Structure
```
├── .husky/
├── node_modules/
├── src/
│   │
│   ├── components/
│   │   ├── Button.jsx
│   │   └── Input.jsx
│   │
│   ├── features/
│   │   ├── appointments/
│   │   │   ├── controllers/
│   │   │   │   └── Appointments.controller.js
│   │   │   ├── models/
│   │   │   │   └── Appointments.model.js
│   │   │   └── views/
│   │   │       └── BookAppointment.jsx
│   │   │
│   │   └── users/
│   │       ├── controllers/
│   │       │   └── UserProfile.controller.js
│   │       ├── models/
│   │       │   └── UserProfile.model.js
│   │       └── views/
│   │           └── ViewUserProfile.jsx
│   │       .
│   │       .
│   │       .
│   │
│   ├── hooks/
│   │   └── useAuth.js
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── utils/
│   │   ├── API.js
│   │   └── Auth.js
│   │
│   ├── styles/
│   │   └── index.css
│   │
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── .prettierrc
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```


## Tech Stack
The SootheU frontend is built using modern, scalable, and maintainable technologies:

- **Node.js** – JavaScript runtime for development and package management.
- **React.js** – For building reusable UI components and managing state efficiently.
- **Tailwind CSS** – For utility-first, responsive, and customizable styling.
- **Vite** – Fast build tool for development and optimized production builds.
- **JavaScript (ES6+)** – Core programming language for frontend logic.
- **React Router** – For client-side routing and navigation.
- **Axios** – For communicating with backend APIs.
- **ESLint & Prettier** – For code quality, linting, and formatting consistency.
- **Husky & lint-staged** – Pre-commit hooks ensuring clean and error-free code.


## Setup Instructions

### Clone the repository 
```bash
git clone https://github.com/SootheU-FYP/SootheU-frontend.git
cd SootheU-frontend
```

### Install Node.js dependencies
Make sure you have Node.js installed (v18+ recommended). Then run:
```bash
npm install
```

### Start the development server
```bash
npm run dev
```

### Build for production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```
### Lint and format your code
```bash
npm run lint
```