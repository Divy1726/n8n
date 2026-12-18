'use client';

import { useState } from 'react';
import { Compass, Sparkles } from 'lucide-react';
import { AdminShell } from '@/components/layout/AdminShell';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { aiSkillOptions, experienceLevelOptions } from '@/lib/ai';
import { createCareerMap } from '@/lib/ai-api';
import type { CareerMapperResult } from '@/types';
import styles from '@/styles/panel.module.scss';

export default function AdminCareerMapperPage() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['JavaScript', 'React']);
  const [experience, setExperience] = useState('');
  const [result, setResult] = useState<CareerMapperResult | null>(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((current) =>
      current.includes(skill) ? current.filter((item) => item !== skill) : [...current, skill]
    );
  };

  const handleGenerate = async () => {
    if (!selectedSkills.length || !experience) {
      setError('Select at least one skill and an experience level before generating the career map.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await createCareerMap({
        skills: selectedSkills,
        level: experience,
      });

      setResult(response);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to generate career mapping right now.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AdminShell
      title="Career Mapper (AI)"
      description="Map student skills and experience into a sample career path."
    >
      <div className={styles.aiWorkspace}>
        <section className={styles.aiPanel}>
          <div className={styles.aiHeader}>
            <div className={styles.aiIcon}>
              <Compass size={28} />
            </div>
            <div>
              <h3>AI Career Path Generator</h3>
              <p>Map out optimized career trajectories based on your current background.</p>
            </div>
          </div>

          <label className={styles.fieldLabel}>Select Your Skills (Multiple Choice)</label>
          <div className={styles.choiceGrid}>
            {aiSkillOptions.map((skill) => (
              <button
                key={skill}
                type="button"
                className={`${styles.choiceChip} ${selectedSkills.includes(skill) ? styles.choiceChipActive : ''}`}
                onClick={() => toggleSkill(skill)}
              >
                {skill}
              </button>
            ))}
          </div>

          <div className={styles.aiControls}>
            <Select label="Experience Level" value={experience} onChange={(e) => setExperience(e.target.value)}>
              <option value="">Choose level...</option>
              {experienceLevelOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </Select>

            <div className={styles.helperNote}>
              Local demo with sample results. No live AI calls.
            </div>

            <Button
              className={styles.fullButton}
              leftIcon={<Sparkles size={18} />}
              onClick={handleGenerate}
              isLoading={isLoading}
            >
              Create Career Mapper
            </Button>
          </div>

          {error ? <div className={styles.errorBanner}>{error}</div> : null}
        </section>

        {result ? (
          <section className={styles.aiResultGrid}>
            <article className={styles.resultCard}>
              <h4>{result.title}</h4>
              <p>{result.summary}</p>
              <div className={styles.scorePill}>
                <span>{result.confidence}% Match</span>
              </div>

              <div className={styles.bulletList}>
                {result.roadmap.map((step) => (
                  <div key={step} className={styles.bulletItem}>
                    {step}
                  </div>
                ))}
              </div>
            </article>

            <article className={styles.resultCard}>
              <h4>Recommended Roles</h4>
              <div className={styles.pillRow}>
                {result.roles.map((role) => (
                  <span key={role} className={styles.pill}>
                    {role}
                  </span>
                ))}
              </div>

              <h4 style={{ marginTop: '1rem' }}>Required Skills</h4>
              <div className={styles.bulletList}>
                {result.requiredSkills.map((skill) => (
                  <div key={skill} className={styles.bulletItem}>
                    {skill}
                  </div>
                ))}
              </div>

              <h4 style={{ marginTop: '1rem' }}>Strength Signals</h4>
              <div className={styles.bulletList}>
                {result.strengths.length ? (
                  result.strengths.map((skill) => (
                    <div key={skill} className={styles.bulletItem}>
                      Strong alignment with {skill}
                    </div>
                  ))
                ) : (
                  <div className={styles.bulletItem}>Start with core foundational skills to increase career clarity.</div>
                )}
              </div>

              <h4 style={{ marginTop: '1rem' }}>Suggested Certifications</h4>
              <div className={styles.bulletList}>
                {result.certifications.map((item) => (
                  <div key={item} className={styles.bulletItem}>
                    {item}
                  </div>
                ))}
              </div>

              <h4 style={{ marginTop: '1rem' }}>Timeline</h4>
              <div className={styles.bulletList}>
                <div className={styles.bulletItem}>{result.timeline}</div>
              </div>
            </article>
          </section>
        ) : null}
      </div>
    </AdminShell>
  );
}
