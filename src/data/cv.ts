// ─── CV data ────────────────────────────────────────────────────────────────
// Edit this file to update your CV page. All dates are strings for flexibility.

export const cvData = {

  education: [
    {
      degree: 'Doctor of Philosophy (Computer Science)',
      institution: 'The University of Sydney',
      location: 'Sydney, Australia',
      start: 'Mar 2024',
      end: 'Present',
      note: 'Research Area: HCI, Electrical Stimulation, Haptics; Supervisors: A/Prof. Anusha Withana and Prof. Alistair Mc Ewan',
    },
    {
      degree: 'B.Sc. Engineering (Honours) - Electronic & Telecommunication Engineering',
      institution: 'University of Moratuwa',
      location: 'Sri Lanka',
      start: 'Oct 2018',
      end: 'Jun 2023',
      note: 'First Class Honours &middot; CGPA 3.95 / 4.20',
    },
    {
      degree: 'GCE Advanced Level',
      institution: 'Loyola College',
      location: 'Negombo, Sri Lanka',
      start: '2018',
      end: '2018',
      note: 'Ranked 37th in Sri Lanka &middot; Z-score 2.4401',
    },
  ],

  experience: [
    {
      role: 'Casual Academic (Tutor)',
      organisation: 'The University of Sydney',
      start: 'Aug 2024',
      end: 'Present',
      bullets: [
        'Tutoring COMP5047 / COMP4447: Pervasive Computing.',
      ],
    },
    {
      role: 'Research Engineer',
      organisation: 'ARIA Research Pty Ltd',
      start: 'Jan 2024',
      end: 'Mar 2024',
      bullets: [
        'Integrating sensing technologies into the product under development.',
        'PCB design and Digital Signal Processing.',
      ],
    },
    {
      role: 'Full-time Intern',
      organisation: 'ARIA Research Pty Ltd',
      start: 'Jul 2023',
      end: 'Jan 2024',
      bullets: [
        'Integrating sensing technologies into the product under development.',
        'PCB design and Digital Signal Processing.',
        '3D design and 3D printing.',
      ],
    },
    {
      role: 'Visiting Researcher',
      organisation: 'The University of Sydney',
      start: 'Feb 2022',
      end: 'Jul 2022',
      bullets: [
        'Incorporated sensing capability into flexible material-based deformable 3D printed infill structures.',
        'Developed customizable 3D printed EEG electrodes for seizure prediction.',
        'Developed a rapid prototyping toolkit for growing interactive 3D designs using Myco-materials.',
      ],
    },
  ],

  awards: [
    {
      year: '2025',
      title: 'Honourable Mention',
      body: 'ACM UIST 2025 — eTactileKit',
    },
    {
      year: '2024',
      title: 'Best Paper Award',
      body: 'ACM ISWC 2024 — Integrating Force Sensing with Electro-Tactile Feedback',
    },
    {
      year: '2022',
      title: 'IEEE Signal Processing Cup',
      body: 'Ranked 9th globally in the open competition stage',
    },
    {
      year: '2022',
      title: 'IEEE Extreme 16.0',
      body: 'Ranked 611th globally &middot; 14th in Sri Lanka',
    },
    {
      year: '2021',
      title: 'IEEE Extreme 15.0',
      body: 'Ranked 457th globally &middot; 42nd in Sri Lanka',
    },
    {
      year: '2017',
      title: 'Mahapola Award',
      body: 'Ranked 37th in Sri Lanka at the GCE Advanced Level Examination',
    },
  ],

  talks: [
    {
      title: 'Democratising Electro-Tactile Interfaces: An Open-Source Toolkit and a Sensor-Free Path to Bidirectional Feedback',
      venue: 'University of Electro-Communications',
      location: 'Tokyo, Japan',
      date: 'Oct 2025',
    },
  ],

  skills: {
    Programming: ['Python', 'MATLAB', 'Verilog', 'C++'],
    'Technical Tools': ['Altium Designer', 'Fusion 360', 'Rhino 3D', 'Grasshopper'],
    Languages: ['Sinhala (Native)', 'English'],
    'Research Interests': [
      'Human-Computer Interaction',
      'Electro-Tactile Interfaces',
      'Haptics',
      'Electronic Product Design',
      'Embedded Systems',
    ],
  },

  teaching: [
    {
      role: 'Tutor',
      course: 'COMP5047 / COMP4447 — Pervasive Computing',
      institution: 'The University of Sydney',
      year: '2024-Present',
    },
  ],

  service: [
    'Reviewer — ACM IMWUT 2026',
    'Reviewer — ACM CHI 2026 (Posters)',
    'Reviewer — ACM CHI 2025 (Late-Breaking Work)',
  ],
};
