import { ReactNode } from 'react';
import styles from './Badge.module.scss';
import { EnquiryStatus } from '@/types';

interface BadgeProps {
  children?: ReactNode;
  status?: EnquiryStatus;
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  className?: string;
}

export function Badge({ children, status, variant, className = '' }: BadgeProps) {
  let finalVariant = variant || 'neutral';
  
  // Auto-resolve variant by status if provided
  if (status) {
    switch (status) {
      case 'New':
        finalVariant = 'info';
        break;
      case 'Contacted':
        finalVariant = 'neutral';
        break;
      case 'Interested':
        finalVariant = 'warning';
        break;
      case 'Not Interested':
        finalVariant = 'danger';
        break;
      case 'Converted':
        finalVariant = 'success';
        break;
    }
  }

  return (
    <span className={`${styles.badge} ${styles[finalVariant]} ${className}`}>
      {status || children}
    </span>
  );
}
