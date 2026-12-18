'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { 
  LayoutGrid, BookUser, UserCog, Cog, LogOut, 
  BrainCircuit, CalendarClock, BotMessageSquare, Sparkles, X,
  ClipboardList
} from 'lucide-react';
import { VibeCoderLogo } from '@/components/ui/VibeCoderLogo';
import styles from './Sidebar.module.scss';

const adminNavItems = [
  {
    group: 'MENU',
    items: [
      { href: '/dashboard/admin', icon: LayoutGrid, label: 'Dashboard' },
      { href: '/enquiries', icon: ClipboardList, label: 'Enquiries' },
      { href: '/counselors', icon: UserCog, label: 'Counselors' },
    ],
  },
  {
    group: 'AI FEATURES',
    items: [
      { href: '/career-mapper', icon: Sparkles, label: 'Career Mapper (AI)' },
      { href: '/skill-prediction', icon: BrainCircuit, label: 'Skill Prediction' },
      { href: '/mentor-booking', icon: CalendarClock, label: 'Mentor Booking' },
      { href: '/ai-interview', icon: BotMessageSquare, label: 'AI Interview System' },
    ],
  },
];

const studentNavItems = [
  {
    group: 'MENU',
    items: [
      { href: '/student/career-mapper', icon: LayoutGrid, label: 'Career Mapper (AI)' },
      { href: '/student/demo-booking', icon: BookUser, label: 'Demo Booking' },
    ],
  },
  {
    group: 'AI FEATURES',
    items: [
      { href: '/student/skill-prediction', icon: BrainCircuit, label: 'Skill Prediction' },
      { href: '/student/mentor-booking', icon: CalendarClock, label: 'Mentor Booking' },
      { href: '/student/ai-interview', icon: BotMessageSquare, label: 'AI Interview System' },
    ],
  },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isOpen = false, onClose }: SidebarProps) {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const navItems = user?.role === 'student' ? studentNavItems : adminNavItems;

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleNavClick = () => {
    // Close sidebar on mobile after clicking a link
    if (onClose) onClose();
  };

  return (
    <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
      <div className={styles.logoContainer}>
        <VibeCoderLogo width={156} className={styles.logoImage} priority />
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close sidebar">
          <X size={20} />
        </button>
      </div>
      
      <nav className={styles.nav}>
        {navItems.map((group) => (
          <div className={styles.navGroup} key={group.group}>
            <p className={styles.navSubtitle}>{group.group}</p>
            {group.items.map((item) => (
              <Link 
                key={item.href} 
                href={item.href} 
                className={`${styles.navItem} ${pathname === item.href ? styles.active : ''}`}
                onClick={handleNavClick}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        ))}
        
        <div className={styles.navGroup}>
          <p className={styles.navSubtitle}>SETTINGS</p>
          {user?.role === 'admin' && (
            <Link 
              href="/settings" 
              className={`${styles.navItem} ${pathname === '/settings' ? styles.active : ''}`}
              onClick={handleNavClick}
            >
              <Cog size={20} />
              <span>Preferences</span>
            </Link>
          )}
          <button className={styles.logoutBtn} onClick={handleLogout}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </nav>
      
      <div className={styles.userInfo}>
        <div className={styles.avatar}>{user?.initials?.[0] || 'U'}</div>
        <div className={styles.userDetails}>
          <p className={styles.userName}>{user?.name || 'User'}</p>
          <p className={styles.userRole}>{user?.role === 'admin' ? 'Administrator' : 'Student'}</p>
        </div>
      </div>
    </aside>
  );
}
