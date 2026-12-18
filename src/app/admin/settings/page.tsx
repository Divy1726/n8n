'use client';
import { AdminShell } from '@/components/layout/AdminShell';
import { Button } from '@/components/ui/Button';
import { retryPending, endpoint } from '@/lib/automation';
import styles from '@/styles/panel.module.scss';
export default function AdminSettingsPage(){
  return <AdminShell title="Local automation" description="This demo has no account security. Use sample data only.">
    <section className={styles.panelCard}>
      <h3>n8n connection</h3>
      <p style={{overflowWrap:'anywhere'}}>{endpoint}</p>
      <p>Student submissions send name, phone, email, course, time and ID to n8n. Retry sends the original submission. Admin entries and edits stay local. Demo bookings send only ID, course and slot.</p>
      <Button onClick={retryPending}>Retry all pending events</Button>
    </section>
  </AdminShell>;
}
