'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { availableStudentSlots } from '@/lib/seed-data';
import { createDemo, generateId } from '@/lib/data-service';
import { streamOptions, type DemoSchedule, type Stream } from '@/types';
import styles from '@/styles/panel.module.scss';

const profileKey = 'smart-demo-student-profile';

export default function StudentDemoBookingPage() {
  const [form, setForm] = useState({
    name: '',
    contact: '',
    stream: 'Data Science' as Stream,
    slotKey: '',
  });
  const [message, setMessage] = useState('');

  const filteredSlots = availableStudentSlots.filter((slot) => slot.stream === form.stream);

  const handleBooking = async () => {
    if (!form.name.trim() || !form.contact.trim() || !form.slotKey) { setMessage('Please complete all fields.'); return; }
    const slot = filteredSlots.find((item) => `${item.date}-${item.time}-${item.counselorId}` === form.slotKey);
    if (!slot) {
      return;
    }

    const demo: DemoSchedule = {
      id: generateId('demo'),
      studentName: form.name,
      contact: form.contact,
      courseInterest: form.stream,
      date: slot.date,
      time: slot.time,
      counselorId: slot.counselorId,
      counselorName: slot.counselorName,
      status: 'Scheduled',
      mode: 'Online',
      meetingLink: `https://meet.google.com/${Math.random().toString(36).slice(2, 10)}`,
      createdAt: new Date().toISOString(),
    };

    await createDemo(demo);
    window.localStorage.setItem(profileKey, JSON.stringify({ name: form.name, contact: form.contact, stream: form.stream }));
    setMessage('Demo saved in this browser. This is a practice booking.');
  };

  return (
    <div className={styles.stack}>
      <section className={styles.hero}>
        <h2>Book your demo</h2>
        <p>Select a stream and reserve one of the currently available counselor slots.</p>
      </section>

      <section className={styles.formCard}>
        <div className={styles.formGrid}>
          <Input label="Full name" value={form.name} onChange={(e) => setForm((current) => ({ ...current, name: e.target.value }))} />
          <Input label="Contact number" value={form.contact} onChange={(e) => setForm((current) => ({ ...current, contact: e.target.value }))} />
          <Select label="Course interest" value={form.stream} onChange={(e) => setForm((current) => ({ ...current, stream: e.target.value as Stream, slotKey: '' }))}>
            {streamOptions.map((stream) => (
              <option key={stream} value={stream}>
                {stream}
              </option>
            ))}
          </Select>
          <Select label="Available slot" value={form.slotKey} onChange={(e) => setForm((current) => ({ ...current, slotKey: e.target.value }))}>
            <option value="">Choose a slot</option>
            {filteredSlots.map((slot) => (
              <option key={`${slot.date}-${slot.time}-${slot.counselorId}`} value={`${slot.date}-${slot.time}-${slot.counselorId}`}>
                {slot.date} • {slot.time} • {slot.counselorName}
              </option>
            ))}
          </Select>
        </div>
        <div className={styles.heroActions}>
          <Button onClick={handleBooking}>Book Demo</Button>
        </div>
        {message ? <p style={{ marginTop: '1rem', color: '#166534' }}>{message}</p> : null}
      </section>
    </div>
  );
}
