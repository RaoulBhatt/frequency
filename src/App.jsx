import React from 'react';
import useStore from './store/useStore';
import { FREQUENCIES } from './utils/frequencies';

// Screens
import SplashScreen from './screens/SplashScreen';
import OnboardScreen from './screens/OnboardScreen';
import PhotoScreen from './screens/PhotoScreen';
import IntakeScreen from './screens/IntakeScreen';
import ProcessingScreen from './screens/ProcessingScreen';
import FreqSelectScreen from './screens/FreqSelectScreen';
import EventScreen from './screens/EventScreen';
import MapScreen from './screens/MapScreen';
import ChatScreen from './screens/ChatScreen';

/**
 * FREQUENCY APP — Main Router
 * Renders the appropriate screen based on global state.
 * The entire app container adapts its background gradient to the active frequency.
 */

const SCREENS = {
  splash: SplashScreen,
  onboard: OnboardScreen,
  photo: PhotoScreen,
  intake: IntakeScreen,
  processing: ProcessingScreen,
  freqselect: FreqSelectScreen,
  event: EventScreen,
  map: MapScreen,
  chat: ChatScreen,
};

export default function App() {
  const { screen, transitioning, frequency } = useStore();
  const f = FREQUENCIES[frequency] || FREQUENCIES.fluid;

  const ScreenComponent = SCREENS[screen];

  if (!ScreenComponent) {
    return <div style={{ color: 'red', padding: 40 }}>Unknown screen: {screen}</div>;
  }

  return (
    <div
      className="app-container"
      style={{
        background: f.bg,
        color: '#e2e8f0',
        opacity: transitioning ? 0 : 1,
        transform: transitioning ? 'scale(0.98)' : 'scale(1)',
        transitionProperty: 'opacity, transform, background',
        transitionDuration: '0.4s, 0.4s, 0.9s',
      }}
    >
      <ScreenComponent />
    </div>
  );
}
