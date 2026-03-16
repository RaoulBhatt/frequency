import React from 'react';
import useStore from '../store/useStore';
import { ParticleField } from '../components/Particle';
import { INTAKE_QUESTIONS } from '../utils/intakeQuestions';

export default function IntakeScreen() {
  const { navigateTo, getCurrentFreq, frequency, intakeStep, answerIntake, assignRandomFrequency } = useStore();
  const f = getCurrentFreq();

  const question = INTAKE_QUESTIONS[intakeStep];

  // If we've passed all questions, this screen shouldn't render
  if (!question) return null;

  const handleAnswer = (answer) => {
    answerIntake(answer);

    if (intakeStep >= INTAKE_QUESTIONS.length - 1) {
      // Last question — go to processing
      navigateTo('processing');
      setTimeout(() => {
        assignRandomFrequency();
        navigateTo('freqselect');
      }, 2800);
    }
  };

  return (
    <>
      <ParticleField freq={frequency} count={6} />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', padding: '60px 28px 40px' }}>
        {/* Progress bar */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 48 }}>
          {INTAKE_QUESTIONS.map((_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: 3,
                borderRadius: 2,
                background: i <= intakeStep ? f.glow : `${f.glow}22`,
                transition: 'background 0.5s ease',
              }}
            />
          ))}
        </div>

        <div style={{ fontSize: 11, letterSpacing: 5, textTransform: 'uppercase', color: f.glow, opacity: 0.6, marginBottom: 24 }}>
          calibrating your frequency
        </div>

        <div
          key={intakeStep}
          style={{ fontSize: 26, fontWeight: 700, marginBottom: 40, lineHeight: 1.3, animation: 'fadeInUp 0.5s ease both' }}
        >
          {question.question}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {question.answers.map((answer, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(answer)}
              style={{
                padding: '18px 24px',
                borderRadius: 16,
                border: `1px solid ${f.glow}22`,
                background: `${f.glow}08`,
                color: '#e2e8f0',
                fontSize: 15,
                textAlign: 'left',
                cursor: 'pointer',
                backdropFilter: 'blur(12px)',
                transition: 'all 0.3s ease',
                animation: `fadeInUp 0.5s ease ${0.1 + i * 0.08}s both`,
                fontFamily: 'inherit',
              }}
              onMouseEnter={(e) => {
                e.target.style.background = `${f.glow}18`;
                e.target.style.borderColor = `${f.glow}55`;
                e.target.style.transform = 'translateX(4px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = `${f.glow}08`;
                e.target.style.borderColor = `${f.glow}22`;
                e.target.style.transform = 'translateX(0)';
              }}
            >
              {answer}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
