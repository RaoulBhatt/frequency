# FREQ — Find Your Frequency

> Real-time AI-powered social discovery platform for live events.

FREQ connects people at festivals, concerts, and conferences based on energy, mood, and intent — not profiles. The interface adapts in real-time to your frequency state, creating a present-moment, non-performative connection experience.

---

## Quick Start

```bash
# Clone the repo
git clone https://github.com/your-org/frequency-app.git
cd frequency-app

# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

The app runs at `http://localhost:3000`.

---

## Project Structure

```
frequency-app/
├── public/                  # Static assets
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Avatar.jsx       # Photo avatar with frequency glow
│   │   ├── FrequencyButton.jsx
│   │   ├── GlassButton.jsx  # Primary CTA button
│   │   ├── Particle.jsx     # Floating ambient particles
│   │   └── PulseOrb.jsx     # Map energy cluster orbs
│   ├── hooks/
│   │   └── useCamera.js     # Camera access & photo capture
│   ├── screens/
│   │   ├── SplashScreen.jsx
│   │   ├── OnboardScreen.jsx
│   │   ├── PhotoScreen.jsx  # Camera selfie capture
│   │   ├── IntakeScreen.jsx # AI calibration questions
│   │   ├── ProcessingScreen.jsx
│   │   ├── FreqSelectScreen.jsx
│   │   ├── EventScreen.jsx
│   │   ├── MapScreen.jsx    # Live event map + connections
│   │   └── ChatScreen.jsx   # Temporary messaging
│   ├── store/
│   │   └── useStore.js      # Zustand global state
│   ├── styles/
│   │   └── global.css       # Animations, variables, reset
│   ├── utils/
│   │   ├── frequencies.js   # Frequency definitions & colors
│   │   ├── intakeQuestions.js
│   │   └── mockData.js      # Demo placeholder data
│   ├── App.jsx              # Screen router
│   └── main.jsx             # Entry point
├── index.html
├── package.json
├── vite.config.js
└── .gitignore
```

---

## Core Concepts

### Frequency-Adaptive UI
The entire interface — background gradients, glow colors, animation speeds, particle effects — morphs based on the user's selected frequency state:

| Frequency | Palette | Vibe |
|-----------|---------|------|
| Fluid | Blue/Teal | Flowing, open |
| Elevated | Violet/Rose | Electric, alive |
| Grounded | Charcoal/Amber | Steady, present |
| Dreamlike | Lavender/Mist | Ethereal, drifting |
| Focused | Green/Emerald | Intentional, sharp |
| Social | Red/Rose | Outgoing, magnetic |

### User Flow
1. **Splash** → Brand reveal
2. **Onboard** → Age gate + privacy promise
3. **Photo** → Camera selfie capture (skippable)
4. **Intake** → 3 mood-based AI calibration questions
5. **Processing** → AI determines your frequency
6. **Frequency Select** → Confirm or shift your vibe
7. **Event Entry** → Join the live event
8. **Map** → Energy clusters, aligned connections, nudges
9. **Chat** → Temporary event-scoped messaging

### Design Philosophy
- **Calm > Loud** — No badges, no metrics, no feeds
- **Temporary > Permanent** — Data expires with the event
- **Present > Performative** — No swipe mechanics, no optimization
- **Dark mode first** — Liquid glass aesthetic with soft glow fields

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Build | Vite 6 |
| State | Zustand |
| Animations | Framer Motion (available), CSS keyframes |
| Styling | CSS-in-JS (inline) + global CSS |
| Camera | Navigator.getUserMedia API |

---

## Configuration

### Environment Variables
Create a `.env` file for production configuration:

```env
VITE_API_URL=https://api.freq.app
VITE_WS_URL=wss://ws.freq.app
VITE_EVENT_ID=default
```

---

## Roadmap

### Phase 1: MVP (Current)
- [x] Frequency-adaptive UI system
- [x] AI intake / calibration flow
- [x] Camera selfie capture
- [x] Live map with energy clusters
- [x] Connection matching display
- [x] Event-scoped chat
- [x] Nudge system

### Phase 2: Backend Integration
- [ ] WebSocket real-time messaging
- [ ] AI matching engine (server-side)
- [ ] User authentication (passwordless)
- [ ] Event management / admin panel
- [ ] Geolocation-based proximity

### Phase 3: Scale
- [ ] Multi-event support
- [ ] Conference mode
- [ ] Media sharing
- [ ] Virtual gifts / reactions
- [ ] Wearable integrations (Apple Watch, Meta Ray-Bans)
- [ ] Always-on mode (beyond events)

---

## Team

| Name | Role |
|------|------|
| Raul | Tech Lead / CTO |
| Michelle | CFO / Strategy |
| Curtis | BD / Partnerships |
| TJ | Creative / Co-founder |

---

## License

Proprietary — All rights reserved.
