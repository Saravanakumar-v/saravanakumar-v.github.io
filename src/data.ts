// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Saravana Kumar V',
  role: 'Full Stack Software Engineer · React, TypeScript, Node.js',
  intro:
    'I build stock trading web apps and trading APIs at SAMCO Securities in Chennai, and have been doing it for about three and a half years. I like clear, fast interfaces and code the next person can read.',
  location: 'Chennai, India',
  email: 'saravanakumar.cs23@gmail.com',
  linkedin: 'https://www.linkedin.com/in/saravanakumar19/',
  github: 'https://github.com/Saravanakumar-v',
  openTo: 'I’m open to Full Stack, React and MERN roles in Chennai, Bengaluru or remote. The quickest way to reach me is email.',
}

export type Milestone = { year: number; month: number; title: string; sub: string; level: number }

// month is 0-based (0 = Jan). level is the step height on the career chart.
export const milestones: Milestone[] = [
  { year: 2023, month: 1, title: 'Software Intern', sub: 'Event Calendar, Angular 10', level: 1 },
  { year: 2023, month: 6, title: 'Software Trainee', sub: 'Samco 3.0 frontend, React', level: 2.4 },
  { year: 2024, month: 6, title: 'Software Engineer', sub: 'Samco 3.0 + Trade API', level: 3.9 },
]

export type Job = { when: string; where: string; title: string; summary?: string; points: string[] }

export const jobs: Job[] = [
  {
    when: 'Jul 2024 – Present',
    where: 'SAMCO Securities Limited · Guindy, Chennai',
    title: 'Software Engineer',
    summary: 'Building Samco’s real-time stock trading web platform (Samco 3.0) and its trading REST APIs (Samco Trade API).',
    points: [
      'Build and ship features for the Samco 3.0 trading platform in React and TypeScript.',
      'Integrated GraphQL and REST through Apollo Client, cutting API payloads by 25% and, with cross-functional teams, feature delivery time by 20%.',
      'Built live market data updates over WebSockets.',
      'Prototyped drag-and-drop interfaces and interactive financial charts on live market data, approved for the production roadmap.',
      'Built trading APIs in Node.js, Express and MongoDB for trade data, market data and portfolios, secured with JWT.',
    ],
  },
  {
    when: 'Jul 2023 – Jul 2024',
    where: 'SAMCO Securities Limited · Guindy, Chennai',
    title: 'Software Trainee',
    points: [
      'Built responsive, reusable React and TypeScript components for the Samco 3.0 trading web app.',
      'Integrated GraphQL and REST APIs through Apollo Client for market, order and portfolio data.',
      'Managed state with Context API and custom hooks, reducing bugs by 20%.',
      'Turned Figma designs into responsive, cross-browser UIs.',
    ],
  },
  {
    when: 'Feb 2023 – Apr 2023',
    where: 'SAMCO Securities Limited · Guindy, Chennai',
    title: 'Software Intern',
    points: [
      'Built the Event Calendar feature in Angular 10 and Bootstrap, showing record dates, ex-dates, offer windows and payment dates for dividends, bonuses, splits, rights issues and buybacks.',
    ],
  },
]

export type Project = { name: string; meta: string; text: string; tags: string[]; link?: { href: string; label: string } }

export const projects: Project[] = [
  {
    name: 'Samco 3.0 Trading Web App',
    meta: 'SAMCO · Jul 2023 – Present',
    text: 'A stock trading platform where users watch live markets, analyse stocks, manage portfolios and place trades.',
    tags: ['React', 'TypeScript', 'Apollo Client', 'GraphQL', 'WebSockets', 'Context API'],
    link: { href: 'https://web.samco.in/', label: 'web.samco.in' },
  },
  {
    name: 'Samco Trade API',
    meta: 'SAMCO · Trading REST APIs',
    text: 'REST APIs for live trade information, market data processing and portfolio management, joining internal and third-party financial services with secure, well-handled errors.',
    tags: ['Node.js', 'Express', 'MongoDB', 'REST', 'JWT', 'Postman'],
  },
  {
    name: 'Event Calendar',
    meta: 'SAMCO · Feb – Apr 2023',
    text: 'One place to track upcoming and ongoing corporate actions: record dates, ex-dates, offer windows and payment dates for dividends, bonus issues and more.',
    tags: ['Angular 10', 'Bootstrap', 'REST'],
  },
  {
    name: 'Music Recommendation System',
    meta: 'College project · Apr – Jul 2022',
    text: 'A content-based recommender that groups songs with K-means clustering, behind a responsive web interface.',
    tags: ['Python', 'Flask', 'K-means', 'JavaScript', 'HTML', 'CSS'],
  },
]

export const skills: [string, string[]][] = [
  ['Frontend', ['React.js', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'Next.js', 'Tailwind CSS', 'Material UI']],
  ['Data & real-time', ['GraphQL', 'Apollo Client', 'WebSockets', 'REST APIs', 'Context API']],
  ['Backend', ['Node.js', 'Express.js', 'MongoDB', 'JWT authentication']],
  ['Quality & tools', ['Jest', 'React Testing Library', 'Git', 'Docker', 'Postman']],
]

export const education = {
  degree: 'B.E. Computer Science and Engineering',
  school: 'Sri Venkateswara College of Engineering, Chennai · 2019 – 2023',
  certifications: 'Programming in Java (NPTEL) · Programming for Everybody, Python (Coursera)',
}
