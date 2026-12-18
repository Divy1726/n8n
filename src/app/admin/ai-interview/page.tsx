'use client';

import { useState } from 'react';
import { Camera, Settings2 } from 'lucide-react';
import { AdminShell } from '@/components/layout/AdminShell';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { createInterviewSession } from '@/lib/ai-api';
import { interviewDifficultyOptions, interviewRoleOptions } from '@/lib/ai';
import type { InterviewResult } from '@/types';
import styles from '@/styles/panel.module.scss';

export default function AdminAiInterviewPage() {
  const [role, setRole] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [sessionStarted, setSessionStarted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [session, setSession] = useState<InterviewResult | null>(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const questions = session?.questions ?? [];
  const currentQuestion = questions[questionIndex] ?? questions[0];

  const handleStartSession = async () => {
    if (!role || !difficulty) {
      setError('Select both the role and difficulty level before starting the interview.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await createInterviewSession({ role, difficulty });
      setSession(response);
      setSessionStarted(true);
      setQuestionIndex(0);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to generate interview questions right now.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AdminShell
      title="AI Interview System"
      description="Generate interview questions, answers, and guidance from the practice bank."
    >
      {!sessionStarted ? (
        <section className={`${styles.aiPanel} ${styles.centerCard}`}>
          <div className={styles.aiHeader}>
            <div className={styles.aiIcon}>
              <Settings2 size={28} />
            </div>
            <div>
              <h3>Interview Configuration</h3>
              <p>Choose a role and difficulty, then let the practice tool generate a structured interview pack.</p>
            </div>
          </div>

          <div className={styles.formGrid}>
            <Select label="Select Target Role" value={role} onChange={(e) => setRole(e.target.value)} className={styles.full}>
              <option value="">Please select a role...</option>
              {interviewRoleOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </Select>

            <Select label="Difficulty Level" value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className={styles.full}>
              <option value="">Choose difficulty...</option>
              {interviewDifficultyOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </Select>

            <div className={`${styles.backendNotice} ${styles.full}`}>
              Local demo with sample results. No live AI calls.
            </div>
          </div>

          <div className={styles.heroActions}>
            <Button
              fullWidth
              leftIcon={<Camera size={18} />}
              onClick={handleStartSession}
              disabled={!role || !difficulty}
              isLoading={isLoading}
            >
              Start Interview Session
            </Button>
          </div>

          {error ? <div className={styles.errorBanner}>{error}</div> : null}
        </section>
      ) : (
        <div className={styles.aiResultGrid}>
          <section className={styles.resultCard}>
            <h4>{session?.role || role}</h4>
            <p>{session?.overview}</p>
            <div className={styles.scorePill}>
              <span>
                {session?.difficulty || difficulty} · Question {questionIndex + 1} of {questions.length}
              </span>
            </div>

            {currentQuestion ? (
              <div className={styles.bulletList}>
                <div className={styles.bulletItem}>
                  <strong>Question</strong>
                  <p>{currentQuestion.question}</p>
                </div>
                <div className={styles.bulletItem}>
                  <strong>Suggested Answer</strong>
                  <p>{currentQuestion.answer}</p>
                </div>
                <div className={styles.bulletItem}>
                  <strong>Coaching Tip</strong>
                  <p>{currentQuestion.tip}</p>
                </div>
              </div>
            ) : null}

            <div className={styles.heroActions}>
              <Button
                variant="outline"
                onClick={() => setQuestionIndex((current) => Math.max(0, current - 1))}
                disabled={questionIndex === 0}
              >
                Previous
              </Button>
              <Button
                onClick={() => setQuestionIndex((current) => Math.min(questions.length - 1, current + 1))}
                disabled={questionIndex === questions.length - 1}
              >
                Next Question
              </Button>
            </div>
          </section>

          <section className={styles.resultCard}>
            <h4>Session Guide</h4>
            <div className={styles.bulletList}>
              {questions.map((question, index) => (
                <div
                  key={`${index}-${question.question}`}
                  className={styles.bulletItem}
                  style={index === questionIndex ? { borderColor: '#3b82f6', background: 'rgba(59, 130, 246, 0.08)' } : undefined}
                >
                  {index + 1}. {question.question}
                </div>
              ))}
            </div>

            <h4 style={{ marginTop: '1rem' }}>General Tips</h4>
            <div className={styles.bulletList}>
              {session?.tips.map((tip) => (
                <div key={tip} className={styles.bulletItem}>
                  {tip}
                </div>
              ))}
            </div>

            <div className={styles.heroActions}>
              <Button
                variant="outline"
                onClick={() => {
                  setSessionStarted(false);
                  setQuestionIndex(0);
                  setSession(null);
                }}
              >
                Reconfigure
              </Button>
            </div>
          </section>
        </div>
      )}
    </AdminShell>
  );
}
