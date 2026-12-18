'use client';

import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { AdminShell } from '@/components/layout/AdminShell';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { useRealtimeCollection } from '@/hooks/useRealtimeCollection';
import { createDemo, generateId, subscribeCounselors, subscribeDemos, subscribeEnquiries, updateEnquiry } from '@/lib/data-service';
import type { DemoSchedule } from '@/types';
import styles from '@/styles/panel.module.scss';

export default function AdminDemosPage() {
  const { items: demos } = useRealtimeCollection(subscribeDemos);
  const { items: enquiries } = useRealtimeCollection(subscribeEnquiries);
  const { items: counselors } = useRealtimeCollection(subscribeCounselors);

  const [selectedEnquiryId, setSelectedEnquiryId] = useState('');
  const [date, setDate] = useState('2026-03-26');
  const [time, setTime] = useState('04:30 PM');
  const [counselorId, setCounselorId] = useState('');
  const [mode, setMode] = useState<'Online' | 'Offline'>('Online');

  const selectedEnquiry = useMemo(() => enquiries.find((item) => item.id === selectedEnquiryId), [enquiries, selectedEnquiryId]);

  const handleSchedule = async () => {
    if (!selectedEnquiry || !counselorId) {
      return;
    }

    const counselor = counselors.find((item) => item.id === counselorId);
    if (!counselor) {
      return;
    }

    const demo: DemoSchedule = {
      id: generateId('demo'),
      enquiryId: selectedEnquiry.id,
      studentName: selectedEnquiry.name,
      contact: selectedEnquiry.contact,
      courseInterest: selectedEnquiry.courseInterest ?? selectedEnquiry.stream,
      date,
      time,
      counselorId,
      counselorName: counselor.name,
      status: 'Scheduled',
      mode,
      meetingLink: mode === 'Online' ? `https://meet.google.com/${Math.random().toString(36).slice(2, 10)}` : undefined,
      createdAt: new Date().toISOString(),
    };

    await createDemo(demo);
    await updateEnquiry(selectedEnquiry.id, {
      status: 'Interested',
      counselorId,
      counselorName: counselor.name,
      lastUpdated: new Date().toISOString(),
    });
    setSelectedEnquiryId('');
  };

  return (
    <AdminShell
      title="Demos"
      description="Schedule live demo sessions, assign counselors, and keep every booked walkthrough visible for the team."
    >
      <div className={styles.stack}>
        <section className={styles.grid2}>
          <div className={styles.formCard}>
            <div className={styles.sectionTitle}>
              <div>
                <h3>Schedule demo</h3>
                <p>Assign date, time, and counselor for any active enquiry.</p>
              </div>
            </div>
            <div className={styles.formGrid}>
              <Select label="Enquiry" value={selectedEnquiryId} onChange={(e) => setSelectedEnquiryId(e.target.value)}>
                <option value="">Select enquiry</option>
                {enquiries.map((enquiry) => (
                  <option key={enquiry.id} value={enquiry.id}>
                    {enquiry.name} • {enquiry.courseInterest ?? enquiry.stream}
                  </option>
                ))}
              </Select>
              <Select label="Counselor" value={counselorId} onChange={(e) => setCounselorId(e.target.value)}>
                <option value="">Select counselor</option>
                {counselors.map((counselor) => (
                  <option key={counselor.id} value={counselor.id}>
                    {counselor.name}
                  </option>
                ))}
              </Select>
              <Input label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              <Input label="Time" value={time} onChange={(e) => setTime(e.target.value)} />
              <Select label="Mode" value={mode} onChange={(e) => setMode(e.target.value as 'Online' | 'Offline')}>
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
              </Select>
            </div>
            <div className={styles.heroActions}>
              <Button leftIcon={<Plus size={16} />} onClick={handleSchedule}>
                Schedule Demo
              </Button>
            </div>
          </div>

          <div className={styles.panelCard}>
            <div className={styles.sectionTitle}>
              <div>
                <h3>Upcoming demos</h3>
                <p>Students already booked or awaiting the next walkthrough.</p>
              </div>
            </div>
            <div className={styles.list}>
              {demos.length === 0 ? (
                <div className={styles.empty}>No demos scheduled yet.</div>
              ) : (
                demos.map((demo) => (
                  <div key={demo.id} className={styles.listItem}>
                    <div>
                      <strong>{demo.studentName}</strong>
                      <p>
                        {demo.courseInterest} • {demo.date} at {demo.time} • {demo.counselorName}
                      </p>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.35rem' }}>
                      <Badge variant={demo.status === 'Completed' ? 'success' : demo.status === 'Cancelled' ? 'danger' : 'info'}>
                        {demo.status}
                      </Badge>
                      <span>{demo.mode}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
