// ─── CV data ────────────────────────────────────────────────────────────────
// Edit this file to update your CV page. All dates are strings for flexibility.

export const cvData = {

  education: [
    {
      degree: 'Doctor of Philosophy (Computer Science)',
      institution: 'The University of Sydney',
      location: 'Sydney, Australia',
      start: '2024',
      end: 'Present',
      note: 'USIRS Scholar &middot; Supervisors: A/Prof. Jane Smith, Dr. Alex Lee',
    },
    {
      degree: 'Bachelor of Engineering (Hons) & Bachelor of Science',
      institution: 'The University of Melbourne',
      location: 'Melbourne, Australia',
      start: '2017',
      end: '2022',
      note: 'First Class Honours &middot; Majors: Mechatronics, Biomedical Systems',
    },
  ],

  experience: [
    {
      role: 'PhD Research Assistant',
      organisation: 'Human-Computer Interaction Lab, University of Sydney',
      start: 'Feb 2024',
      end: 'Present',
      bullets: [
        'Designing and fabricating novel electrode systems for electrical stimulation interfaces.',
        'Conducting user studies on haptic perception and electrotactile feedback.',
        'Mentoring undergraduate research students in HCI and fabrication methods.',
      ],
    },
    {
      role: 'Research Intern',
      organisation: 'MIT Media Lab — Tangible Media Group',
      start: 'Jan 2023',
      end: 'Jun 2023',
      bullets: [
        'Developed kirigami-patterned stretchable electrode arrays (ElastoStim).',
        'Conducted material characterisation experiments and user perception studies.',
        'Co-authored one CHI 2023 paper from internship research.',
      ],
    },
    {
      role: 'Undergraduate Research Assistant',
      organisation: 'Smart Textiles Lab, University of Melbourne',
      start: 'Mar 2021',
      end: 'Dec 2022',
      bullets: [
        'Developed SkinCircuit textile fabrication method for wearable electrotactile interfaces.',
        'Managed a 14-day longitudinal user study (N = 8).',
      ],
    },
  ],

  awards: [
    {
      year: '2024',
      title: 'Best Paper Honourable Mention',
      body: 'ACM CHI 2024 (TactilePrint)',
    },
    {
      year: '2024',
      title: 'University of Sydney International Research Scholarship (USIRS)',
      body: 'The University of Sydney',
    },
    {
      year: '2022',
      title: 'Dean\'s Award for Academic Excellence',
      body: 'Faculty of Engineering, University of Melbourne',
    },
    {
      year: '2020',
      title: 'Undergraduate Research Opportunities Program (UROP) Scholarship',
      body: 'University of Melbourne',
    },
  ],

  skills: {
    research: ['User Studies', 'Perception Experiments', 'Statistical Analysis (R, Python)', 'IRB/Ethics Applications', 'HCI Prototyping'],
    fabrication: ['FDM 3D Printing (PLA, TPU, Conductive)', 'Embroidery Machine Programming', 'Laser Cutting', 'PCB Design (KiCad)', 'Silicone Casting'],
    software: ['Python', 'C/C++ (Arduino)', 'R', 'JavaScript / TypeScript', 'Fusion 360', 'Rhino 3D'],
    languages: ['English (Native)', 'Sinhala (Native)'],
  },

  teaching: [
    {
      role: 'Demonstrator',
      course: 'COMP5425 — Multimedia and Multimodal Computing',
      institution: 'University of Sydney',
      year: '2024',
    },
    {
      role: 'Guest Lecturer',
      course: 'ENGR90035 — Engineering Design (Prototyping Module)',
      institution: 'University of Melbourne',
      year: '2022',
    },
  ],

  service: [
    'Reviewer — ACM CHI 2024, 2025',
    'Reviewer — ACM UIST 2024',
    'Student Volunteer — ACM CHI 2023',
  ],
};
