import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Enquiry, FollowUp } from '@/types';
import { format } from 'date-fns';
import { Calendar, Clock, FileText, User } from 'lucide-react';
import styles from './EnquiryDetailsModal.module.scss';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  enquiry: Enquiry | null;
  onSchedule?: () => void;
}

export function EnquiryDetailsModal({ isOpen, onClose, enquiry, onSchedule }: Props) {
  const [activeTab, setActiveTab] = useState<'details' | 'followup' | 'demo'>('details');
  const [demoDate, setDemoDate] = useState('');
  const [demoTime, setDemoTime] = useState('');
  
  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSchedule) onSchedule();
  };

  if (!enquiry) return null;

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title="Enquiry Details" 
      size="lg" 
      slideOver={true}
    >
      <div className={styles.container}>
        {/* Header Profile Info */}
        <div className={styles.profileSection}>
          <div className={styles.avatar}>{enquiry.name.charAt(0)}</div>
          <div className={styles.info}>
            <h3 className={styles.name}>{enquiry.name}</h3>
            <div className={styles.meta}>
              <span>{enquiry.email}</span>
              <span>•</span>
              <span>{enquiry.contact}</span>
            </div>
            <div className={styles.tags}>
              <Badge status={enquiry.status} />
              <Badge variant="neutral">{enquiry.stream}</Badge>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className={styles.tabs}>
          <button 
            className={`${styles.tab} ${activeTab === 'details' ? styles.active : ''}`}
            onClick={() => setActiveTab('details')}
          >
            Details
          </button>
          <button 
            className={`${styles.tab} ${activeTab === 'followup' ? styles.active : ''}`}
            onClick={() => setActiveTab('followup')}
          >
            Follow-ups
          </button>
          <button 
            className={`${styles.tab} ${activeTab === 'demo' ? styles.active : ''}`}
            onClick={() => setActiveTab('demo')}
          >
            Schedule Demo
          </button>
        </div>

        {/* Tab Content */}
        <div className={styles.tabContent}>
          {activeTab === 'details' && (
            <div className={styles.detailsTab}>
              <div className={styles.grid}>
                <div className={styles.dataGroup}>
                  <label>Source</label>
                  <p>{enquiry.source}</p>
                </div>
                <div className={styles.dataGroup}>
                  <label>Created On</label>
                  <p>{format(new Date(enquiry.createdAt), 'MMM dd, yyyy HH:mm')}</p>
                </div>
                <div className={styles.dataGroup}>
                  <label>Last Updated</label>
                  <p>{format(new Date(enquiry.lastUpdated), 'MMM dd, yyyy HH:mm')}</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'followup' && (
            <div className={styles.followupTab}>
              <div className={styles.addNoteForm}>
                <Input 
                  placeholder="Add a new follow-up note..." 
                  leftIcon={<FileText size={16} />}
                />
                <Button className={styles.addBtn}>Add Note</Button>
              </div>
              
              <div className={styles.timeline}>
                {/* Mock timeline items */}
                <div className={styles.timelineItem}>
                  <div className={styles.timelineIcon}><User size={14} /></div>
                  <div className={styles.timelineContent}>
                    <p className={styles.note}>Called the student, they are interested in weekend batches.</p>
                    <span className={styles.timestamp}>Today at 10:30 AM by Admin</span>
                  </div>
                </div>
                <div className={styles.timelineItem}>
                  <div className={styles.timelineIcon}><User size={14} /></div>
                  <div className={styles.timelineContent}>
                    <p className={styles.note}>Enquiry created via Website Form.</p>
                    <span className={styles.timestamp}>Mar 21, 2026 at 10:00 AM</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'demo' && (
            <div className={styles.demoTab}>
              <form className={styles.demoForm} onSubmit={handleScheduleSubmit}>
                <div className={styles.formRow}>
                  <Input 
                    type="date" 
                    label="Date" 
                    leftIcon={<Calendar size={16} />} 
                    value={demoDate}
                    onChange={(e) => setDemoDate(e.target.value)}
                    required
                  />
                  <Input 
                    type="time" 
                    label="Time" 
                    leftIcon={<Clock size={16} />} 
                    value={demoTime}
                    onChange={(e) => setDemoTime(e.target.value)}
                    required
                  />
                </div>
                <Select label="Assign Counselor">
                  <option value="">Select a counselor...</option>
                  <option value="c1">Sarah Jenkins</option>
                  <option value="c2">Michael Chen</option>
                </Select>
                <div className={styles.formActions}>
                  <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
                  <Button type="submit">Schedule Demo</Button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
