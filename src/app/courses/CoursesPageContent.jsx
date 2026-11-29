'use client';

import { CoursesOverview } from '../Component/CoursesOverview';

export default function CoursesPageContent() {
  const navigateToContact = () => {
    window.location.href = '/#contact';
  };

  return (
    <CoursesOverview
      onBookDemoClick={navigateToContact}
      onCounsellingClick={navigateToContact}
    />
  );
}
