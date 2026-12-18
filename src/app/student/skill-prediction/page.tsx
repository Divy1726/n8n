'use client';

import { useState } from 'react';
import { GaugeCircle, Radar } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { aiSkillOptions, targetCareerPathOptions } from '@/lib/ai';
import { createSkillPrediction } from '@/lib/ai-api';
import type { SkillPredictionResult } from '@/types';
import styles from '@/styles/panel.module.scss';

export default function StudentSkillPredictionPage() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['JavaScript', 'React']);
  const [targetPath, setTargetPath] = useState('');
  const [prediction, setPrediction] = useState<SkillPredictionResult | null>(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((current) =>
      current.includes(skill) ? current.filter((item) => item !== skill) : [...current, skill]
    );
  };

  const handlePredict = async () => {
    if (!selectedSkills.length || !targetPath) {
      setError('Select your current skills and target career path before requesting the prediction.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await createSkillPrediction({
        skills: selectedSkills,
        target: targetPath,
      });

      setPrediction(response);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to generate skill prediction right now.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.aiWorkspace}>
      <section className={styles.aiPanel}>
        <div className={styles.aiHeader}>
          <div className={styles.aiIcon}>
            <GaugeCircle size={28} />
          </div>
          <div>
            <h3>AI Skill Forecaster</h3>
            <p>Check your skill gaps, growth path, and what to learn next.</p>
          </div>
        </div>

        <label className={styles.fieldLabel}>Current Skills</label>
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
          <Select label="Target Career Path" value={targetPath} onChange={(e) => setTargetPath(e.target.value)}>
            <option value="">Select a path...</option>
            {targetCareerPathOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>

          <div className={styles.helperNote}>Local demo with sample results. No live AI calls.</div>

          <Button className={styles.fullButton} leftIcon={<Radar size={18} />} onClick={handlePredict} isLoading={isLoading}>
            Predict Demand
          </Button>
        </div>

        {error ? <div className={styles.errorBanner}>{error}</div> : null}
      </section>

      {prediction ? (
        <section className={styles.aiResultGrid}>
          <article className={styles.resultCard}>
            <h4>{prediction.path}</h4>
            <p>{prediction.summary}</p>
            <div className={styles.scorePill}>
              <span>{prediction.marketDemand} Demand</span>
            </div>

            <div className={styles.metricStack}>
              <div>
                <strong>Demand Score</strong>
                <div className={styles.metricBar}>
                  <div className={styles.metricFill} style={{ width: `${prediction.demandScore}%` }} />
                </div>
              </div>
              <div>
                <strong>Readiness Score</strong>
                <div className={styles.metricBar}>
                  <div className={styles.metricFill} style={{ width: `${prediction.readiness}%` }} />
                </div>
              </div>
            </div>

            <div className={styles.bulletList}>
              <div className={styles.bulletItem}>{prediction.learningTimeline}</div>
              {prediction.industryTrends.map((item) => (
                <div key={item} className={styles.bulletItem}>
                  {item}
                </div>
              ))}
            </div>
          </article>

          <article className={styles.resultCard}>
            <h4>Suggested Roles</h4>
            <div className={styles.pillRow}>
              {prediction.recommendedRoles.map((role) => (
                <span key={role} className={styles.pill}>
                  {role}
                </span>
              ))}
            </div>

            <h4 style={{ marginTop: '1rem' }}>Missing Skills</h4>
            <div className={styles.bulletList}>
              {prediction.missingSkills.length ? (
                prediction.missingSkills.map((skill) => (
                  <div key={skill} className={styles.bulletItem}>
                    Add {skill} to improve readiness for {prediction.path}
                  </div>
                ))
              ) : (
                <div className={styles.bulletItem}>Your current stack already aligns well with this target path.</div>
              )}
            </div>
          </article>
        </section>
      ) : null}
    </div>
  );
}
