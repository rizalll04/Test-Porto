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
    featured: true,
    description:
      'An interactive, mobile-first digital wedding invitation platform featuring smooth section animations, event countdown, location maps, digital RSVP, and guestbook wishes deployed on Vercel.',
    techStack: ['React', 'JavaScript', 'CSS3', 'HTML5', 'Responsive UI'],
    image: undanganDigitalPreview,
    githubUrl: 'https://github.com/rizalll04',
    demoUrl: 'https://undangan-digital-phi-ecru.vercel.app/',
  },
  {
    id: 'nares-perfume',
    title: 'Nares Perfume',
    category: 'Live E-Commerce',
    featured: true,
    description:
      'A sleek modern perfume brand showcase and product catalog web application designed with refined visual hierarchy, fragrance note highlights, and smooth responsive browsing on Vercel.',
    techStack: ['React', 'JavaScript', 'CSS3', 'HTML5', 'Vite'],
    image: naresPerfumePreview,
    githubUrl: 'https://github.com/rizalll04',
    demoUrl: 'https://nares-perfume.vercel.app/',
  },
  {
    id: 'meeting-room-management',
    title: 'Meeting Room Management System',
    category: 'Enterprise Web App',
    featured: true,
    description:
      'A centralized room reservation platform that eliminates scheduling conflicts across departments. Features real-time room availability, approval workflows, recurring bookings, and automated schedule summaries.',
    techStack: ['React', 'Java', 'Spring Boot', 'MyBatis', 'Oracle SQL', 'REST API'],
    image: meetingRoomPreview,
    githubUrl: 'https://github.com/rizalll04',
    demoUrl: 'https://github.com/rizalll04',
  },
  {
    id: 'email-directory-management',
    title: 'Email Directory Management System',
    category: 'Internal Productivity',
    featured: true,
    description:
      'An enterprise directory portal for managing corporate email accounts, organizational units, and distribution lists. Provides instant search, role-based administration, audit trails, and CSV export.',
    techStack: ['React', 'JavaScript', 'Spring Boot', 'MySQL', 'REST API', 'CSS3'],
    image: emailDirectoryPreview,
    githubUrl: 'https://github.com/rizalll04',
    demoUrl: 'https://github.com/rizalll04',
  },
  {
    id: 'operational-reporting-dashboard',
    title: 'Operational Reporting Dashboard',
    category: 'Analytics & BI',
    featured: true,
    description:
      'An interactive reporting dashboard consolidating daily operational KPIs from relational databases into executive-ready visual metrics, filterable tables, and downloadable periodic reports.',
    techStack: ['React', 'Java', 'Spring Boot', 'Oracle SQL', 'MyBatis', 'Docker'],
    image: reportingDashboardPreview,
    githubUrl: 'https://github.com/rizalll04',
    demoUrl: 'https://github.com/rizalll04',
  },
];
