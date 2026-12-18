import { Bell, Search, Menu } from 'lucide-react';
import { VibeCoderLogo } from '@/components/ui/VibeCoderLogo';
import styles from './Header.module.scss';

interface HeaderProps {
  title?: string;
  onMenuClick?: () => void;
}

export default function Header({ title = 'Dashboard', onMenuClick }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button className={styles.menuButton} onClick={onMenuClick} aria-label="Open navigation">
          <Menu size={22} />
        </button>
        <div className={styles.logoWrap}>
          <VibeCoderLogo width={150} className={styles.logoImage} />
        </div>
        <div className={styles.titleWrap}>
          <p className={styles.eyebrow}>Control center</p>
          <h2 className={styles.title}>{title}</h2>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.searchBar}>
          <Search size={18} className={styles.searchIcon} />
          <input type="text" placeholder="Search enquiries, counselors, features..." className={styles.searchInput} />
        </div>

        <button className={styles.iconButton} aria-label="Notifications">
          <Bell size={19} />
          <span className={styles.badge}></span>
        </button>
      </div>
    </header>
  );
}
