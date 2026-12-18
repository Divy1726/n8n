'use client';

import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { useRealtimeCollection } from '@/hooks/useRealtimeCollection';
import { subscribeDemos, subscribeEnquiries } from '@/lib/data-service';
import styles from '@/styles/panel.module.scss';

const profileKey = 'smart-demo-student-profile';

export default function StudentDashboardPage() {
  const { items: enquiries } = useRealtimeCollection(subscribeEnquiries);
  const { items: demos } = useRealtimeCollection(subscribeDemos);
  const [contact, setContact] = useState('');
  const [submittedContact, setSubmittedContact] = useState('');

  useEffect(() => {
    const saved = window.localStorage.getItem(profileKey);
    if (!saved) {
      return;
    }

    try {
      const parsed = JSON.parse(saved) as { contact?: string };
      if (parsed.contact) {
        setContact(parsed.contact);
        setSubmittedContact(parsed.contact);
      }
    } catch {}
  }, []);

  const studentEnquiries = useMemo(
    () => enquiries.filter((item) => item.contact === submittedContact).sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [enquiries, submittedContact]
  );
  const studentDemos = useMemo(
    () => demos.filter((item) => item.contact === submittedContact).sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [demos, submittedContact]
  );

  return (
    <div className={styles.stack}>
      <section className={styles.hero}>
        <h2>Student dashboard</h2>
        <p>Track your enquiry progress and upcoming demo schedule by searching with the same contact number you used when applying.</p>
      </section>

      <section className={styles.formCard}>
        <div className={styles.toolbar}>
          <Input value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Enter your contact number" fullWidth={false} />
          <Button onClick={() => setSubmittedContact(contact)}>Check Status</Button>
        </div>
      </section>

      <section className={styles.grid2}>
        <div className={styles.panelCard}>
          <div className={styles.sectionTitle}>
            <div>
              <h3>Enquiry status</h3>
              <p>Your most recent admissions conversations.</p>
            </div>
          </div>
          <div className={styles.list}>
            {studentEnquiries.length === 0 ? (
              <div className={styles.empty}>No enquiries found for this contact yet.</div>
            ) : (
              studentEnquiries.map((enquiry) => (
                <div key={enquiry.id} className={styles.listItem}>
                  <div>
                    <strong>{enquiry.courseInterest ?? enquiry.stream}</strong>
                    <p>{enquiry.counselorName ? `Counselor: ${enquiry.counselorName}` : 'Waiting for counselor assignment'}</p>
                  </div>
                  <Badge status={enquiry.status} />
                </div>
              ))
            )}
          </div>
        </div>

        <div className={styles.panelCard}>
          <div className={styles.sectionTitle}>
            <div>
              <h3>Demo schedule</h3>
              <p>Confirmed sessions and current meeting status.</p>
            </div>
          </div>
          <div className={styles.list}>
            {studentDemos.length === 0 ? (
              <div className={styles.empty}>No demo bookings found yet.</div>
            ) : (
              studentDemos.map((demo) => (
                <div key={demo.id} className={styles.listItem}>
                  <div>
                    <strong>
                      {demo.date} at {demo.time}
                    </strong>
                    <p>
                      {demo.courseInterest} • {demo.counselorName} • {demo.mode}
                    </p>
                  </div>
                  <Badge variant={demo.status === 'Completed' ? 'success' : 'info'}>{demo.status}</Badge>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
