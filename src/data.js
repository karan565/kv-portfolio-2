/* =====================================================================
   PORTFOLIO DATA — the ONLY file you need to edit to change content.
   Every component imports its content from here.

   HOW TO USE
   • Add an object to an array  -> it appears on the page.
   • Reorder objects in an array -> the page order changes.
   • Reorder / remove entries in `sections` -> page sections + navbar change.
   • Optional fields can simply be left out.

   IMAGES
   Put image files inside the /public folder and write the path starting
   with "/" (no "public" in it). Example:
       public/images/projects/pricetracker.png  ->  "/images/projects/pricetracker.png"
   A missing / empty image never breaks the page (a fallback is shown).
   ===================================================================== */

/* ---------------- Basic profile ---------------- */
export const profile = {
  pageTitle: 'Karan Vaghela | Portfolio',
  favicon: '/icons/favicon-black-2.ico', // put the file in public/icons/
  name: 'Karan Vaghela',

  // Navbar logo. Leave `logo` empty to show `logoText` as plain text instead.
  logo: '', // e.g. '/images/logo/kv-logo-1.png'
  logoText: 'Karan',

  hero: {
    greeting: "Hi, I'm",
    firstName: 'Karan',
    // Each string is one line on large screens.
    tagline: [
      'Full Stack Engineer with a backend focus,',
      'building scalable, cloud-native systems.',
    ],
    image: '/images/personal/image.png', // e.g. '/images/personal/karan.png' (transparent PNG looks best). Empty = hidden.
  },

  resumeUrl:
    'https://drive.google.com/uc?export=download&id=13C6cOkP_H_V8QRd56RfgRMBffT7PKG-A',
};

/* ---------------- Page sections: ORDER + NAVBAR ----------------
   id   : one of  about | tech | projects | work | education | contact
   nav  : text shown in the navbar. Leave out to hide it from the navbar.
   Remove a line to remove the whole section.                              */
export const sections = [
  { id: 'about', nav: 'About' },
  { id: 'tech' },
  { id: 'projects', nav: 'Projects' },
  { id: 'work', nav: 'Experience' },
  { id: 'education', nav: 'Education' },
  { id: 'contact', nav: 'Contact' },
];

/* ---------------- Section headings & intro text ---------------- */
export const copy = {
  tech: { subTitle: 'Expertise', title: 'Tech Stack.' },
  projects: {
    subTitle: 'Selected Work',
    title: 'Projects.',
    text: '', //'A selection of projects, with a short summary of each and links to the source code, live demos and related material. Select a card to see its details.',
  },
  work: { subTitle: 'Career', title: 'Experience.' },
  education: { subTitle: 'Academic Background', title: 'Education.' },
  resumeButton: 'Resume',
};

export const navLinks = sections
  .filter((s) => s.nav)
  .map((s) => ({ id: s.id, title: s.nav }));

/* ---------------- About ---------------- */
export const about = {
  subTitle: 'About',
  title: 'Overview.',
  text: 'I am a Full Stack Engineer with a strong backend focus, specialising in scalable serverless systems built with Node.js, NestJS, React and AWS. At MKS Digitech, I develop enterprise application features and the infrastructure behind real-time communication. I enjoy turning slow, manual or fragile workflows into fast, reliable and well-tested software.',
};

export const services = [
  { title: 'Backend Developer', icon: '/images/services/backend.png' },
  { title: 'Frontend Developer', icon: '/images/services/frontend.png' },
  { title: 'Cloud & Serverless', icon: '/images/services/prototyping.png' },
];

/* ---------------- Technologies (3D balls) ----------------
   icon is optional: with no icon, a ball with the tech name on it is drawn.
   Keep this list to ~14-16 items (browsers limit simultaneous WebGL canvases).
   Full, unlimited list goes in `skills` below.                               */
export const technologies = [
  { name: 'JavaScript', icon: '/images/tech/javascript.png' },
  { name: 'TypeScript', icon: '/images/tech/typescript.png' },
  { name: 'React JS', icon: '/images/tech/reactjs.png' },
  { name: 'Node JS', icon: '/images/tech/nodejs.png' },
  { name: 'NestJS', icon: '/images/tech/nestjs.png' },
  { name: 'Python', icon: '/images/tech/python.png' },
  { name: 'PostgreSQL', icon: '/images/tech/postgresql.png' },
  { name: 'MongoDB', icon: '/images/tech/mongodb.png' },
  { name: 'DynamoDB', icon: '/images/tech/dynamodb.png' },
  { name: 'AWS', icon: '/images/tech/aws.png' },
  { name: 'GraphQL', icon: '/images/tech/graphql.png' },
  { name: 'Git', icon: '/images/tech/git.png' },
  { name: 'HTML 5', icon: '/images/tech/html.png' },
  { name: 'CSS 3', icon: '/images/tech/css.png' },
];

