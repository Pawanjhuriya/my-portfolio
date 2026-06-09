export interface Tech {
  t: string; e: string; tag: string; d: string; lvl: number; icon: string;
}
export interface Project {
  n: string; tag: string; t: string; d: string; s: string[]; u: string; lt: string;
}
export interface Service {
  sn: string; title: string; desc: string; feat: string[];
}
export interface ProcessStep { pn: string; title: string; desc: string; }
export interface Testimonial { av: string; text: string; who: string; role: string; }

export const PROFILE = {
  name: 'Pawan Chand Jhuriya',
  email: 'pawanjhuriya89@gmail.com',
  phone: '+91 87400 12676',
  phoneRaw: '+918740012676',
  github: 'https://github.com/Pawanjhuriya/',
  linkedin: 'https://linkedin.com/in/pawan-jhuriya-0ba22722b/'
};

export const TECH: Tech[] = [
  { t: 'Java', e: '', tag: 'Core Language', d: 'My foundation. Object-oriented, robust, battle-tested — the language behind every backend I ship.', lvl: 92, icon: '<path d="M8 18s-2 1 1 2c3 1 8 .5 10-1M9 14s-2 1 1 2c4 1 9 .5 11-1M12 3c2 2 1 3-1 5-2 2-1 4 1 5"/>' },
  { t: 'Spring', e: 'Boot', tag: 'Backend Framework', d: 'Rapid, production-grade REST APIs with dependency injection, security and clean layered architecture.', lvl: 85, icon: '<circle cx="12" cy="12" r="9"/><path d="M8 14c2 2 6 2 8-1"/>' },
  { t: 'Angular', e: '17', tag: 'Frontend Framework', d: 'Component-driven SPAs with powerful routing — my go-to for dynamic, scalable client interfaces.', lvl: 84, icon: '<path d="M12 3l9 3-1.4 12L12 21l-7.6-3L3 6z"/><path d="M12 7l3.5 8M8.5 15h7"/>' },
  { t: 'Bootstrap', e: '5', tag: 'UI / Responsive', d: 'Fast, mobile-first, pixel-clean layouts. The framework I reach for to make any UI responsive instantly.', lvl: 90, icon: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 8h4a2 2 0 010 4H9zm0 4h4.5a2 2 0 010 4H9z"/>' },
  { t: 'MySQL', e: '', tag: 'Database', d: 'Schema design, queries and data integrity — the persistent layer behind my inventory & matrimonial systems.', lvl: 82, icon: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>' },
  { t: 'JSP &', e: 'Servlet', tag: 'Java Web', d: 'Server-side rendering with JDBC — where I first learned how requests, sessions and responses truly work.', lvl: 78, icon: '<path d="M4 6h16v12H4z"/><path d="M8 10l-2 2 2 2M16 10l2 2-2 2M13 9l-2 6"/>' },
  { t: 'JavaScript', e: '', tag: 'Scripting', d: 'The glue of the web — interactivity, DOM manipulation and the logic that brings interfaces to life.', lvl: 80, icon: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9v6c0 1-2 1.5-2 0M14 14c.3 1 3 1 3-.5 0-2-3-1-3-3 0-1 2-1.5 2.5-.3"/>' },
  { t: 'Git &', e: 'GitHub', tag: 'Version Control', d: 'Branching, collaboration and clean commit history — keeping every project organised and shippable.', lvl: 83, icon: '<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="8" r="2.5"/><path d="M6 8.5v7M6 12h6a3 3 0 003-3"/>' }
];

export const SERVICES: Service[] = [
  { sn: '/ 01', title: 'Full-Stack Web Applications', desc: 'Complete business applications from database to interface — inventory systems, management portals, member modules.', feat: ['Spring Boot REST APIs', 'MySQL schema & queries', 'Angular 17 frontends'] },
  { sn: '/ 02', title: 'Responsive Websites', desc: 'Fast, mobile-first marketing sites and landing pages that look sharp on every screen and load in under a second.', feat: ['HTML5 & Bootstrap 5', 'Single-page & multi-page', 'SEO-friendly markup'] },
  { sn: '/ 03', title: 'API Development & Integration', desc: 'Secure, well-documented APIs and third-party integrations that connect your systems and power seamless workflows.', feat: ['RESTful API design', 'Authentication & roles', 'Backend logic'] },
  { sn: '/ 04', title: 'Maintenance & Enhancement', desc: 'Picking up an existing project? I add features, fix bugs and refactor messy code into something maintainable.', feat: ['Feature additions', 'Bug fixing & debugging', 'Code cleanup'] }
];

export const PROJECTS: Project[] = [
  { n: '01', tag: 'Full-Stack · CRUD', t: 'Todo Web Application', d: 'A complete task manager on the classic Java web stack — create, modify, complete and delete tasks with persistent MySQL storage.', s: ['Java', 'JDBC', 'JSP', 'Servlet', 'MySQL'], u: 'https://github.com/Pawanjhuriya/ToDoApp', lt: 'View on GitHub' },
  { n: '02', tag: 'Game · Java', t: 'Unique Level Snake Game', d: 'A fresh twist on the classic — alphabet and number-table levels that turn a simple game into an engaging, educational experience.', s: ['Java', 'Java Libraries', 'Game Loop'], u: 'https://github.com/Pawanjhuriya/SnakeGame', lt: 'View on GitHub' },
  { n: '03', tag: 'CMS · WordPress', t: 'GIT Jaipur Hackathon Portal', d: 'Event and hackathon websites built and managed on WordPress for Global Institute of Technology, Jaipur.', s: ['WordPress', 'HTML', 'CSS'], u: 'http://hackathon.gitjaipur.com', lt: 'Visit Site' },
  { n: '04', tag: 'Freelance · Live', t: 'Astrology Landing Page', d: 'A phone-responsive single-page website crafted for a real client with semantic HTML5 and Bootstrap 5.', s: ['HTML5', 'Bootstrap 5', 'Responsive'], u: 'https://www.loveguruexpertgayatrijyotish.com', lt: 'Visit Live Site' }
];

export const PROCESS: ProcessStep[] = [
  { pn: '01', title: 'Discover', desc: 'We talk through your goals, users and constraints. I ask the right questions before writing a single line of code.' },
  { pn: '02', title: 'Design', desc: 'I map the architecture, database and screens — so the build is structured, scalable and agreed upfront.' },
  { pn: '03', title: 'Build', desc: 'Clean, layered development with regular check-ins. You see progress, not silence, throughout the project.' },
  { pn: '04', title: 'Deliver', desc: 'Tested, responsive and documented. I hand over working software and stay available for support and enhancements.' }
];

export const TESTIMONIALS: Testimonial[] = [
  { av: 'M', text: 'Pawan handled the entire matrimonial module end-to-end — backend, frontend and database. Reliable, clear, and the work just worked.', who: 'Project Lead', role: 'MAHESHWARI SAMAJ, JAIPUR' },
  { av: 'G', text: 'The astrology site he built loads fast and looks great on mobile. Delivered on time and exactly what I asked for.', who: 'Gayatri Jyotish', role: 'FREELANCE CLIENT' },
  { av: 'S', text: 'A dependable junior developer who picks up tasks quickly and contributes across the stack. A real asset on live projects.', who: 'Team Lead', role: 'SAG INFOTECH PVT. LTD.' }
];
