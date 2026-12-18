import { redirect } from 'next/navigation';

export default function LegacyCounselorDashboardPage() {
  redirect('/admin/counselors');
}
