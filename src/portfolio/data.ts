export type Role = {
  title: string
  company: string
  where: string
  when: string
  points: string[]
  tech: string[]
}

export type Project = {
  id: string
  name: string
  kicker: string
  tagline: string
  cta: string
  /** gradient start / end */
  from: string
  to: string
  accent: string
  label: string
  /** tech logo files in /public/tech */
  tech: string[]
  /** phone screen picture in /public/phones */
  photo: string
}

export type Detail = {
  id: string
  index: string
  meta: string
  name: string
  copy: string
  challenge: string
  stats: { value: string; label: string }[]
  mock: 'dashboard' | 'trade' | 'booking'
  dark: boolean
  flip: boolean
  tech: string[]
}

/** Logo file name -> tool name. */
export const techMeta: Record<string, string> = {
  nodedotjs: 'Node.js',
  nestjs: 'NestJS',
  typescript: 'TypeScript',
  react: 'React',
  nextdotjs: 'Next.js',
  postgresql: 'PostgreSQL',
  mongodb: 'MongoDB',
  redis: 'Redis',
  docker: 'Docker',
  socketdotio: 'Socket.io',
  ethereum: 'Ethereum',
  redux: 'Redux',
  vuedotjs: 'Vue.js',
  graphql: 'GraphQL',
  express: 'Express',
  mysql: 'MySQL',
  gitlab: 'GitLab',
}

export const profile = {
  name: 'Shubham Pal',
  role: 'Full Stack Developer',
  year: '2026',
  place: 'Lucknow, India',
  email: 'meshubh1216@gmail.com',
  phone: '+91 88816 39510',
  linkedin: 'https://linkedin.com/in/shubham-pal-292ab943b',
  linkedinLabel: 'linkedin.com/in/shubham-pal',
  years: '7',
}

export const intro =
  'I am a full stack developer in Lucknow. For seven years I have built Node.js services, REST APIs, microservices and real-time apps for SaaS, fintech and hospitality teams. I like clear API contracts, queue-driven workers and logs that answer questions at 2am. When I am not shipping, I read about system design and publish small npm packages other teams can reuse.'

export const figures = [
  { value: '7', label: 'years of production code' },
  { value: '20', label: 'engineers led at Mr. Robo' },
  { value: '100k+', label: 'datasets handled' },
  { value: '40%', label: 'faster page loads' },
]

export const roles: Role[] = [
  {
    title: 'Sr. JavaScript Developer / Full Stack',
    company: 'Mr. ROBO (Material+ Co.)',
    where: 'Remote',
    when: 'Mar 2023 — now',
    points: [
      'Built enterprise SaaS tools for sustainability, with blockchain-based data verification and 100k+ datasets handled smoothly.',
      'Moved the frontend to micro-frontends and cut page load times by 40%.',
      'Led a team of 20 engineers to ship scalable SSR apps on Next.js and NestJS microservices.',
    ],
    tech: ['React', 'Next.js', 'Node.js', 'NestJS', 'MongoDB', 'AWS', 'Microservices'],
  },
  {
    title: 'Team Lead — Crypto Exchange',
    company: 'Round Pay Voice Tech (KoinPro & Polobix)',
    where: 'Noida',
    when: 'Jan 2022 — Sep 2023',
    points: [
      'Designed a leveraged crypto trading system on a Next.js frontend and NestJS backend, and lifted user engagement by 25%.',
      'Integrated Ethereum token APIs and made token validation 40% faster.',
      'Built real-time trading dashboards with Socket.io and MongoDB change streams, halving data sync delay.',
    ],
    tech: ['Next.js', 'NestJS', 'MongoDB', 'Redux', 'Socket.io', 'Ethereum'],
  },
  {
    title: 'Software Engineer / MERN Developer',
    company: 'Pickara Info Tech',
    where: 'Lucknow',
    when: 'Mar 2019 — Dec 2021',
    points: [
      'Built Node.js and MongoDB REST APIs and backend workflows that improved application reliability.',
      'Delivered hotel booking and reservation flows: availability, booking status, cancellations, payment status and records.',
      'Added real-time features to a social platform with live streaming, audio and video calling, and WebSockets.',
      'Published reusable npm libraries shared across applications.',
    ],
    tech: ['Node.js', 'NestJS', 'TypeScript', 'MongoDB', 'REST', 'Socket.io', 'Vue.js'],
  },
]

export const stats = [
  { value: '40%', label: 'faster page loads' },
  { value: '49', label: 'API endpoints shipped' },
  { value: '3', label: 'domains: SaaS, fintech, hospitality' },
]

export const tools = [
  { label: 'Node', color: '#3c873a' },
  { label: 'Nest', color: '#e0234e' },
  { label: 'TS', color: '#3178c6' },
  { label: 'React', color: '#149eca' },
  { label: 'Next', color: '#20232a' },
  { label: 'Pg', color: '#336791' },
  { label: 'Mongo', color: '#1f9d55' },
  { label: 'Redis', color: '#dc382d' },
  { label: 'AWS', color: '#ec7211' },
  { label: 'Docker', color: '#2496ed' },
]

