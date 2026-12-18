import { useState, useEffect } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Enquiry, Stream, EnquirySource, EnquiryStatus } from '@/types';
import { User, Phone, Mail } from 'lucide-react';
import styles from './AddEnquiryModal.module.scss';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  enquiry: Enquiry | null;
  onEdit: (updatedEnquiry: Enquiry) => void;
}

export function EditEnquiryModal({ isOpen, onClose, enquiry, onEdit }: Props) {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    email: '',
    stream: '' as Stream | '',
    source: 'Organic' as EnquirySource,
    status: 'New' as EnquiryStatus,
  });

  useEffect(() => {
    if (enquiry) {
      setFormData({
        name: enquiry.name,
        contact: enquiry.contact,
        email: enquiry.email,
        stream: enquiry.stream,
        source: enquiry.source,
        status: enquiry.status,
      });
    }
  }, [enquiry]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.contact || !formData.stream || !enquiry) return;

    onEdit({
      ...enquiry,
      name: formData.name,
      contact: formData.contact,
      email: formData.email,
      stream: formData.stream as Stream,
      source: formData.source,
      status: formData.status,
      lastUpdated: new Date().toISOString(),
    });
    
    onClose();
  };

  if (!enquiry) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Enquiry" size="md">
      <form className={styles.formContainer} onSubmit={handleSubmit}>
        <Input 
          label="Student Name" 
          placeholder="e.g. Jane Doe" 
          leftIcon={<User size={16} />} 
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        
        <div className={styles.row}>
          <Input 
            label="Phone Contact" 
            placeholder="+1 ..." 
            leftIcon={<Phone size={16} />} 
            value={formData.contact}
            onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
            required
          />
          <Input 
            label="Email Address" 
            type="email"
            placeholder="jane@example.com" 
            leftIcon={<Mail size={16} />} 
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>

        <div className={styles.row}>
          <Select 
            label="Interested Stream" 
            value={formData.stream}
            onChange={(e) => setFormData({ ...formData, stream: e.target.value as Stream })}
            required
          >
            <option value="">Select Stream...</option>
            <option value="Data Science">Data Science</option>
            <option value="Web Dev">Web Dev</option>
            <option value="UI/UX">UI/UX</option>
            <option value="Cloud Computing">Cloud Computing</option>
            <option value="Cyber Security">Cyber Security</option>
          </Select>
          
          <Select 
            label="Enquiry Source" 
            value={formData.source}
            onChange={(e) => setFormData({ ...formData, source: e.target.value as EnquirySource })}
            required
          >
            <option value="Organic">Organic</option>
            <option value="Social Media">Social Media</option>
            <option value="Referral">Referral</option>
            <option value="Event">Event</option>
            <option value="Other">Other</option>
          </Select>
        </div>

        <div className={styles.row}>
          <Select 
            label="Enquiry Status" 
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value as EnquiryStatus })}
            required
          >
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Interested">Interested</option>
            <option value="Not Interested">Not Interested</option>
            <option value="Converted">Converted</option>
          </Select>
        </div>

        <div className={styles.actions}>
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="primary">Save Changes</Button>
        </div>
      </form>
    </Modal>
  );
}
