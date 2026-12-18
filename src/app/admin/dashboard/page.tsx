'use client';

import { CalendarClock, TrendingUp, Users } from 'lucide-react';
import { AdminShell } from '@/components/layout/AdminShell';
import { AdminCharts } from '@/components/charts/AdminCharts';
import { useRealtimeCollection } from '@/hooks/useRealtimeCollection';
import { subscribeCounselors, subscribeDemos, subscribeEnquiries } from '@/lib/data-service';
import type { ActivityItem } from '@/types';
import styles from '@/styles/panel.module.scss';

export default function AdminDashboardPage() {
  const { items: enquiries } = useRealtimeCollection(subscribeEnquiries);
  const { items: demos } = useRealtimeCollection(subscribeDemos);
  const { items: counselors } = useRealtimeCollection(subscribeCounselors);

  const totalEnquiries = enquiries.length;
  const conversionRate = totalEnquiries === 0 ? 0 : Math.round((enquiries.filter((item) => item.status === 'Converted').length / totalEnquiries) * 100);
  const demosScheduled = demos.filter((item) => item.status === 'Scheduled').length;
  const pendingFollowUps = enquiries.filter((item) => item.status === 'New' || item.status === 'Contacted').length;

  const statusBreakdown = [
    enquiries.filter((item) => item.status === 'New').length,
    enquiries.filter((item) => item.status === 'Contacted').length,
    enquiries.filter((item) => item.status === 'Interested').length,
    enquiries.filter((item) => item.status === 'Converted').length,
    enquiries.filter((item) => item.status === 'Not Interested').length,
  ];

  const chartSeries = [3, 5, 4, 6, 8, 7, Math.max(2, enquiries.length)];

  const activities: ActivityItem[] = [
    ...enquiries.slice(0, 3).map((enquiry) => ({
      id: enquiry.id,
      type: 'enquiry' as const,
      title: `${enquiry.name} entered the pipeline`,
      description: `${enquiry.courseInterest ?? enquiry.stream} enquiry from ${enquiry.source} is now ${enquiry.status}.`,
      timestamp: enquiry.lastUpdated,
      tone: (enquiry.status === 'Converted' ? 'success' : enquiry.status === 'Interested' ? 'warning' : 'info') as
        | 'success'
        | 'warning'
        | 'info',
    })),
    ...demos.slice(0, 2).map((demo) => ({
      id: demo.id,
      type: 'demo' as const,
      title: `Demo ${demo.status.toLowerCase()} with ${demo.studentName}`,
      description: `${demo.counselorName} is handling the ${demo.courseInterest} walkthrough.`,
      timestamp: demo.createdAt,
      tone: (demo.status === 'Completed' ? 'success' : 'primary') as 'success' | 'primary',
    })),
  ].sort((a, b) => b.timestamp.localeCompare(a.timestamp));

  return (
    <AdminShell
      title="Main Dashboard"
      description="Track enquiry health, conversion movement, counselor load, and demo performance from one command center."
    >
      <div className={styles.stack}>
        <section className={styles.grid4}>
          <article className={styles.statCard}>
            <span className={styles.statLabel}>Total Enquiries</span>
            <strong className={styles.statValue}>{totalEnquiries}</strong>
            <span className={styles.statMeta}>Live pipeline captured across all sources</span>
          </article>
          <article className={styles.statCard}>
            <span className={styles.statLabel}>Conversion Rate</span>
            <strong className={styles.statValue}>{conversionRate}%</strong>
            <span className={styles.statMeta}>Students already moved to paid or confirmed conversion</span>
          </article>
          <article className={styles.statCard}>
            <span className={styles.statLabel}>Demos Scheduled</span>
            <strong className={styles.statValue}>{demosScheduled}</strong>
            <span className={styles.statMeta}>Upcoming demos that require counselor readiness</span>
          </article>
          <article className={styles.statCard}>
            <span className={styles.statLabel}>Pending Follow-ups</span>
            <strong className={styles.statValue}>{pendingFollowUps}</strong>
            <span className={styles.statMeta}>Fresh or contacted leads that still need next action</span>
          </article>
        </section>

        <section className={styles.grid2}>
          <div className={styles.panelCard}>
            <div className={styles.sectionTitle}>
              <div>
                <h3>Enquiry velocity</h3>
                <p>Daily movement across the last 7 days.</p>
              </div>
            </div>
            <div className={styles.chartWrap}>
              <AdminCharts enquiryCounts={chartSeries} statusBreakdown={statusBreakdown} />
            </div>
          </div>

          <div className={styles.panelCard}>
            <div className={styles.sectionTitle}>
              <div>
                <h3>Recent activity timeline</h3>
                <p>Live operational highlights from enquiries and demos.</p>
              </div>
            </div>
            <div className={styles.timeline}>
              {activities.map((activity) => (
                <div key={activity.id} className={styles.timelineItem}>
                  <div style={{ display: 'flex', gap: '0.85rem' }}>
                    <span
                      className={
                        activity.tone === 'success'
                          ? styles.toneSuccess
                          : activity.tone === 'warning'
                            ? styles.toneWarning
                            : activity.tone === 'info'
                              ? styles.toneInfo
                              : styles.tonePrimary
                      }
                    />
                    <div>
                      <strong>{activity.title}</strong>
                      <p>{activity.description}</p>
                    </div>
                  </div>
                  <span>{new Date(activity.timestamp).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.grid3}>
          <article className={styles.panelCard}>
            <div className={styles.sectionTitle}>
              <div>
                <h4>Counselor coverage</h4>
                <p>Balance student load before the next demo block.</p>
              </div>
            </div>
            <div className={styles.list}>
              {counselors.map((counselor) => (
                <div key={counselor.id} className={styles.listItem}>
                  <div>
                    <strong>{counselor.name}</strong>
                    <p>{counselor.specialties.join(' • ')}</p>
                  </div>
                  <span>{counselor.activeStudents} active students</span>
                </div>
              ))}
            </div>
          </article>

          <article className={styles.panelCard}>
            <div className={styles.sectionTitle}>
              <div>
                <h4>Quick insights</h4>
                <p>Fast readouts for the team’s current operating state.</p>
              </div>
            </div>
            <div className={styles.miniStats}>
              <div className={styles.miniStat}>
                <strong>{enquiries.filter((item) => item.source === 'Website').length}</strong>
                <span>Website leads</span>
              </div>
              <div className={styles.miniStat}>
                <strong>{demos.filter((item) => item.mode === 'Online').length}</strong>
                <span>Online demos</span>
              </div>
              <div className={styles.miniStat}>
                <strong>{counselors.length}</strong>
                <span>Counselors active</span>
              </div>
            </div>
          </article>

          <article className={styles.panelCard}>
            <div className={styles.sectionTitle}>
              <div>
                <h4>Recommended actions</h4>
                <p>What the admin team should do next.</p>
              </div>
            </div>
            <div className={styles.list}>
              <div className={styles.listItem}>
                <div>
                  <strong>Prioritize new enquiries</strong>
                  <p>Route fresh leads to counselors within the next 2 hours.</p>
                </div>
                <Users size={18} />
              </div>
              <div className={styles.listItem}>
                <div>
                  <strong>Prepare demo reminders</strong>
                  <p>Send briefing links to students with scheduled sessions tomorrow.</p>
                </div>
                <CalendarClock size={18} />
              </div>
              <div className={styles.listItem}>
                <div>
                  <strong>Scale winning counselors</strong>
                  <p>Redistribute leads toward high-conversion team members.</p>
                </div>
                <TrendingUp size={18} />
              </div>
            </div>
          </article>
        </section>
      </div>
    </AdminShell>
  );
}
