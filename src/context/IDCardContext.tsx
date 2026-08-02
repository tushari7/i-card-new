'use client';
import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import type { UserFormData } from '@/app/id-card-creator/components/UserInfoTab';
import { defaultCustomization } from '@/app/id-card-creator/components/CustomizationTab';
import { TEMPLATES } from '@/data/templates';

type UserWithId = UserFormData & { _id: string };

interface IDCardContextValue {
  currentUser: UserWithId | null;
  setCurrentUser: (user: UserFormData | UserWithId) => void;
  users: UserWithId[];
  addUser: (user: UserFormData) => void;
  removeUser: (id: string) => void;
  duplicateUser: (id: string) => void;
  customization: typeof defaultCustomization;
  setCustomization: React.Dispatch<React.SetStateAction<typeof defaultCustomization>>;
}

const IDCardContext = createContext<IDCardContextValue | null>(null);

const INITIAL_USERS: UserWithId[] = [
  {
    _id: 'user-001',
    fullName: 'Priya Sharma',
    employeeId: 'EMP-2024-0142',
    designation: 'Senior Software Engineer',
    department: 'Engineering',
    organization: 'Nexus Technologies Pvt. Ltd.',
    phone: '+91 98765 43210',
    email: 'priya.sharma@nexustech.in',
    bloodGroup: 'B+',
    address: '42, Koramangala 5th Block, Bengaluru - 560095',
    dateOfBirth: '1994-03-15',
    joiningDate: '2022-07-01',
    validTill: '2026-12-31',
    emergencyContact: '+91 99887 76655',
    qrValue: 'EMP-2024-0142',
    barcodeValue: '20240142',
    photoUrl: '',
    logoUrl: '',
  },
  {
    _id: 'user-002',
    fullName: 'Arjun Mehta',
    employeeId: 'EMP-2024-0155',
    designation: 'Product Manager',
    department: 'Product',
    organization: 'Nexus Technologies Pvt. Ltd.',
    phone: '+91 87654 32109',
    email: 'arjun.mehta@nexustech.in',
    bloodGroup: 'O+',
    address: '15, Indiranagar 100ft Road, Bengaluru - 560038',
    dateOfBirth: '1991-11-22',
    joiningDate: '2021-04-12',
    validTill: '2026-12-31',
    emergencyContact: '+91 88776 65544',
    qrValue: 'EMP-2024-0155',
    barcodeValue: '20240155',
    photoUrl: '',
    logoUrl: '',
  },
  {
    _id: 'user-003',
    fullName: 'Sneha Patel',
    employeeId: 'EMP-2024-0167',
    designation: 'UX Designer',
    department: 'Design',
    organization: 'Nexus Technologies Pvt. Ltd.',
    phone: '+91 76543 21098',
    email: 'sneha.patel@nexustech.in',
    bloodGroup: 'A+',
    address: '8, HSR Layout Sector 3, Bengaluru - 560102',
    dateOfBirth: '1996-07-08',
    joiningDate: '2023-01-15',
    validTill: '2026-12-31',
    emergencyContact: '+91 77665 54433',
    qrValue: 'EMP-2024-0167',
    barcodeValue: '20240167',
    photoUrl: '',
    logoUrl: '',
  },
  {
    _id: 'user-004',
    fullName: 'Rahul Krishnamurthy',
    employeeId: 'EMP-2024-0178',
    designation: 'DevOps Engineer',
    department: 'Infrastructure',
    organization: 'Nexus Technologies Pvt. Ltd.',
    phone: '+91 65432 10987',
    email: 'rahul.k@nexustech.in',
    bloodGroup: 'AB+',
    address: '22, Whitefield Main Road, Bengaluru - 560066',
    dateOfBirth: '1993-05-30',
    joiningDate: '2020-09-01',
    validTill: '2026-12-31',
    emergencyContact: '+91 66554 43322',
    qrValue: 'EMP-2024-0178',
    barcodeValue: '20240178',
    photoUrl: '',
    logoUrl: '',
  },
];

export function IDCardProvider({ children }: { children: ReactNode }) {
  const searchParams = useSearchParams();
  const [currentUser, setCurrentUserState] = useState<UserWithId | null>(INITIAL_USERS[0]);
  const [users, setUsers] = useState<UserWithId[]>(INITIAL_USERS);
  const [customization, setCustomization] = useState(defaultCustomization);

  useEffect(() => {
    const templateId = searchParams.get('template');
    const selectedTemplate = TEMPLATES.find((template) => template.id === templateId);

    if (!selectedTemplate) return;

    setCustomization((prev) => ({
      ...prev,
      bgFrom: selectedTemplate.colors[0],
      bgTo: selectedTemplate.colors[1] ?? selectedTemplate.colors[0],
      accentColor: selectedTemplate.colors[2] ?? prev.accentColor,
      borderColor: selectedTemplate.colors[2] ?? prev.borderColor,
      orientation: selectedTemplate.orientation,
    }));
  }, [searchParams]);

  const setCurrentUser = useCallback((user: UserFormData | UserWithId) => {
    const withId: UserWithId = '_id' in user
      ? user as UserWithId
      : { ...user, _id: `user-${Date.now()}` };
    setCurrentUserState(withId);
  }, []);

  const addUser = useCallback((user: UserFormData) => {
    const newUser: UserWithId = { ...user, _id: `user-${Date.now()}` };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUserState(newUser);
  }, []);

  const removeUser = useCallback((id: string) => {
    setUsers((prev) => prev.filter((u) => u._id !== id));
    setCurrentUserState((prev) => (prev?._id === id ? null : prev));
  }, []);

  const duplicateUser = useCallback((id: string) => {
    setUsers((prev) => {
      const original = prev.find((u) => u._id === id);
      if (!original) return prev;
      const copy: UserWithId = {
        ...original,
        _id: `user-${Date.now()}`,
        fullName: `${original.fullName} (Copy)`,
        employeeId: `${original.employeeId}-C`,
      };
      return [...prev, copy];
    });
  }, []);

  return (
    <IDCardContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        users,
        addUser,
        removeUser,
        duplicateUser,
        customization,
        setCustomization,
      }}
    >
      {children}
    </IDCardContext.Provider>
  );
}

export function useIDCard() {
  const ctx = useContext(IDCardContext);
  if (!ctx) throw new Error('useIDCard must be used within IDCardProvider');
  return ctx;
}
