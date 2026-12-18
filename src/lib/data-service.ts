import { queueAutomation, cancelPending } from './automation';
type Unsubscribe = () => void;
import { collectionSeeds } from './seed-data';
import type { AppUser, Counselor, DemoSchedule, Enquiry, Mentor } from '@/types';

type CollectionName = 'enquiries' | 'demos' | 'users' | 'counselors' | 'mentors';

type CollectionMap = {
  enquiries: Enquiry;
  demos: DemoSchedule;
  users: AppUser;
  counselors: Counselor;
  mentors: Mentor;
};

const storagePrefix = 'smart-enquiry-demo';
const storageSeedVersion = '2026-03-22-v4';

const eventName = (collectionName: CollectionName) => `${storagePrefix}:${collectionName}:changed`;
const storageKey = (collectionName: CollectionName) => `${storagePrefix}:${collectionName}`;
const versionKey = `${storagePrefix}:seed-version`;

function isBrowser() {
  return typeof window !== 'undefined';
}

function ensureLocalSeed<T>(collectionName: CollectionName) {
  if (!isBrowser()) {
    return;
  }

  const currentVersion = window.localStorage.getItem(versionKey);

  if (currentVersion !== storageSeedVersion) {
    const entries = Object.entries(collectionSeeds) as [CollectionName, CollectionMap[CollectionName][]][];

    for (const [name, items] of entries) {
      window.localStorage.setItem(storageKey(name), JSON.stringify(items));
    }

    window.localStorage.setItem(versionKey, storageSeedVersion);
    return;
  }

  if (!window.localStorage.getItem(storageKey(collectionName))) {
    window.localStorage.setItem(storageKey(collectionName), JSON.stringify(collectionSeeds[collectionName]));
  }
}

function readLocalCollection<K extends CollectionName>(collectionName: K): CollectionMap[K][] {
  if (!isBrowser()) {
    return [...collectionSeeds[collectionName]] as CollectionMap[K][];
  }

  ensureLocalSeed(collectionName);
  const raw = window.localStorage.getItem(storageKey(collectionName));
  if (!raw) {
    return [...collectionSeeds[collectionName]] as CollectionMap[K][];
  }

  try {
    return JSON.parse(raw) as CollectionMap[K][];
  } catch {
    return [...collectionSeeds[collectionName]] as CollectionMap[K][];
  }
}

function writeLocalCollection<K extends CollectionName>(collectionName: K, items: CollectionMap[K][]) {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(storageKey(collectionName), JSON.stringify(items));
  window.dispatchEvent(new CustomEvent(eventName(collectionName)));
}

function subscribeLocalCollection<K extends CollectionName>(
  collectionName: K,
  onData: (items: CollectionMap[K][]) => void
): Unsubscribe {
  if (!isBrowser()) {
    onData([...collectionSeeds[collectionName]] as CollectionMap[K][]);
    return () => undefined;
  }

  ensureLocalSeed(collectionName);
  const publish = () => onData(readLocalCollection(collectionName));
  publish();
  window.addEventListener(eventName(collectionName), publish);

  const sync = (e: StorageEvent) => { if(e.key === storageKey(collectionName)) publish(); };
  window.addEventListener('storage', sync);
  return () => {
    window.removeEventListener('storage',sync);
    window.removeEventListener(eventName(collectionName), publish);
  };
}

function subscribeCollection<K extends CollectionName>(
  collectionName: K,
  sortField: string,
  onData: (items: CollectionMap[K][]) => void
) {

  return subscribeLocalCollection(collectionName, onData);
}

async function createCollectionItem<K extends CollectionName>(collectionName: K, item: CollectionMap[K]) {

  const items = readLocalCollection(collectionName);
  writeLocalCollection(collectionName, [item, ...items]);
}

async function updateCollectionItem<K extends CollectionName>(
  collectionName: K,
  id: string,
  partial: Partial<CollectionMap[K]>
) {

  const items = readLocalCollection(collectionName);
  writeLocalCollection(
    collectionName,
    items.map((item) => (item.id === id ? { ...item, ...partial } : item))
  );
}

async function deleteCollectionItem<K extends CollectionName>(collectionName: K, id: string) {

  const items = readLocalCollection(collectionName);
  writeLocalCollection(
    collectionName,
    items.filter((item) => item.id !== id)
  );
}

export const dataModeLabel = 'Local browser demo';

export const subscribeEnquiries = (onData: (items: Enquiry[]) => void) =>
  subscribeCollection('enquiries', 'createdAt', onData);

export const subscribeDemos = (onData: (items: DemoSchedule[]) => void) =>
  subscribeCollection('demos', 'createdAt', onData);

export const subscribeCounselors = (onData: (items: Counselor[]) => void) =>
  subscribeCollection('counselors', 'name', onData);

export const subscribeMentors = (onData: (items: Mentor[]) => void) =>
  subscribeCollection('mentors', 'name', onData);

export const subscribeUsers = (onData: (items: AppUser[]) => void) =>
  subscribeCollection('users', 'name', onData);

export async function createEnquiry(item: Enquiry, studentSubmission = false) {
  await createCollectionItem('enquiries', item);
  if(studentSubmission) await queueAutomation('enquiries', item);
  else queueAutomation('status', item);
}

export async function updateEnquiry(id: string, partial: Partial<Enquiry>) {
  await updateCollectionItem('enquiries', id, partial);
  const updated = readLocalCollection('enquiries').find((item) => item.id === id);
  if (updated) queueAutomation('status', updated);
}

export async function deleteEnquiry(id: string) {
  await deleteCollectionItem('enquiries', id);
  cancelPending(id);
}

export async function createDemo(item: DemoSchedule) {
  await createCollectionItem('demos', item);
  queueAutomation('demos', item);
}

export async function updateDemo(id: string, partial: Partial<DemoSchedule>) {
  await updateCollectionItem('demos', id, partial);
}

export async function createMentor(mentor: Mentor) {
  await createCollectionItem('mentors', mentor);
}


export function generateId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}
