'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useSyncExternalStore, type ReactNode } from 'react';
import { BotMessageSquare, BriefcaseBusiness, BrainCircuit, CalendarClock, ClipboardList, LogOut, Menu, Sparkles, X } from 'lucide-react';
import { VibeCoderLogo } from '@/components/ui/VibeCoderLogo';
import { LogoMark } from '@/components/ui/LogoMark';
import { useAuth } from '@/context/AuthContext';
import styles from './StudentShell.module.scss';

const navItems = [
  { href: '/student/career-mapper', label: 'Career Mapper (AI)', icon: Sparkles },
  { href: '/student/skill-prediction', label: 'Skill Prediction', icon: BrainCircuit },
  { href: '/student/mentor-booking', label: 'Mentor', icon: BriefcaseBusiness },
  { href: '/student/demo-booking', label: 'Demo Class', icon: CalendarClock },
  { href: '/student/enquiry', label: 'Submit Enquiry', icon: ClipboardList },
  { href: '/student/ai-interview', label: 'AI Interview System', icon: BotMessageSquare },
];

interface StudentShellProps {
  children: ReactNode;
}

export function StudentShell({ children }: StudentShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout, user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const isHydrated = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false
  );

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className={styles.shell}>
      {menuOpen ? <button className={styles.overlay} onClick={() => setMenuOpen(false)} aria-label="Close menu" /> : null}

      <aside className={`${styles.sidebar} ${menuOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.brand}>
          <div>
            <VibeCoderLogo width={190} className={styles.brandLogo} priority />
            <span>Student portal</span>
          </div>
          <button className={styles.closeButton} onClick={() => setMenuOpen(false)} aria-label="Close navigation">
            <X size={18} />
          </button>
        </div>

        <nav className={styles.nav}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navItem} ${pathname === item.href ? styles.active : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className={styles.footer}>
          <div className={styles.userPill}>
            <span className={styles.avatar}>
              <LogoMark className={styles.avatarMark} />
            </span>
            <div>
              <strong>{isHydrated ? user?.name || 'Student' : 'Student'}</strong>
              <span>Signed in</span>
            </div>
          </div>

          <button className={styles.logoutButton} onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className={styles.main}>
        <div className={styles.mobileTopbar}>
          <button className={styles.menuButton} onClick={() => setMenuOpen(true)} aria-label="Open navigation">
            <Menu size={20} />
          </button>
          <VibeCoderLogo width={150} className={styles.mobileLogo} />
        </div>

        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}
