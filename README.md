## Closer – Tinder-style App Monorepo

This repository scaffolds a production-ready mobile + backend + admin system:

- React Native mobile app (TypeScript) with Navigation, Redux Toolkit, RTK Query, Firebase (Auth/FCM), Socket.IO client, theming
- Node.js (Express) backend with TypeScript and Sequelize (PostgreSQL/SQLite)
- React + Vite Admin Dashboard

### Commands

```bash
npm run start          # Start RN Metro
npm run android        # Build Android
npm run ios            # Build iOS
npm run server         # Start backend dev server
npm run admin          # Start admin dashboard
```

### Mobile structure

- `src/app/store.ts` – Redux store
- `src/services/api` – RTK Query base + endpoints
- `src/features/*` – slices for auth, profile, matches, chat, subscription
- `src/navigation/*` – navigators (stack + tabs)
- `src/screens/*` – screens
- `src/theme/theme.ts` – global theme (light/dark)

### Next steps

- Configure Firebase (native) and add FCM token registration to backend
- Implement swipe deck, optimistic like/dislike and match push flow
- Implement Socket.IO chat service (presence, typing, receipts)
- Build backend (`server/`) and admin (`admin/`)
