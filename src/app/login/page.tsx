import Link from 'next/link';
import { VibeCoderLogo } from '@/components/ui/VibeCoderLogo';
import styles from './page.module.scss';
export default function LoginPage(){
  return <main className={styles.loginContainer}>
    <section style={{margin:'auto',padding:'2rem',display:'grid',gap:'1rem'}}>
      <VibeCoderLogo width={220} priority />
      <h1>VIBE CODER · Local demo</h1>
      <p>Both views share this browser. Use sample data only.</p>
      <Link href="/student/enquiry">Open student enquiry →</Link>
      <Link href="/admin/dashboard">Open admin dashboard →</Link>
    </section>
  </main>;
}
