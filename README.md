# Next Courses 🎓

A modern, full-stack Course Management System built with **Next.js**, **TypeScript**, and **Firebase**. This platform provides a seamless experience for managing and browsing educational content, featuring role-based access control and automated database triggers via Cloud Functions.

## 🚀 Features

- **Categorized Course Catalog:** Browse courses by proficiency levels (Beginner, Advanced).
- **Admin Management:** Comprehensive dashboard for administrators to create, edit, and delete courses.
- **Automated Promotion Tracking:** Firebase Cloud Functions automatically maintain promotion counters when courses are added, updated, or deleted.
- **Role-Based Access Control (RBAC):** Secure routes and administrative actions protected by Firebase Auth and custom user roles.
- **Data Synchronization:** Real-time updates and efficient data fetching using Firestore.
- **User Management:** Custom user creation workflow integrated with Cloud Functions.
- **Local Development Environment:** Full support for Firebase Emulators (Auth, Firestore, Functions, Storage) for a risk-free development experience.

## 🛠️ Technical Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **UI & Styling:**
  - [Material UI (MUI)](https://mui.com/)
  - [Tailwind CSS 4](https://tailwindcss.com/)
  - [Lucide React](https://lucide.dev/) (Icons)
- **Backend & Database:** [Firebase Firestore](https://firebase.google.com/docs/firestore)
- **Authentication:** [Firebase Auth](https://firebase.google.com/docs/auth) with [React FirebaseUI](https://github.com/firebase/firebaseui-web-react)
- **Serverless Logic:** [Firebase Cloud Functions (v2)](https://firebase.google.com/docs/functions)
- **State Management:** [Zustand](https://zustand-demo.pmnd.rs/)
- **File Storage:** [Firebase Storage](https://firebase.google.com/docs/storage)

## 🛠️ Getting Started

### Prerequisites

- Node.js (v20+ recommended)
- Firebase CLI (`npm install -g firebase-tools`)
- Java Runtime Environment (for Firebase Emulators)

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd next-courses
   ```

2. Install dependencies:

   ```bash
   npm install
   cd functions && npm install && cd ..
   ```

3. Configure Firebase:
   Update `src/config/firebaseConfig.ts` with your Firebase project credentials or use the emulators.

### Local Development

This project is optimized for use with Firebase Emulators.

1. Start the emulators with test data:

   ```bash
   npm run local-dev
   ```

2. Run the Next.js development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧪 Firebase Emulators

The project includes pre-configured test data in the `test-data` directory. When running `npm run local-dev`, the following services are emulated:

- **Firestore:** [http://localhost:8080](http://localhost:8080)
- **Auth:** [http://localhost:9099](http://localhost:9099)
- **Functions:** [http://localhost:5001](http://localhost:5001)
- **Storage:** [http://localhost:9199](http://localhost:9199)
- **Emulator UI:** [http://localhost:4000](http://localhost:4000)
