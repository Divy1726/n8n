'use client';

import { useMemo, useState } from 'react';
import { AdminShell } from '@/components/layout/AdminShell';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { useRealtimeCollection } from '@/hooks/useRealtimeCollection';
import { subscribeCounselors, subscribeDemos, subscribeEnquiries, updateEnquiry } from '@/lib/data-service';
import styles from '@/styles/panel.module.scss';

export default function AdminCounselorsPage() {
  const { items: counselors, isLoading: counselorsLoading } = useRealtimeCollection(subscribeCounselors);
  const { items: enquiries, isLoading: enquiriesLoading } = useRealtimeCollection(subscribeEnquiries);
  const { items: demos } = useRealtimeCollection(subscribeDemos);
  const [selectedEnquiryId, setSelectedEnquiryId] = useState('');
  const [selectedCounselorId, setSelectedCounselorId] = useState('');
  const [isAssigning, setIsAssigning] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const selectedEnquiry = useMemo(
    () => enquiries.find((item) => item.id === selectedEnquiryId),
    [enquiries, selectedEnquiryId]
  );

  const enrichedCounselors = useMemo(
    () =>
      counselors.map((counselor) => {
        const assignedEnquiries = enquiries.filter((item) => item.counselorId === counselor.id);
        const handledDemos = demos.filter((item) => item.counselorId === counselor.id);
        const convertedCount = assignedEnquiries.filter((item) => item.status === 'Converted').length;
        const conversionRate = assignedEnquiries.length
          ? Math.round((convertedCount / assignedEnquiries.length) * 100)
          : counselor.conversionRate;

        return {
          ...counselor,
          activeStudents: assignedEnquiries.length,
          demosHandled: handledDemos.length,
          conversionRate,
        };
      }),
    [counselors, demos, enquiries]
  );

  const handleAssign = async () => {
    const counselor = enrichedCounselors.find((item) => item.id === selectedCounselorId);

    if (!selectedEnquiry || !counselor) {
      setError('Select both an enquiry and a counselor before assigning.');
      return;
    }

    setIsAssigning(true);
    setError('');
    setSuccess('');

    try {
      await updateEnquiry(selectedEnquiry.id, {
        counselorId: counselor.id,
        counselorName: counselor.name,
        status: 'Contacted',
        lastUpdated: new Date().toISOString(),
      });

      setSuccess(`${selectedEnquiry.name} is now assigned to ${counselor.name}.`);
      setSelectedEnquiryId('');
      setSelectedCounselorId('');
    } catch {
      setError('Unable to assign the enquiry right now. Please try again.');
    } finally {
      setIsAssigning(false);
    }
  };

  return (
    <AdminShell
      title="Counselors"
      description="View counselor capacity, performance trends, and assign students with one-step ownership updates."
    >
      <div className={styles.stack}>
        <section className={styles.grid2}>
          {enrichedCounselors.map((counselor) => (
            <article key={counselor.id} className={styles.panelCard}>
              <div className={styles.sectionTitle}>
                <div>
                  <h3>{counselor.name}</h3>
                  <p>{counselor.email}</p>
                </div>
              </div>
              <div className={styles.pillRow}>
                {counselor.specialties.map((specialty) => (
                  <span key={specialty} className={styles.pill}>
                    {specialty}
                  </span>
                ))}
              </div>
              <div className={styles.miniStats} style={{ marginTop: '1rem' }}>
                <div className={styles.miniStat}>
                  <strong>{counselor.activeStudents}</strong>
                  <span>Assigned enquiries</span>
                </div>
                <div className={styles.miniStat}>
                  <strong>{counselor.conversionRate}%</strong>
                  <span>Live conversion rate</span>
                </div>
                <div className={styles.miniStat}>
                  <strong>{counselor.demosHandled}</strong>
                  <span>Demos handled</span>
                </div>
              </div>
              <div style={{ marginTop: '1rem' }}>
                <strong>Availability</strong>
                <p>{counselor.availability.join(' | ')}</p>
              </div>
            </article>
          ))}
        </section>

        <section className={styles.formCard}>
          <div className={styles.sectionTitle}>
            <div>
              <h3>Assign students</h3>
              <p>Push an enquiry directly to the right counselor and mark it as contacted.</p>
            </div>
          </div>

          <div className={styles.formGrid}>
            <Select label="Enquiry" value={selectedEnquiryId} onChange={(e) => setSelectedEnquiryId(e.target.value)}>
              <option value="">Select enquiry</option>
              {enquiries.map((enquiry) => (
                <option key={enquiry.id} value={enquiry.id}>
                  {enquiry.name} | {enquiry.courseInterest ?? enquiry.stream} |{' '}
                  {enquiry.counselorName ? `Assigned: ${enquiry.counselorName}` : 'Unassigned'}
                </option>
              ))}
            </Select>

            <Select label="Counselor" value={selectedCounselorId} onChange={(e) => setSelectedCounselorId(e.target.value)}>
              <option value="">Select counselor</option>
              {enrichedCounselors.map((counselor) => (
                <option key={counselor.id} value={counselor.id}>
                  {counselor.name}
                </option>
              ))}
            </Select>
          </div>

          {selectedEnquiry ? (
            <div className={styles.helperNote} style={{ marginTop: '1rem' }}>
              Current enquiry: {selectedEnquiry.name} | {selectedEnquiry.courseInterest ?? selectedEnquiry.stream} |{' '}
              {selectedEnquiry.counselorName || 'No counselor assigned yet'}
            </div>
          ) : null}

          {error ? <div className={styles.errorBanner}>{error}</div> : null}
          {success ? <div className={styles.successBanner}>{success}</div> : null}

          <div className={styles.heroActions}>
            <Button
              onClick={handleAssign}
              isLoading={isAssigning}
              disabled={counselorsLoading || enquiriesLoading || !selectedEnquiryId || !selectedCounselorId}
            >
              Assign Student
            </Button>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
