
import React from 'react';

// sections
import Intro from '../components/About/Intro';
import WorkExperience from '../components/About/WorkExperience';
import Stack from '../components/About/Stacks';
import Cta from '../components/CtaFooter';
import { useTheme } from '../context/ThemeContext';

export default function About() {
  const { theme } = useTheme();

  return (
    <main
      style={{
        background:
          theme === 'dark'
            ? 'linear-gradient(90deg, #321D32 0%, #702044 50%, #A82D55 100%)'
            : 'linear-gradient(90deg, hsla(48, 78%, 82%, 1) 0%, hsla(340, 87%, 59%, 1) 100%)',
      }}
    >
      <Intro />
      <WorkExperience />
      <Stack />
      <Cta />
    </main>
  );
}
