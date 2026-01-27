# Contraction Tracker

A Progressive Web App (PWA) for timing and tracking contractions during labour. Helps monitor patterns, distinguish between Braxton Hicks and real labour, and communicate with medical personnel.

**Status:** Phase 1 Complete (Timer MVP)

## Features (Current)

- **Timer** - Single-tap start/stop for timing contractions
- **Severity Recording** - Mild/Moderate/Intense/Skip options after each contraction
- **Persistence** - Data saved to localStorage with validation
- **Theme Support** - System/Light/Dark modes
- **Accessibility** - ARIA labels, keyboard navigation, screen reader support
- **Security** - Content Security Policy headers configured

## Planned Features

- History view with chart and list
- 5-1-1 pattern detection alerts
- PDF and CSV export
- Emergency contact alerts (SMS/WhatsApp)
- PWA (installable, offline support)

## Setup

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type check
npx tsc --noEmit

# Lint
npm run lint
```

## Project Structure

```
src/
├── components/
│   ├── common/           # Button, Modal, Badge
│   ├── SeverityPicker/   # Post-contraction severity selection
│   └── Timer/            # TimerButton, TimerDisplay, LastContractionSummary
├── contexts/
│   ├── ContractionsContext.tsx  # Contraction CRUD operations
│   ├── SettingsContext.tsx      # Theme and preferences
│   └── TimerContext.tsx         # Timer state (10Hz updates)
├── hooks/
│   └── useVibration.ts   # Haptic feedback wrapper
├── screens/
│   └── TimerScreen.tsx   # Main timer interface
├── types/
│   └── index.ts          # TypeScript interfaces
├── utils/
│   ├── helpers.ts        # Formatting utilities
│   └── storage.ts        # localStorage wrapper with validation
├── App.tsx               # Root component with providers
└── main.tsx              # Entry point
```

## Tech Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4
- localStorage for persistence

## Documentation

- [Design Document](../docs/plans/2026-01-27-contraction-tracker-design.md)
- [Implementation Plan](../docs/plans/2026-01-27-contraction-tracker-implementation-plan.md)

## Privacy

All data is stored locally on your device. No data is sent to any server.
