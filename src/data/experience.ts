export interface Experience {
  company: string;
  companyUrl?: string;
  cybersecurity?: boolean;
  includeInTotal?: boolean;
  logo?: string;
  role: string;
  start: string; // YYYY-MM; entries are displayed newest first.
  end?: string; // Omit for a current role.
  location?: string;
  summary: string;
  highlights: string[];
  details?: string[];
  technologies?: string[];
  links?: { label: string; href: string }[];
  images?: { src: string; alt: string; caption?: string }[];
}

export const experience: Experience[] = [
  {
    company: 'S2GRUPO',
    cybersecurity: true,
    companyUrl: 'https://s2grupo.es/',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo3dUq7BJ_gM3OSCxPpiSFGsWMZjVCrothXsMbObkJUdXbblXW6P9nmsvc&s=10',
    role: 'Security Awareness & Adversary Simulation',
    start: '2026-06',
    location: 'Madrid, Spain · Hybrid',
    summary: 'Delivering hands-on security awareness sessions, playing the adversary in realistic red-team scenarios, and running end-to-end phishing campaigns for international companies.',
    highlights: [
      'Deliver hands-on awareness sessions, playing the adversary in realistic red-team scenarios for technical and non-technical audiences at public and private organizations, on-site and online.',
      'Designed and executed 15+ phishing campaigns for international companies with Gophish, KnowBe4 and Proofpoint, from proposal to results report, including campaigns of 2,000+ users.',
      'Built Phishing Suite, an internal web app that automates VPS deployment and campaign preparation, cutting setup time by 90%.',
    ],
    details: [
      'Manage the full campaign infrastructure: Linux VPS, Gophish deployment, domains, DNS, and reuse/reconfiguration of environments.',
      'Create realistic phishing email templates and landing pages tailored to each client.',
      'Prepare client proposals, track campaigns, and write detailed technical and executive reports with actionable recommendations.',
      'Develop scripts and automation to speed up campaign deployment, adversary sessions, tracking and report generation.',
      'Phishing Suite integrates the Gophish API and automates file uploads, DNS, Postfix and templates, and generates reports from each campaign\'s data.',
    ],
    technologies: ['Gophish', 'KnowBe4', 'Proofpoint', 'Linux', 'DNS', 'Postfix', 'Automation'],
    links: [{ label: 'Read my Gophish methodology', href: '/research/gophish-metodology/' }],
    images: [{ src: '/images/experience/session1_scrubbed.png', alt: 'Security awareness session at S2GRUPO', caption: 'Hands-on security awareness session.' }],
  },
  {
    company: 'Áudea Seguridad de la Información',
    cybersecurity: true,
    companyUrl: 'https://audea.com/',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYbXItNO0o-p15jAX1ikokZQh7GwkRz3jWwDQt4-JJ1A&s=10',
    role: 'Security Tools Developer',
    start: '2025-05',
    end: '2025-10',
    location: 'Madrid, Spain · Remote',
    summary: 'Developed in-house security tooling to automate ethical hacking operations and simulate realistic attack scenarios.',
    highlights: [
      'Automated ethical hacking operations with in-house tools and optimized workflows, saving close to 70% of the time needed to run these exercises.',
      'Product developer of the Ransomware Simulator platform, successfully integrating agentic AI and LLMs (Google Gemini with ADK) to automate complex attack scenarios and improve threat modeling capabilities.',
      'Applied active and passive antivirus evasion so these tools could be developed and run correctly in virtualized environments.',
    ],
    technologies: ['Google Gemini', 'ADK', 'Python', 'Bash', 'AV Evasion'],
    links: [{ label: 'Explore my AV Evasion project', href: '/projects/windows-av-evasion/' }],
    images: [],
  },
  {
    company: 'ARKANUM PICTURES',
    includeInTotal: true,
    companyUrl: 'https://arkanum.pictures/',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUJwlDneZ6RVzx_CsFIJyGoV1r4atS9a6u0-UYIbC2Uw&s',
    role: 'Virtual IT Intern · Internship',
    start: '2024-03',
    end: '2024-06',
    location: 'Berlin, Germany · On-site',
    summary: 'Supported the IT, development and hardware infrastructure used in a production environment.',
    highlights: [
      'Supported database management, C programming and virtualized development environments.',
      'Worked with networks, routers and Raspberry Pi devices to support production infrastructure.',
      'Set up workstations, cameras, displays and cabling for production teams.',
    ],
    technologies: ['C', 'Databases', 'Virtualization', 'Networking', 'Raspberry Pi'],
    images: [],
  },
];
