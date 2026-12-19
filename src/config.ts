export const SITE = {
  title: 'Spoon3775 — Portfolio',
  description:
    'Portfolio of Spoon3775, a software developer, aspiring penetration tester & cyber security geek.',
  name: 'Spoon3775',
  url: 'https://spoon3775.dev',
};

export const SOCIALS = {
  github: 'https://github.com/Spoon3775',
  linkedin: '',
  email: '',
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  github: string;
  demo?: string;
  featured?: boolean;
  icon?: string;
};

export const PROJECTS: Project[] = [
  {
    title: 'Crypwire',
    description:
      'A cross-platform Python CLI tool that scans folders, hashes files, and Cryptographically signs snapshots using Ed25519 Keys. Crypwire provides tamper-evident proof of file integrity on Windows, Linux, and macOS.',
    tags: ['Python', 'Cryptography', 'CLI', 'Security', 'Tripwire', 'Change-Detection'],
    github: 'https://github.com/Spoon3775/Crypwire',
    featured: true,
    icon: '/icons/crypwire.svg',
  },
  {
    title: 'Cade',
    description:
      'An Android Music application, designed to run using the Spotify API.',
    tags: ['Kotlin', 'Android 10'],
    github: 'https://github.com/Spoon3775/Cade',
  },
  {
    title: 'Monty',
    description:
      'A Discord bot built in Python, providing a variety of commands, features and integrations.',
    tags: ['Python', 'Discord', 'PostgreSQL'],
    github: 'https://github.com/Spoon3775/Monty',
  },
];

export const SKILLS: { category: string; items: string[] }[] = [
  { category: 'Languages', items: ['C', 'C++', 'C#', 'JavaScript', 'Python', 'Lua'] },
  { category: 'Learning', items: ['x86 ASM', 'Java', 'Kotlin'] },
  { category: 'Interests', items: ['Pen-Testing', 'Cyber Security', 'Mobile & Desktop Development'] },
  { category: 'Tools', items: ['Git', 'Docker', 'GitHub Actions', 'Linux', 'PostgreSQL', 'VS Code', 'Visual Studio', 'Android Studio'] },
];
