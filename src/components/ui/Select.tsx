import { SelectHTMLAttributes, forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './Select.module.scss';

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className = '', label, error, fullWidth = true, children, ...props }, ref) => {
    return (
      <div className={`${styles.wrapper} ${fullWidth ? styles.fullWidth : ''} ${className}`}>
        {label && <label className={styles.label}>{label}</label>}
        
        <div className={styles.selectContainer}>
          <select
            ref={ref}
            className={`${styles.select} ${error ? styles.error : ''}`}
            {...props}
          >
            {children}
          </select>
          <div className={styles.iconContainer}>
            <ChevronDown size={18} />
          </div>
        </div>
        
        {error && <span className={styles.errorMessage}>{error}</span>}
      </div>
    );
  }
);

Select.displayName = 'Select';
