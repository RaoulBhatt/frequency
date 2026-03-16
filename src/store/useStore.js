import { create } from 'zustand';
import { FREQUENCIES, getRandomFrequency } from '../utils/frequencies';

/**
 * GLOBAL APP STORE (Zustand)
 * Manages frequency state, user profile, connections, and navigation.
 */

const useStore = create((set, get) => ({
  // ---- Navigation ----
  screen: 'splash',
  transitioning: false,

  navigateTo: (screen) => {
    set({ transitioning: true });
    setTimeout(() => {
      set({ screen, transitioning: false });
    }, 400);
  },

  // ---- Frequency ----
  frequency: 'fluid',
  setFrequency: (freq) => set({ frequency: freq }),
  getCurrentFreq: () => FREQUENCIES[get().frequency] || FREQUENCIES.fluid,

  // ---- User Profile ----
  profilePhoto: null,
  setProfilePhoto: (photo) => set({ profilePhoto: photo }),

  userName: null,
  setUserName: (name) => set({ userName: name }),

  // ---- AI Intake ----
  intakeStep: 0,
  intakeAnswers: [],

  answerIntake: (answer) => {
    const { intakeStep, intakeAnswers } = get();
    set({
      intakeAnswers: [...intakeAnswers, answer],
      intakeStep: intakeStep + 1,
    });
  },

  resetIntake: () => set({ intakeStep: 0, intakeAnswers: [] }),

  // ---- AI Processing Result ----
  assignRandomFrequency: () => {
    set({ frequency: getRandomFrequency() });
  },

  // ---- Connections ----
  selectedConnection: null,
  setSelectedConnection: (conn) => set({ selectedConnection: conn }),

  // ---- Chat ----
  messages: [],
  initMessages: (msgs) => set({ messages: msgs }),
  addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),

  // ---- Map State ----
  freqSelectorOpen: false,
  toggleFreqSelector: () => set((s) => ({ freqSelectorOpen: !s.freqSelectorOpen })),
  closeFreqSelector: () => set({ freqSelectorOpen: false }),

  // ---- Nudge ----
  nudge: null,
  setNudge: (text) => set({ nudge: text }),
  clearNudge: () => set({ nudge: null }),

  // ---- Reset (for demo purposes) ----
  resetApp: () => set({
    screen: 'splash',
    frequency: 'fluid',
    profilePhoto: null,
    intakeStep: 0,
    intakeAnswers: [],
    selectedConnection: null,
    messages: [],
    freqSelectorOpen: false,
    nudge: null,
  }),
}));

export default useStore;