/* Grouped list shown under the balls. Set to [] to hide it. */
export const skills = [
  { title: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'C++', 'SQL'] },
  {
    title: 'Backend & Frameworks',
    items: ['Node.js', 'Express.js', 'NestJS', 'Flask', 'Django', 'GraphQL'],
  },
  { title: 'Frontend', items: ['React', 'HTML/CSS'] },
  { title: 'Databases', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQLite', 'DynamoDB'] },
  {
    title: 'AWS Services',
    items: ['Lambda', 'AppSync', 'Cognito', 'DynamoDB', 'S3', 'SES', 'Amplify'],
  },
  { title: 'Tools', items: ['Git/GitHub', 'Postman', 'VS Code', 'DBeaver'] },
];

/* ---------------- Projects ----------------
   name, description : text
   tags              : small labels, e.g. ['django', 'sqlite']
   images            : list of image paths. First one is the cover; extra ones
                       show as thumbnails you can click. ('image' also works.)
   repo              : GitHub link -> GitHub button            (optional)
   demo              : live link   -> LIVE DEMO button          (optional)
   links             : any extra buttons [{ label, url }]       (optional)    */
export const projects = [
  {
    name: 'PriceTracker',
    description:
      'A real-time Amazon price tracking tool that lets users register products and receive SMS and Email alerts when prices drop below set thresholds.',
    tags: ['django', 'sqlite3', 'python', 'web scraping'],
    images: ['/images/projects/pt1.png', '/images/projects/pt2.png', '/images/projects/pt3.png', '/images/projects/pt4.png'], // e.g. ['/images/projects/pricetracker-1.png', '/images/projects/pricetracker-2.png']
    repo: 'https://github.com/karan565/PriceTracker',
    demo: '',
    links: [],
  },
  {
    name: 'GharMandal',
    description: `GharMandal is a multi-tenant web app that helps apartment societies collect maintenance, verify UPI payments automatically, issue PDF receipts and keep a transparent ledger. Residents pay by UPI QR, the system checks the payment, marks the bill paid and emails the receipt, and the committee sees collections, expenses and the available fund in one place, without WhatsApp groups and spreadsheets.`,
    tags: ['react', 'nodejs', 'mui', 'express', 'prisma', 'postgresql'],
    images: ['/images/projects/gm1.png',
      '/images/projects/gm2.png',
      '/images/projects/gm3.png',
      '/images/projects/gm4.png',
      '/images/projects/gm5.png',
      '/images/projects/gm6.png',
      '/images/projects/gm7.png',
      '/images/projects/gm8.png',
      '/images/projects/gm9.png',
    ],
    repo: 'https://github.com/karan565/<your-repo-name>',
    demo: 'https://society-management-dsm.pages.dev',
    links: [],
  },
  {
    name: 'The Student Care',
    description:
      'A web app designed for university purposes to enhance connectivity between admin, students, and faculty, overcoming barriers reported by the university.',
    tags: ['django', 'sqlite3'],
    images: [],
    repo: 'https://github.com/karan565/TheStudentCare',
    demo: '',
    links: [],
  },
];

/* ---------------- Work experience (newest first) ----------------
   icon   : company logo path (optional — initials are shown if empty)
   iconBg : circle colour behind the logo/initials
   tech   : small chips
   points : bullets. A bullet is a string, or { text, links: [{label,url}] }  */
