'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BarChart3,
  ClipboardList,
  LayoutGrid,
  LogOut,
  Menu,
  UserCog,
  X,
} from 'lucide-react';
import { VibeCoderLogo } from '@/components/ui/VibeCoderLogo';
import { useAuth } from '@/context/AuthContext';
import styles from './AdminShell.module.scss';

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { href: '/admin/enquiries', label: 'Enquiries', icon: ClipboardList },
  { href: '/admin/counselors', label: 'Counselors', icon: UserCog },
];

interface AdminShellProps {
  title: string;
  description: string;
  children: ReactNode;
  actions?: ReactNode;
}

export function AdminShell({ title, description, children, actions }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className={styles.shell}>
      {sidebarOpen ? <button className={styles.overlay} onClick={() => setSidebarOpen(false)} aria-label="Close menu" /> : null}

      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.brand}>
          <div>
            <VibeCoderLogo width={190} className={styles.brandLogo} priority />
            <span>Institute admin panel</span>
          </div>
          <button className={styles.closeButton} onClick={() => setSidebarOpen(false)} aria-label="Close navigation">
            <X size={18} />
          </button>
        </div>

        <nav className={styles.nav}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navItem} ${pathname === item.href ? styles.active : ''}`}
              onClick={() => setSidebarOpen(false)}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className={styles.logout}
          onClick={() => {
            setSidebarOpen(false);
            handleLogout();
          }}
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>

      <div className={styles.main}>
        <div className={styles.mobileTopbar}>
          <button className={styles.menuButton} onClick={() => setSidebarOpen(true)} aria-label="Open navigation">
            <Menu size={20} />
          </button>
          <VibeCoderLogo width={150} className={styles.mobileLogo} />
        </div>

        <header className={styles.header}>
          <div>
            <p className={styles.kicker}>Admin Workspace</p>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
          <div className={styles.headerActions}>
            {actions}
            <div className={styles.userPill}>
              <BarChart3 size={16} />
              <span>Realtime control center</span>
            </div>
          </div>
        </header>

        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}
