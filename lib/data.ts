export const artworks = [
  { id: 1, title: 'Ram ji👑', year: 2024, image: '/artworks/Ram ji ❤️✨👑 (1).png' },
  { id: 2, title: 'Narsimha🦁🔥', year: 2025, image: '/artworks/Untitled120_20251225111659.png' },
  { id: 3, title: 'Ganesha✨', year: 2025, image: '/artworks/Untitled123_20251225140135.png' },
  { id: 4, title: 'A Lost Man🚶‍♂️🌫️', year: 2024, image: '/artworks/Untitled14.png' },
  { id: 5, title: 'Mountains🏔️', year: 2025, image: '/artworks/Untitled27_Restored (2).png' },
  { id: 6, title: 'Astro🚀🌌', year: 2025, image: '/artworks/Untitled37_20260130230207.png' },
  { id: 7, title: 'Silence🤫🌙', year: 2025, image: '/artworks/Untitled51_0007-13-51.png' },
  { id: 8, title: 'Rukmini Krishna💛🪔', year: 2026, image: '/artworks/1770993456287.jpg.jpeg' },
  { id: 9, title: 'Arisudan⚔️🛡️', year: 2025, image: '/artworks/Arisudan (1).jpg.jpeg' },
  { id: 10, title: 'Parinda🕊️', year: 2024, image: '/artworks/Untitled28 (1).jpg.jpeg' },
  { id: 11, title: 'Krishna🎻🌸', year: 2025, image: '/artworks/Untitled83 (2).jpg.jpeg' },
]

export const profiles = [
  { id: 1, image: '/profile/Untitled56_Restored2_20260123130632.png' },
  { id: 2, image: '/profile/Untitled96_20260131000148.png' },
  { id: 3, image: '/profile/IMG_20251105_103834.jpg.jpeg' },
  { id: 4, image: '/profile/SAVE_20260106_233138.jpg.jpeg' },
]

export const projects = [
  {
    id: 1,
    title: 'SkillForge',
    stack: ['Spring Boot', 'Angular', 'GPT-4', 'MySQL'],
    summary: 'Manual content creation → AI-powered platform cutting creation time by 70%',
    problem: 'Content creation for learning platforms was time-consuming and inefficient',
    approach: 'Built AI-powered content generation using GPT-4 with RBAC-secured dashboards and personalized learning paths',
    architecture: 'Spring Boot backend with Angular frontend, GPT-4 API integration, MySQL database, role-based access control',
    outcome: '70% reduction in content creation time, 500+ users, 25% increase in student engagement',
    github: 'https://github.com/AnujWaghmare',
    demo: 'https://github.com/AnujWaghmare',
  },
  {
    id: 2,
    title: 'LocationWizard',
    stack: ['Python', 'Streamlit', 'GeoPandas', 'Folium'],
    summary: 'Manual zone lookup → Instant geospatial analysis for structural engineers',
    problem: 'Engineers needed quick access to seismic/wind zone data for compliance with Indian Standards',
    approach: 'Engineered geospatial web app with Python/GeoPandas spatial analysis and interactive Streamlit/Folium map',
    architecture: 'Python backend with GeoPandas for spatial analysis, Streamlit for UI, Folium for interactive maps, pytest for validation',
    outcome: 'Automated manual lookup process, instant compliance data for IS 1893/875 standards',
    github: 'https://github.com/AnujWaghmare',
    demo: 'https://github.com/AnujWaghmare',
  },
  {
    id: 3,
    title: 'Campus Threads',
    stack: ['Python', 'Django', 'HTML', 'CSS', 'SQLite'],
    summary: 'Disconnected alumni → Full-stack portal fostering alumni-institution connectivity',
    problem: 'Alumni and institutions lacked a centralized platform for engagement and networking',
    approach: 'Developed full-stack web application with personalized profiles, integrated chatbot (Riruru), and admin dashboard',
    architecture: 'Django MVC architecture, SQLite database, custom chatbot integration, advanced search functionality',
    outcome: 'Enhanced alumni engagement with personalized profiles and intelligent search features',
    github: 'https://github.com/AnujWaghmare',
    demo: 'https://github.com/AnujWaghmare',
  },
]

export const hackathons = [
  {
    id: 1,
    name: 'Decode with SIH Hackathon',
    year: 2025,
    role: 'Full-Stack Developer',
    result: 'Winner',
  },
  {
    id: 2,
    name: 'aiXplain Hackathon',
    year: 2025,
    role: 'Team Lead',
    result: 'Winner',
  },
  {
    id: 3,
    name: 'Quant Quest Hackathon',
    year: 2025,
    role: 'Developer',
    result: 'Winner',
  },
  {
    id: 4,
    name: 'MariaDB Python Hackathon',
    year: 2025,
    role: 'Backend Developer',
    result: '3rd Place',
  },
]

export const achievements = [
  {
    id: 1,
    title: 'Python Full Stack',
    organization: 'Certification',
    image: '/certificates/aws.jpg',
    year: 2024,
  },
  {
    id: 2,
    title: 'Infosys Java Foundation',
    organization: 'Infosys Springboard',
    image: '/certificates/meta.jpg',
    year: 2025,
  },
  {
    id: 3,
    title: 'Cisco Python Essentials',
    organization: 'Cisco',
    image: '/certificates/google.jpg',
    year: 2024,
  },
]

export const skills = {
  languages: ['Python', 'Java', 'C', 'HTML', 'CSS', 'Javascript'],
  frameworks: ['Django', 'Flask', 'Spring Boot'],
  databases: ['MySQL', 'SQLite', 'Firebase'],
  tools: ['Git', 'Postman', 'Github', 'Google Colab'],
  fundamentals: ['Operating Systems', 'Computer Networks', 'DBMS', 'OOPS'],
}

export const experience = [
  {
    id: 1,
    title: 'Research Intern',
    company: 'Physical Research Laboratory (PRL) – ISRO',
    period: '12/2025 – Present',
    points: [
      'Developing ML models to detect small, fresh craters using Chandrayaan-1 M3 payload data to analyze lunar mineralogy',
      'Utilizing hyperspectral imaging data to identify potential resources and mineral deposits within recent impact sites',
      'Engineering feature extraction pipelines to distinguish fresh craters from degraded terrain based on spectral signatures',
      'Contributing to planetary resource mapping research for future exploration missions',
    ],
  },
  {
    id: 2,
    title: 'Software Development Intern',
    company: 'Infosys Springboard',
    period: '07/2025 – 10/2025',
    points: [
      'Developed SkillForge (Spring Boot, Angular, GPT-4), cutting content creation time by 70% and supporting 500+ users',
      'Designed RBAC-secured dashboards and personalized learning paths, leading to 25% increase in student engagement',
      'Implemented analytics and recommendations, improving learning efficiency by 15% through data-driven tracking',
    ],
  },
]

export const leadership = [
  { role: 'Senior Council', organization: 'GDG Club' },
  { role: 'Co-Lead', organization: 'T-LUG: Managed tech events and design' },
]
