'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { createEnquiry } from '@/lib/data-service';
import { streamOptions, type Enquiry, type Stream } from '@/types';
import styles from '@/styles/panel.module.scss';

const profileKey = 'smart-demo-student-profile';

export default function StudentEnquiryPage() {
  const [form, setForm] = useState({
    name: '',
    contact: '',
    email: '',
    stream: 'Data Science' as Stream,
  });
  const [message, setMessage] = useState('');

  const [busy,setBusy] = useState(false);
  const [consent,setConsent] = useState(false);

  const handleSubmit = async () => {
    if(busy) return;
    const name=form.name.trim(), email=form.email.trim(), contact=form.contact.replace(/[\s()-]/g,'');
    if(!name || /^[=+@-]/.test(name) || /[\x00-\x1f<>]/.test(name) || name.length>100) return setMessage('Enter a valid name.');
    if(!/^\+?\d{7,15}$/.test(contact)) return setMessage('Enter a phone number with 7 to 15 digits.');
    if(email.length>254 || !/^[a-zA-Z0-9][a-zA-Z0-9._%+-]*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) return setMessage('Enter one valid email address.');
    if(!consent) return setMessage('Please review and accept the contact permission.');
    setBusy(true);
    setMessage('Saving your enquiry…');
    try {
    const enquiry: Enquiry = {
      id: 'enquiry-'+crypto.randomUUID(),
      name,
      contact,
      email,
      stream: form.stream,
      courseInterest: form.stream,
      source: 'Website',
      status: 'New',
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
    };

    await createEnquiry(enquiry,true);
    window.localStorage.setItem(profileKey, JSON.stringify(form));
    setMessage('Saved locally. Reference '+enquiry.id+'. See the n8n notice for delivery status.');
    setConsent(false);
    setForm({ name: '', contact: '', email: '', stream: 'Data Science' });
    } catch {
      setMessage('Storage error. Check browser permissions and existing records before submitting again.');
    } finally { setBusy(false); }
  };

  return (
    <div className={styles.stack}>
      <section className={styles.hero}>
        <h2>Submit your enquiry</h2>
        <p>Tell us what you want to learn and our admissions team will route you to the right counselor.</p>
      </section>

      <section className={styles.formCard}>
        <fieldset disabled={busy} style={{border:0,padding:0,minWidth:0}}><div className={styles.formGrid}>
          <Input label="Full name" value={form.name} onChange={(e) => setForm((current) => ({ ...current, name: e.target.value }))} />
          <Input label="Contact number" value={form.contact} onChange={(e) => setForm((current) => ({ ...current, contact: e.target.value }))} />
          <Input label="Email address" value={form.email} onChange={(e) => setForm((current) => ({ ...current, email: e.target.value }))} />
          <Select label="Course interest" value={form.stream} onChange={(e) => setForm((current) => ({ ...current, stream: e.target.value as Stream }))}>
            {streamOptions.map((stream) => (
              <option key={stream} value={stream}>
                {stream}
              </option>
            ))}
          </Select>
        </div>
        <label style={{display:'flex',gap:10,alignItems:'baseline',marginTop:16,fontSize:14}}>
          <input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)} />
          I agree to store my details in this browser and the admissions Google Sheet and receive an enquiry confirmation by email.
        </label></fieldset>
        <div className={styles.heroActions}>
          <Button isLoading={busy} rightIcon={<ArrowRight size={16} />} onClick={handleSubmit}>
            {busy?'Processing…':'Submit Enquiry'}
          </Button>
        </div>
        {message ? <p style={{ marginTop: '1rem', overflowWrap:'anywhere' }}>{message}</p> : null}
      </section>
    </div>
  );
}
