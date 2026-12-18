import styles from './Skeleton.module.scss';

interface SkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
  circle?: boolean;
}

export function Skeleton({ className = '', width, height, circle = false }: SkeletonProps) {
  const style = {
    width: width || '100%',
    height: height || '1rem',
    borderRadius: circle ? '50%' : undefined,
  };

  return (
    <div 
      className={`${styles.skeleton} ${className}`} 
      style={style}
    />
  );
}

export function SkeletonTable({ rows = 5, cols = 5 }: { rows?: number, cols?: number }) {
  return (
    <div className={styles.skeletonTable}>
      <div className={styles.tableHeader}>
        {Array.from({ length: cols }).map((_, i) => (
          <Skeleton key={`h-${i}`} height="1.5rem" className={styles.tableCell} />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={`r-${rowIndex}`} className={styles.tableRow}>
          {Array.from({ length: cols }).map((_, colIndex) => (
            <Skeleton key={`c-${rowIndex}-${colIndex}`} height="1.25rem" className={styles.tableCell} />
          ))}
        </div>
      ))}
    </div>
  );
}
