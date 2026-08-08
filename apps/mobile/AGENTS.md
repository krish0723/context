# Mobile App

Expo SDK 54 React Native app — primary product surface for Locus.

## File Structure
- `App.tsx` — Entry point
- `screens/` — Screen components (`[Feature]Screen.tsx`)
- `components/` — Reusable UI
- `navigation/` — Navigators and tab chrome
- `lib/` — API client, theme, Supabase client
- `types/` — TypeScript interfaces
- `__tests__/` — Jest suites

## Patterns
- Data via React Navigation params until a global store is justified
- NativeWind `className` for styling
- Animations with Reanimated when needed

## Design System (starter)
- Dark-first palette in `lib/theme.ts` and `tailwind.config.js`
- Background `#0b1020`, accent `#7dd3c7`, text `#e8eef7`
