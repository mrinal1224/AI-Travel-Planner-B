# AI Travel Planner (Feature 1)

Base architecture for a scalable AI Travel Planner MVP.

This feature includes:

- Vite + React project setup
- Tailwind CSS v4 integration
- React Router route tree with layout separation
- Placeholder pages for core product views
- Firebase initialization shell (safe when env is missing)
- AI service placeholder module

## Getting Started

Requirements: Node.js 18+ and npm.

```bash
npm install
cp .env.example .env
npm run dev
```

You can leave `.env` values empty in development; the app still runs and Firebase initialization is skipped with a clear console message.

## Scripts

- `npm run dev` - Start local dev server
- `npm run build` - Create production build
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Current Structure

```txt
src/
  components/
    auth/
    budget/
    chat/
    common/
    dashboard/
    itinerary/
    layout/
    trip/
  context/
  hooks/
  pages/
  routes/
  services/
    ai/
    firebase/
  utils/
```

## Out of Scope for Feature 1

- Authentication logic
- Protected routes
- Firestore CRUD
- Itinerary generation logic
- Trip chat assistant behavior
