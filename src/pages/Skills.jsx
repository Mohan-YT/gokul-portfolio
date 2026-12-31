import React from 'react';
import PageTransition from '../components/PageTransition';
import SkillsShowcase from '../components/SkillsShowcase';

export default function Skills() {
  return (
    <PageTransition>
      <SkillsShowcase embedded={false} />
    </PageTransition>
  );
}
