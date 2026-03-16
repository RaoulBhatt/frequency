/**
 * MOCK DATA
 * Placeholder data for demo. Replace with real API calls in production.
 */

export const MOCK_CONNECTIONS = [
  {
    id: 1,
    name: 'Luna',
    freq: 'elevated',
    match: 94,
    msg: 'The energy at this stage is unreal',
    distance: '12m away',
    online: true,
    photo: null,
  },
  {
    id: 2,
    name: 'Kai',
    freq: 'fluid',
    match: 89,
    msg: 'Looking for someone to explore the art installations with',
    distance: '25m away',
    online: true,
    photo: null,
  },
  {
    id: 3,
    name: 'Nova',
    freq: 'social',
    match: 87,
    msg: null,
    distance: '8m away',
    online: true,
    photo: null,
  },
  {
    id: 4,
    name: 'Zephyr',
    freq: 'dreamlike',
    match: 82,
    msg: 'This set is transcendent',
    distance: '40m away',
    online: false,
    photo: null,
  },
  {
    id: 5,
    name: 'Sage',
    freq: 'grounded',
    match: 78,
    msg: 'Found the best spot to watch from',
    distance: '18m away',
    online: true,
    photo: null,
  },
];

export const MOCK_CHAT_MESSAGES = [
  { from: 'them', text: 'hey, the AI matched us — your frequency is wild right now 🌊', time: '11:42 PM' },
  { from: 'me', text: 'haha i can feel it! where are you at?', time: '11:43 PM' },
  { from: 'them', text: 'near the left speaker stack, the bass here is everything', time: '11:43 PM' },
  { from: 'them', text: 'drift over if you want ✨', time: '11:44 PM' },
];

export const MOCK_EVENT = {
  id: 'neon-horizon-2026',
  name: 'Neon Horizon Festival',
  location: 'LA Event Space',
  attendees: 2847,
};
