import { CSSProperties, ReactNode } from 'react';
import styles from './Card.module.scss';

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  action?: ReactNode;
  style?: CSSProperties;
}

export function Card({ children, className = '', title, action, style }: CardProps) {
  return (
    <div className={`${styles.card} ${className}`} style={style}>
      {(title || action) && (
        <div className={styles.header}>
          {title && <h3 className={styles.title}>{title}</h3>}
          {action && <div className={styles.action}>{action}</div>}
        </div>
      )}
      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
}

export function CardStat({ title, value, icon, trend, trendUp }: { 
  title: string; 
  value: string | number; 
  icon: ReactNode;
  trend?: string;
  trendUp?: boolean;
}) {
  return (
    <Card className={styles.statCard}>
      <div className={styles.statContent}>
        <div className={styles.statInfo}>
          <p className={styles.statTitle}>{title}</p>
          <h2 className={styles.statValue}>{value}</h2>
          {trend && (
            <p className={`${styles.statTrend} ${trendUp ? styles.trendUp : styles.trendDown}`}>
              {trendUp ? '↑' : '↓'} {trend}
            </p>
          )}
        </div>
        <div className={styles.statIcon}>
          {icon}
        </div>
      </div>
    </Card>
  );
}
