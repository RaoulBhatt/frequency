/**
 * AI CALIBRATION QUESTIONS
 * Short, mood-based prompts designed for 60-120 second intake.
 * These drive the AI matching engine to determine user frequency.
 */

export const INTAKE_QUESTIONS = [
  {
    id: 'energy',
    question: 'Right now, you feel more like...',
    answers: [
      'Dancing all night',
      'Vibing in the moment',
      'Meeting new souls',
      'Exploring the unknown',
    ],
  },
  {
    id: 'connection',
    question: 'Your ideal connection tonight is...',
    answers: [
      'Someone to move with',
      'A deep conversation',
      'A whole crew energy',
      'A beautiful stranger',
    ],
  },
  {
    id: 'mood',
    question: 'Your energy right now is...',
    answers: [
      'Electric and restless',
      'Calm and open',
      'Curious and searching',
      'Warm and magnetic',
    ],
  },
];