export const experiences = [
  {
    title: 'SDE-1',
    company_name: 'MKS Digitech',
    icon: '/images/company/mks-logo-2.png', // e.g. '/images/company/mks.png'
    iconBg: '#333333',
    date: 'May 2026 - Present',
    location: 'Ahmedabad, Gujarat',
    tech: ['React.js', 'NestJS', 'Node.js', 'PostgreSQL', 'TypeScript'],
    points: [
      'Developed the UI and backend integration for SOAP-based NIC E-mahabhumi APIs to programmatically fetch 7/12 and 8A land records via multi-step inputs, redesigning legacy webhook architecture to reduce processing time from 1.5 minutes to just 3 seconds.',
      'Engineered an end-to-end user onboarding and document verification pipeline using Decentro APIs and DigiLocker authentication, optimizing full-stack architecture (UI, DB, AWS S3) to securely retrieve KYC details (PAN/Aadhaar) and slash fetch latency from 60 seconds to 2.5 seconds.',
      'Built a comprehensive omnichannel lead generation system aggregating cross-platform inputs (Web, App, WhatsApp, Meta Ads), featuring an automated round-robin backend distribution engine, eliminating manual lead allocation and freeing up sales team time.',
      'Collaborated with the engineering team to build an internal enterprise messaging and task-management system using React.js and NestJS.',
      'Wrote optimised PostgreSQL stored procedures that deliver 242 product KPIs (DAU/MAU, feature adoption, cohorts) with fast, consolidated queries.',
      'Diagnosed and resolved complex defects across frontend components and backend logic, improving overall application stability.',
      'Contributed to the integration and testing of real-time communication modules, including voice and video calling.',
    ],
  },
  {
    title: 'Engineer - Level 1',
    company_name: 'York IE',
    icon: '/images/company/yorkie-logo.png',
    iconBg: '#333333',
    date: 'Jan 2025 - Feb 2026',
    location: 'Ahmedabad, Gujarat',
    tech: ['Node.js', 'React', 'NestJS', 'AWS Lambda', 'AppSync', 'DynamoDB', 'Cognito'],
    points: [
      {
        text: 'Built RBAC with AWS Cognito, AppSync, and Lambda using pre-token generation triggers in Node.js to enforce role-based access and improve data security.',
        links: [
          { label: 'Source Code', url: 'https://github.com/karan565/AWS_Rbac_Implementation_3' },
        ],
      },
      {
        text: 'Developed a full-stack ToDo app with React + Tailwind frontend and serverless backend using Amplify, AppSync, Lambda, and DynamoDB. Integrated Cognito authentication, real-time todo management, and S3 image uploads.',
        links: [{ label: 'Demo', url: 'https://main.dl2fl40z4149z.amplifyapp.com/' }],
      },
      'Enhanced the "Consignment Closet" inventory module by redesigning the DynamoDB schema, implementing backend logic with Lambda and AppSync, and optimizing queries for performance.',
      'Designed and implemented an in-app and email notification system integrated with AWS Lambda, SES, and AppSync, enabling real-time delivery of project and HR updates.',
      'Integrated Google Calendar OAuth2 for meeting synchronization. Implemented Slack automation with N8N webhooks for real-time project allocation notifications.',
      'Developed AI-powered features using OpenAI API including automated timesheet summary generation, kudos content creation, and employee introduction system, reducing manual effort by 70%.',
      'Built secure RESTful public APIs with API key authentication for external integrations and implemented AWS S3 presigned URL service for secure file access.',
      'Migrated backend to NestJS v2 architecture with TypeORM, modernized Lambda functions to Node.js v22 and AWS SDK v3, and resolved critical bugs across timesheet, MBO, and hiring modules.',
    ],
  },
  {
    title: 'Software Engineer - Intern',
    company_name: 'Pulpit Mobility',
    icon: 'images/company/pulpit-logo.png',
    iconBg: '#333333',
    date: 'Jul 2024 - Dec 2024',
    location: 'Ahmedabad, Gujarat',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'React'],
    points: [
      {
        text: 'Created RESTful APIs for an e-commerce app in Node.js, Express.js, MongoDB with JWT-based authentication.',
        links: [{ label: 'Source Code', url: 'https://github.com/karan565/ecommerce-backend' }],
      },
      'Gained hands-on experience with React.js and a working foundation in AWS services and cloud concepts.',
    ],
  },
  {
    title: 'Backend Engineer - Intern',
    company_name: 'Equality Healthcare (eVitalRx)',
    icon: 'images/company/evital-logo.png',
    iconBg: '#333333',
    date: 'Jan 2024 - Apr 2024',
    location: 'Ahmedabad, Gujarat',
    tech: ['Python', 'Flask', 'PostgreSQL', 'PyPDF2', 'JWT'],
    points: [
      'Built backend features with Python, PyPDF2 and regex to automatically extract key data from PDF invoices, reducing manual effort.',
      'Built a report generation module from scratch, designing the database schema and implementing custom reporting features with cron jobs for automatic email dispatch.',
      'Created APIs for an e-commerce app using Flask framework and PostgreSQL with JWT-based authentication.',
    ],
  },
];

/* ---------------- Education (newest first) ---------------- */
export const education = [
  {
    title: 'Master of Science in Information Technology',
    institute: 'DA-IICT',
    icon: 'images/logo/daiict-logo.png', // optional logo path
    iconBg: '#333333',
    date: 'Jul 2022 - May 2024',
    location: 'Gandhinagar, Gujarat',
    note: 'CGPA: 6.75 / 10',
  },
  {
    title: 'Bachelor in Computer Application',
    institute: 'Gujarat University',
    icon: 'images/logo/gu-logo.png', // optional logo path
    iconBg: '#333333',
    date: 'Jul 2019 - May 2022',
    location: 'Ahmedabad, Gujarat',
    note: 'CGPA: 7.7 / 10',
  },
];

/* ---------------- Contact ----------------
   Contact form uses EmailJS (emailjs.com). Fill serviceId / templateId /
   publicKey to make the form send email. Until then, the form opens the
   visitor's mail app addressed to `email` instead.                         */
export const contact = {
  subTitle: 'Contact',
  title: 'Contact.',
  email: 'karanvaghela565@gmail.com',
  emailjs: {
    serviceId: '',
    templateId: '',
    publicKey: '',
  },
  // Shown beside the form, in this order.
  links: [
    { label: 'Email', value: 'karanvaghela565@gmail.com', url: 'mailto:karanvaghela565@gmail.com' },
    { label: 'GitHub', value: 'github.com/karan565', url: 'https://github.com/karan565' },
    {
      label: 'LinkedIn',
      value: 'karan-vaghela',
      url: 'https://www.linkedin.com/in/karan-vaghela-077b8a23b/',
    },
    { label: 'Phone', value: '+91 9558441976', url: 'tel:+919558441976' },
  ],
};
