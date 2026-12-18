'use client';

import { AdminShell } from '@/components/layout/AdminShell';
import { useRealtimeCollection } from '@/hooks/useRealtimeCollection';
import { subscribeMentors } from '@/lib/data-service';
import styles from '@/styles/panel.module.scss';

export default function AdminMentorBookingPage() {
  const { items: mentors } = useRealtimeCollection(subscribeMentors);

  return (
    <AdminShell
      title="Mentor Booking"
      description="Review mentor inventory and featured availability so students can be routed into expert sessions faster."
    >
      <div className={styles.grid2}>
        {mentors.map((mentor) => (
          <article key={mentor.id} className={styles.panelCard}>
            <div className={styles.sectionTitle}>
              <div>
                <h3>{mentor.name}</h3>
                <p>{mentor.title}</p>
              </div>
            </div>
            <div className={styles.pillRow}>
              {mentor.expertise.map((item) => (
                <span key={item} className={styles.pill}>
                  {item}
                </span>
              ))}
            </div>
            <div style={{ marginTop: '1rem' }}>
              <strong>Availability</strong>
              <p>{mentor.availability.join(' • ')}</p>
            </div>
            <div style={{ marginTop: '0.75rem' }}>
              <strong>Session plan</strong>
              <p>{mentor.sessionPrice}</p>
            </div>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}
