export interface NewsEntry {
  date: string;   // ISO: "YYYY-MM-DD"
  text: string;
  link?: string;
}

// Add new entries at the TOP (most recent first).
export const news: NewsEntry[] = [
  {
    date: '2026-05-01',
    text: 'TactDeform presented at ACM CHI 2026 - spatial tactile feedback inspired by finger pad deformation for virtual geometry exploration.',
    link: '/projects/tactdeform',
  },
  {
    date: '2025-10-06',
    text: 'Invited talk at the University of Electro-Communications, Tokyo - democratising electro-tactile interfaces.',
  },
  {
    date: '2025-10-01',
    text: 'eTactileKit presented at ACM UIST 2025 in Busan, South Korea and received an Honourable Mention award.',
    link: '/projects/etactilekit',
  },
  {
    date: '2024-10-05',
    text: 'Best Paper Award at ACM ISWC 2024 for integrating force sensing with electro-tactile feedback in 3D printed haptic interfaces.',
    link: '/projects/force-sensing',
  },
  {
    date: '2024-03-05',
    text: 'Started PhD in Computer Science at the University of Sydney, supervised by A/Prof. Anusha Withana and Prof. Alistair Mc Ewan.',
  },
];
