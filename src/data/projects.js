import undanganDigitalPreview from '../assets/undangan-digital-preview.svg';
import naresPerfumePreview from '../assets/nares-perfume-preview.svg';
import meetingRoomPreview from '../assets/meeting-room-preview.svg';
import emailDirectoryPreview from '../assets/email-directory-preview.svg';
import reportingDashboardPreview from '../assets/reporting-dashboard-preview.svg';

export const projects = [
  {
    id: 'undangan-digital',
    title: 'Undangan Digital',
    category: 'Live Web App',
    group: 'live',
    featured: true,
    description:
      'An interactive, mobile-first digital wedding invitation platform featuring smooth section animations, event countdown, location maps, digital RSVP, and guestbook wishes deployed on Vercel.',
    highlights: [
      'Mobile-first responsive experience with smooth entrance transitions and interactive invitation cover.',
      'Real-time event countdown timer, venue navigation links, and clean guest RSVP flow.',
      'Optimized static bundle deployed continuously on Vercel with fast first-contentful paint.',
    ],
    techStack: ['React', 'JavaScript', 'CSS3', 'HTML5', 'Responsive UI'],
    image: undanganDigitalPreview,
    githubUrl: 'https://github.com/rizalll04',
    demoUrl: 'https://undangan-digital-phi-ecru.vercel.app/',
  },
  {
    id: 'nares-perfume',
    title: 'Nares Perfume',
    category: 'Live E-Commerce',
    group: 'live',
    featured: true,
    description:
      'A sleek modern perfume brand showcase and product catalog web application designed with refined visual hierarchy, fragrance note highlights, and smooth responsive browsing on Vercel.',
    highlights: [
      'Luxury dark-accented editorial product showcase tailored for fragrance storytelling.',
      'Structured product catalog highlighting scent profiles, sizes, and quick-order actions.',
      'Lightweight Vite + React architecture engineered for smooth performance across devices.',
    ],
    techStack: ['React', 'JavaScript', 'CSS3', 'HTML5', 'Vite'],
    image: naresPerfumePreview,
    githubUrl: 'https://github.com/rizalll04',
    demoUrl: 'https://nares-perfume.vercel.app/',
  },
  {
    id: 'meeting-room-management',
    title: 'Meeting Room Management System',
    category: 'Enterprise Web App',
    group: 'enterprise',
    featured: true,
    description:
      'A centralized room reservation platform that eliminates scheduling conflicts across departments. Features real-time room availability, approval workflows, recurring bookings, and automated schedule summaries.',
    highlights: [
      'Conflict-free booking engine backed by Spring Boot REST APIs and Oracle SQL constraints.',
      'Interactive daily room timeline with availability status indicators per floor and capacity.',
      'MyBatis data access layer structured for maintainable enterprise reporting and audits.',
    ],
    techStack: ['React', 'Java', 'Spring Boot', 'MyBatis', 'Oracle SQL', 'REST API'],
    image: meetingRoomPreview,
    githubUrl: 'https://github.com/rizalll04',
    demoUrl: 'https://github.com/rizalll04',
  },
  {
    id: 'email-directory-management',
    title: 'Email Directory Management System',
    category: 'Internal Productivity',
    group: 'enterprise',
    featured: true,
    description:
      'An enterprise directory portal for managing corporate email accounts, organizational units, and distribution lists. Provides instant search, role-based administration, audit trails, and CSV export.',
    highlights: [
      'Fast multi-field filtering across employee names, divisions, corporate emails, and shared groups.',
      'Role-based admin controls for onboarding, updating, and archiving directory entries.',
      'One-click CSV export and clean REST API documentation verified via Postman.',
    ],
    techStack: ['React', 'JavaScript', 'Spring Boot', 'MySQL', 'REST API', 'CSS3'],
    image: emailDirectoryPreview,
    githubUrl: 'https://github.com/rizalll04',
    demoUrl: 'https://github.com/rizalll04',
  },
  {
    id: 'operational-reporting-dashboard',
    title: 'Operational Reporting Dashboard',
    category: 'Analytics & BI',
    group: 'enterprise',
    featured: true,
    description:
      'An interactive reporting dashboard consolidating daily operational KPIs from relational databases into executive-ready visual metrics, filterable tables, and downloadable periodic reports.',
    highlights: [
      'Aggregates Oracle SQL operational records into KPI summaries, trend charts, and division breakdowns.',
      'Optimized MyBatis queries for fast date-range filtering across high-volume operational tables.',
      'Containerized with Docker for consistent deployment between staging and production environments.',
    ],
    techStack: ['React', 'Java', 'Spring Boot', 'Oracle SQL', 'MyBatis', 'Docker'],
    image: reportingDashboardPreview,
    githubUrl: 'https://github.com/rizalll04',
    demoUrl: 'https://github.com/rizalll04',
  },
];
