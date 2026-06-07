export interface NewsEntry {
  date: string;   // ISO: "YYYY-MM-DD"
  text: string;
  link?: string;
}

// Add new entries at the TOP (most recent first).
export const news: NewsEntry[] = [
  {
    date: '2024-05-15',
    text: 'TactilePrint received a Best Paper Honourable Mention at ACM CHI 2024 in Honolulu, Hawaiʻi.',
    link: '/projects/haptic-display',
  },
  {
    date: '2024-02-01',
    text: 'Started my PhD at the School of Computer Science, The University of Sydney.',
  },
  {
    date: '2024-01-10',
    text: 'Awarded the University of Sydney International Research Scholarship (USIRS) for PhD studies.',
  },
  {
    date: '2023-10-22',
    text: 'Presented SkinCircuit at ACM UIST 2023 in San Francisco, California.',
    link: '/projects/estim-controller',
  },
  {
    date: '2023-04-25',
    text: 'Presented ElastoStim at ACM CHI 2023 in Hamburg, Germany.',
    link: '/projects/smart-textile',
  },
];
