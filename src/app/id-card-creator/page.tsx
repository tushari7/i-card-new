import React, { Suspense } from 'react';
import IDCardCreatorShell from './components/IDCardCreatorShell';

export default function IDCardCreatorPage() {
  return (
    <Suspense fallback={<div className="h-screen bg-background" />}>
      <IDCardCreatorShell />
    </Suspense>
  );
}
