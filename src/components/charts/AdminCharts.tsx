'use client';

import {
  type ChartOptions,
  ArcElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from 'chart.js';
import { Doughnut, Line } from 'react-chartjs-2';
import styles from './AdminCharts.module.scss';

ChartJS.register(ArcElement, CategoryScale, Filler, Legend, LineElement, LinearScale, PointElement, Tooltip);

interface AdminChartsProps {
  enquiryCounts: number[];
  statusBreakdown: number[];
}

export function AdminCharts({ enquiryCounts, statusBreakdown }: AdminChartsProps) {
  const lineData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Enquiries',
        data: enquiryCounts,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.14)',
        fill: true,
        tension: 0.35,
      },
    ],
  };

  const doughnutData = {
    labels: ['New', 'Contacted', 'Interested', 'Converted', 'Not Interested'],
    datasets: [
      {
        data: statusBreakdown,
        backgroundColor: ['#60a5fa', '#06b6d4', '#f59e0b', '#22c55e', '#ef4444'],
        borderWidth: 0,
      },
    ],
  };

  const lineOptions: ChartOptions<'line'> = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: '#334155',
        },
      },
    },
    scales: {
      x: {
        ticks: { color: '#64748b' },
        grid: { color: 'rgba(148, 163, 184, 0.12)' },
      },
      y: {
        ticks: { color: '#64748b' },
        grid: { color: 'rgba(148, 163, 184, 0.12)' },
      },
    },
  };

  const doughnutOptions: ChartOptions<'doughnut'> = {
    maintainAspectRatio: false,
    responsive: true,
    cutout: '62%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          boxWidth: 12,
          boxHeight: 12,
          color: '#334155',
          padding: 14,
          font: {
            size: 11,
          },
        },
      },
    },
    layout: {
      padding: 8,
    },
  };

  return (
    <div className={styles.chartsGrid}>
      <div className={`${styles.chartPanel} ${styles.linePanel}`}>
        <div className={styles.chartCanvas}>
          <Line data={lineData} options={lineOptions} />
        </div>
      </div>
      <div className={`${styles.chartPanel} ${styles.doughnutPanel}`}>
        <div className={styles.chartCanvas}>
          <Doughnut data={doughnutData} options={doughnutOptions} />
        </div>
      </div>
    </div>
  );
}
