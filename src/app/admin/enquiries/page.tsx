'use client';

import { useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { AdminShell } from '@/components/layout/AdminShell';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Table } from '@/components/ui/Table';
import { useRealtimeCollection } from '@/hooks/useRealtimeCollection';
import { createEnquiry, deleteEnquiry, generateId, subscribeCounselors, subscribeEnquiries, updateEnquiry } from '@/lib/data-service';
import { enquirySourceOptions, enquiryStatusOptions, streamOptions, type Enquiry, type EnquirySource, type EnquiryStatus, type Stream } from '@/types';
import styles from '@/styles/panel.module.scss';

const emptyForm = {
  name: '',
  contact: '',
  email: '',
  stream: 'Data Science' as Stream,
  source: 'Website' as EnquirySource,
  status: 'New' as EnquiryStatus,
  counselorId: '',
  notes: '',
};

export default function AdminEnquiriesPage() {
  const { items: enquiries } = useRealtimeCollection(subscribeEnquiries);
  const { items: counselors } = useRealtimeCollection(subscribeCounselors);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formState, setFormState] = useState(emptyForm);

  const filteredEnquiries = useMemo(
    () =>
      enquiries.filter((item) => {
        const matchesSearch =
          item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.contact.includes(searchTerm) ||
          item.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter ? item.status === statusFilter : true;
        return matchesSearch && matchesStatus;
      }),
    [enquiries, searchTerm, statusFilter]
  );

  const resetForm = () => {
    setEditingId(null);
    setFormState(emptyForm);
  };

  const handleSubmit = async () => {
    const selectedCounselor = counselors.find((item) => item.id === formState.counselorId);
    const existing = editingId ? enquiries.find((item) => item.id === editingId) : null;
    const payload: Enquiry = {
      id: editingId ?? generateId('enquiry'),
      name: formState.name,
      contact: formState.contact,
      email: formState.email,
      stream: formState.stream,
      courseInterest: formState.stream,
      source: formState.source,
      status: formState.status,
      counselorId: selectedCounselor?.id,
      counselorName: selectedCounselor?.name,
      notes: formState.notes,
      createdAt: existing?.createdAt ?? new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
    };

    if (editingId) {
      await updateEnquiry(editingId, payload);
    } else {
      await createEnquiry(payload);
    }

    resetForm();
  };

  const columns = [
    {
      key: 'name',
      header: 'Name',
      render: (item: Enquiry) => (
        <div>
          <strong>{item.name}</strong>
          <div>{item.email}</div>
        </div>
      ),
    },
    { key: 'contact', header: 'Contact' },
    { key: 'stream', header: 'Stream' },
    { key: 'source', header: 'Source' },
    {
      key: 'status',
      header: 'Status',
      render: (item: Enquiry) => <Badge status={item.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item: Enquiry) => (
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <Button
            variant="ghost"
            size="sm"
            onClick={(event) => {
              event.stopPropagation();
              setEditingId(item.id);
              setFormState({
                name: item.name,
                contact: item.contact,
                email: item.email,
                stream: item.stream,
                source: item.source,
                status: item.status,
                counselorId: item.counselorId ?? '',
                notes: item.notes ?? '',
              });
            }}
          >
            <Pencil size={15} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={async (event) => {
              event.stopPropagation();
              await deleteEnquiry(item.id);
            }}
          >
            <Trash2 size={15} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <AdminShell
      title="Enquiries"
      description="Capture, segment, and manage incoming student demand with search, filters, live updates, and counselor ownership."
    >
      <div className={styles.stack}>
        <section className={styles.grid2}>
          <div className={styles.formCard}>
            <div className={styles.sectionTitle}>
              <div>
                <h3>{editingId ? 'Edit enquiry' : 'Add enquiry'}</h3>
                <p>Use the same form for new leads and quick admin updates.</p>
              </div>
            </div>
            <div className={styles.formGrid}>
              <Input label="Student name" value={formState.name} onChange={(e) => setFormState((current) => ({ ...current, name: e.target.value }))} />
              <Input label="Contact" value={formState.contact} onChange={(e) => setFormState((current) => ({ ...current, contact: e.target.value }))} />
              <Input label="Email" value={formState.email} onChange={(e) => setFormState((current) => ({ ...current, email: e.target.value }))} />
              <Select label="Stream" value={formState.stream} onChange={(e) => setFormState((current) => ({ ...current, stream: e.target.value as Stream }))}>
                {streamOptions.map((stream) => (
                  <option key={stream} value={stream}>
                    {stream}
                  </option>
                ))}
              </Select>
              <Select label="Source" value={formState.source} onChange={(e) => setFormState((current) => ({ ...current, source: e.target.value as EnquirySource }))}>
                {enquirySourceOptions.map((source) => (
                  <option key={source} value={source}>
                    {source}
                  </option>
                ))}
              </Select>
              <Select label="Status" value={formState.status} onChange={(e) => setFormState((current) => ({ ...current, status: e.target.value as EnquiryStatus }))}>
                {enquiryStatusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </Select>
              <Select label="Counselor" value={formState.counselorId} onChange={(e) => setFormState((current) => ({ ...current, counselorId: e.target.value }))}>
                <option value="">Unassigned</option>
                {counselors.map((counselor) => (
                  <option key={counselor.id} value={counselor.id}>
                    {counselor.name}
                  </option>
                ))}
              </Select>
              <div className={styles.full}>
                <label>Notes</label>
                <textarea
                  className={styles.textarea}
                  value={formState.notes}
                  onChange={(e) => setFormState((current) => ({ ...current, notes: e.target.value }))}
                  placeholder="Capture context for the next counselor touchpoint"
                />
              </div>
            </div>
            <div className={styles.heroActions}>
              <Button leftIcon={<Plus size={16} />} onClick={handleSubmit}>
                {editingId ? 'Update Enquiry' : 'Add Enquiry'}
              </Button>
              <Button variant="outline" onClick={resetForm}>
                Reset
              </Button>
            </div>
          </div>

          <div className={styles.panelCard}>
            <div className={styles.sectionTitle}>
              <div>
                <h3>Pipeline snapshot</h3>
                <p>High-level breakdown of the live enquiry pool.</p>
              </div>
            </div>
            <div className={styles.miniStats}>
              {enquiryStatusOptions.map((status) => (
                <div key={status} className={styles.miniStat}>
                  <strong>{enquiries.filter((item) => item.status === status).length}</strong>
                  <span>{status}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.panelCard}>
          <div className={styles.toolbar}>
            <div>
              <h3 style={{ margin: 0 }}>Enquiry table</h3>
              <p style={{ margin: '0.35rem 0 0', color: '#64748b' }}>Search by student or contact, then refine by status.</p>
            </div>
            <div className={styles.toolbarGroup}>
              <Input
                placeholder="Search by name, contact, or email"
                leftIcon={<Search size={16} />}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                fullWidth={false}
              />
              <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} fullWidth={false}>
                <option value="">All statuses</option>
                {enquiryStatusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </Select>
            </div>
          </div>
          <Table data={filteredEnquiries} columns={columns} keyExtractor={(item) => item.id} emptyMessage="No enquiries match the current filters." />
        </section>
      </div>
    </AdminShell>
  );
}
