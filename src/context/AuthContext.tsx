'use client';
import { usePathname } from 'next/navigation';
import type { AppUser } from '@/types';
import type { ReactNode } from 'react';

export function AuthProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

// Local demonstration only. These labels do not grant access to any service.
export function useAuth() {
  const student = usePathname().startsWith('/student');
  const user: AppUser = student
    ? { id:'demo-student', name:'Demo Student', role:'student', email:'student@example.com', initials:'DS' }
    : { id:'demo-admin', name:'Demo Admin', role:'admin', email:'admin@example.com', initials:'DA' };
  return { user, logout: () => {}, isAuthenticated:true, isLoading:false };
}
