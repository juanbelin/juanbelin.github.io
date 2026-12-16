export const site = {
  name: 'Juan Belinchón',
  nameLines: ['Juan', 'Belinchón'],
  description: 'Offensive security specialist, red teamer and CTF player. Tools, write-ups and technical notes on cybersecurity.',
  bio: ' Offensive Cybersecurity Professional. I break software on purpose, then build the detections and defenses that stop the next person from doing the same.',
  short: 'JUANBELIN',
  role: 'Security Specialist',
  roleLong: 'Offensive Security Specialist & CTF Player',
  location: 'Madrid · ES',
  timezone: 'Europe/Madrid',
  year: 2026,
  // Add your email when ready.
  email: '',
  socials: {
    linkedin: { label: 'LinkedIn', value: 'Juan Belinchón', url: 'https://www.linkedin.com/in/juanbelin' },
    github: { label: 'GitHub', value: 'juanbelin', url: 'https://github.com/juanbelin' },
    discord: { label: 'Discord', value: '@JuanBelin', url: 'https://discord.com/users/751431109224431716' },
    hackthebox: { label: 'Hack The Box', value: '@JuanBelin', url: 'https://profile.hackthebox.com/profile/019c4726-d2f8-703d-9c6f-acde75c1ee63' },
  },
  photo: '/images/profile.png',
  stats: [
    { value: 120, plus: true, lbl: 'Machines<br>compromised' },
    { value: 5, plus: false, lbl: 'Industry-recognized<br>certifications' },
    { value: 1, plus: true, lbl: 'Years working<br>in cybersecurity' },
    { value: 3, plus: true, lbl: 'Years<br>building' },
    { value: 2000, plus: true, lbl: 'Credentials<br>compromised via<br>phishing (legally)' },
  ],

  ticker: [
    'HTB CPTS', 'CRTO', 'HTB CWES', 'CRTA', 'eJPTv2',
    'Penetration Testing', 'Red Team', 'Active Directory',
    'Web Security', 'AV Evasion',
    'Tool Development', 'CTF Player', 'Adversy Simulation',
  ],
};

export const nav = [
  { href: '/profile',     label: 'Profile' },
  { href: '/research',    label: 'Research' },
  { href: '/experience',  label: 'Experience' },
  { href: '/projects',    label: 'Projects' },
  { href: '/certs',       label: 'Certs' },
  { href: '/reports',     label: 'Reports' },
  { href: '/cheatsheets', label: 'Cheatsheets' },
  { href: '/contact',     label: 'Contact' },
];