export const skillColumns = [
  {
    title: 'Backend',
    items: ['Node.js', 'NestJS', 'Express.js', 'REST APIs', 'GraphQL', 'Microservices'],
  },
  {
    title: 'Data & caching',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'TypeORM', 'Data modelling'],
  },
  {
    title: 'Cloud & realtime',
    items: ['AWS EC2', 'Elastic Beanstalk', 'Docker', 'GitLab CI/CD', 'Socket.io', 'Observability'],
  },
]

export const projects: Project[] = [
  {
    id: 'mr-robo',
    name: 'Mr. Robo',
    kicker: 'SaaS',
    tagline: 'Sustainability data you can verify.',
    cta: 'Open dashboard',
    from: '#0d3b2e',
    to: '#79e9b4',
    accent: '#c7ffe4',
    label: 'Open dashboard',
    tech: ['nextdotjs', 'nestjs', 'react'],
    photo: '/phones/mr-robo.jpg',
  },
  {
    id: 'koinpro',
    name: 'KoinPro',
    kicker: 'Crypto',
    tagline: 'Leverage, live ticks, no lag.',
    cta: 'Start trading',
    from: '#2a0b0e',
    to: '#ff5f74',
    accent: '#ffd0d6',
    label: 'Start trading',
    tech: ['nextdotjs', 'socketdotio', 'ethereum'],
    photo: '/phones/koinpro.jpg',
  },
  {
    id: 'pickara',
    name: 'Pickara',
    kicker: 'Hospitality',
    tagline: 'Rooms and tables, booked.',
    cta: 'Book a stay',
    from: '#1a1207',
    to: '#d8a464',
    accent: '#ffe6bf',
    label: 'Book a stay',
    tech: ['nodedotjs', 'postgresql', 'mongodb'],
    photo: '/phones/pickara.jpg',
  },
  {
    id: 'livewire',
    name: 'Livewire',
    kicker: 'Realtime',
    tagline: 'Calls and streams without lag.',
    cta: 'Join a room',
    from: '#1a1038',
    to: '#8b7bff',
    accent: '#ded8ff',
    label: 'Join a room',
    tech: ['socketdotio', 'redis', 'vuedotjs'],
    photo: '/phones/livewire.jpg',
  },
  {
    id: 'qc-flow',
    name: 'QC Flow',
    kicker: 'Automation',
    tagline: 'Quality checks on a queue.',
    cta: 'Run checks',
    from: '#0b1420',
    to: '#5ea8ff',
    accent: '#d3e6ff',
    label: 'Run checks',
    tech: ['typescript', 'graphql', 'gitlab'],
    photo: '/phones/qc-flow.jpg',
  },
]

export const details: Detail[] = [
  {
    id: 'mr-robo',
    index: '01',
    meta: 'SaaS · Next.js, NestJS, 2023—2026',
    name: 'Mr. Robo',
    copy:
      'An enterprise platform that checks sustainability data on a blockchain. I led 20 engineers and moved the frontend to micro-frontends, so pages load 40% faster while 100k+ datasets stay searchable. The API layer is NestJS microservices on AWS.',
    challenge: 'Keep a 100k-row dataset fast when twenty engineers ship every day.',
    stats: [
      { value: '40%', label: 'faster loads' },
      { value: '100k+', label: 'datasets' },
      { value: '20', label: 'engineers led' },
    ],
    mock: 'dashboard',
    dark: true,
    flip: false,
    tech: ['react', 'nextdotjs', 'nestjs', 'mongodb'],
  },
  {
    id: 'koinpro',
    index: '02',
    meta: 'Fintech · NestJS, Socket.io, 2022—2023',
    name: 'KoinPro',
    copy:
      'A leveraged crypto exchange. The trading system runs on Next.js and NestJS, with Ethereum token APIs on the side. Socket.io and MongoDB change streams push every tick, so the dashboard never shows a stale price.',
    challenge: 'Show live prices to traders without one stale tick.',
    stats: [
      { value: '25%', label: 'more engagement' },
      { value: '40%', label: 'faster validation' },
      { value: '50%', label: 'less sync delay' },
    ],
    mock: 'trade',
    dark: false,
    flip: true,
    tech: ['nextdotjs', 'nestjs', 'socketdotio', 'ethereum'],
  },
  {
    id: 'pickara',
    index: '03',
    meta: 'Hospitality · Node.js, PostgreSQL, 2019—2021',
    name: 'Pickara',
    copy:
      'A hotel and reservation platform. I built the backend flows for availability, bookings, cancellations, payment status and admin reports, plus time slots for tables and meeting rooms. One API serves all three booking types.',
    challenge: 'One booking flow for rooms, tables and meeting rooms.',
    stats: [
      { value: '3', label: 'booking types' },
      { value: '1', label: 'shared API' },
      { value: '2019', label: 'shipped' },
    ],
    mock: 'booking',
    dark: false,
    flip: false,
    tech: ['nodedotjs', 'typescript', 'postgresql', 'mysql'],
  },
]

export const message =
  'While I may not have a portfolio of pretty pixels, I have seven years of services in production. I am not afraid of hard problems, and I am confident that my curiosity would make me a useful part of your team.'
