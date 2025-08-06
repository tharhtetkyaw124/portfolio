import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Download,
  ChevronRight,
  X,
  Menu,
  Sun,
  Moon,
  Briefcase,
  Code,
  Server,
  ArrowLeft,
  Rss,
  Cpu,
  GitBranch,
  ShieldCheck,
  GraduationCap,
  Building,
  Award,
  PlusCircle,
  MinusCircle,
  ArrowDown,
  Quote,
} from 'lucide-react';
import emailjs from '@emailjs/browser';
// Note: For a real project, you would install firebase: npm install firebase
import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js';
import {
  getFirestore,
  collection,
  getDocs,
  query,
  orderBy,
  where,
  limit,
} from 'https://www.gstatic.com/firebasejs/9.15.0/firebase-firestore.js';
//testg
// --- FIREBASE CONFIGURATION ---
// IMPORTANT: Replace this with your actual Firebase project configuration!
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// --- MARKDOWN PARSER ---
const parseMarkdown = (markdown) => {
  if (window.marked) {
    return { __html: window.marked.parse(markdown || '') };
  }
  return { __html: (markdown || '').replace(/\n/g, '<br/>') }; // Basic fallback
};

// --- ANIMATION VARIANTS ---
const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -50 },
  show: { opacity: 1, x: 0 },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 50 },
  show: { opacity: 1, x: 0 },
};

const zoomIn = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};

// --- MOCK DATA ---
const personalInfo = {
  name: 'Alex Doe',
  titles: [
    'IT Infrastructure Specialist',
    'Full-Stack Developer',
    'DevOps Enthusiast',
    'Automation Expert',
  ],
  email: 'alex.doe@example.com',
  phone: '+1 (555) 123-4567',
  location: 'San Francisco, CA',
  resumeUrl: '#',
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
  },
};
const aboutMe = {
  story:
    'With a foundation in robust IT infrastructure and a passion for elegant software solutions, I bridge the gap between hardware and code. My journey began in the world of Linux servers, virtualization, and enterprise storage, where I mastered the art of building resilient and scalable systems. Driven by a desire to automate and innovate, I transitioned into software development, embracing technologies like Python and JavaScript. Today, I leverage my dual expertise to build, deploy, and maintain full-stack applications, creating seamless experiences from the server to the screen.',
  timeline: [
    {
      year: '2016',
      title: 'Started IT Career',
      description: 'Began journey as a Jr. Systems Administrator.',
    },
    {
      year: '2018',
      title: 'RHCSA Certified',
      description:
        'Earned the Red Hat Certified System Administrator certification.',
    },
    {
      year: '2020',
      title: 'First Python Script',
      description:
        'Wrote my first automation script, sparking a passion for coding.',
    },
    {
      year: '2022',
      title: 'Full-Stack Transition',
      description:
        'Started developing full-stack applications with React and Node.js.',
    },
  ],
  tools: [
    { name: 'Linux', icon: <Server className='w-8 h-8' /> },
    { name: 'VMware', icon: <Cpu className='w-8 h-8' /> },
    { name: 'Git', icon: <GitBranch className='w-8 h-8' /> },
    { name: 'Docker', icon: <Briefcase className='w-8 h-8' /> },
    { name: 'Bash', icon: <Code className='w-8 h-8' /> },
    { name: 'Python', icon: <Code className='w-8 h-8' /> },
  ],
};
const education = [
  {
    institution: 'University of California, Berkeley',
    logo: 'https://placehold.co/100x100/e2e8f0/475569?text=UCB',
    degree: 'Bachelor of Science in Computer Science',
    duration: 'Aug 2012 - May 2016',
    description:
      'Focused on algorithms, data structures, and systems programming, laying the groundwork for a career in technology.',
    details: [
      'GPA: 3.8/4.0',
      "Dean's List (2015, 2016)",
      'Relevant Coursework: Operating Systems, Database Design, Artificial Intelligence.',
    ],
    transcriptUrl: '#',
  },
  {
    institution: 'Online Learning Platforms',
    logo: 'https://placehold.co/100x100/e2e8f0/475569?text=Certs',
    degree: 'Continuing Education & Certifications',
    duration: '2016 - Present',
    description:
      'Continuously updating skills through certified courses on platforms like Coursera, Udemy, and A Cloud Guru.',
    details: [
      'Completed over 20 courses on topics ranging from cloud architecture to advanced React.',
      'Achieved multiple professional certifications listed below.',
    ],
  },
];
const workExperience = [
  {
    company: 'Innovatech Solutions',
    logo: 'https://placehold.co/100x100/1e293b/94a3b8?text=IS',
    title: 'Senior DevOps Engineer',
    category: 'Infrastructure',
    duration: 'Jun 2020 - Present',
    location: 'San Francisco, CA',
    responsibilities: [
      'Designed and managed scalable, resilient CI/CD pipelines for a suite of microservices, reducing deployment times by 40%.',
      'Automated cloud infrastructure provisioning and management on AWS using Terraform and Ansible.',
      'Implemented a containerization strategy using Docker and Kubernetes, improving application portability and developer workflow.',
    ],
    tech: [
      'AWS',
      'Kubernetes',
      'Docker',
      'Terraform',
      'Ansible',
      'Python',
      'GitLab CI',
    ],
  },
  {
    company: 'DataCorp',
    logo: 'https://placehold.co/100x100/1e293b/94a3b8?text=DC',
    title: 'Full-Stack Developer',
    category: 'Development',
    duration: 'Jul 2018 - Jun 2020',
    location: 'Palo Alto, CA',
    responsibilities: [
      'Developed and maintained a customer-facing analytics dashboard using React, Redux, and D3.js.',
      'Built RESTful APIs with Node.js and Express, connecting to a PostgreSQL database.',
      'Collaborated with the infrastructure team to deploy applications, sparking an interest in DevOps practices.',
    ],
    tech: ['React', 'Node.js', 'PostgreSQL', 'JavaScript', 'D3.js', 'Heroku'],
  },
  {
    company: 'State University IT',
    logo: 'https://placehold.co/100x100/1e293b/94a3b8?text=SU',
    title: 'Systems Administrator',
    category: 'Infrastructure',
    duration: 'May 2016 - Jul 2018',
    location: 'Berkeley, CA',
    responsibilities: [
      'Managed a fleet of 200+ Linux (CentOS, Ubuntu) servers in a virtualized VMware environment.',
      'Handled user administration, system backups, and security patching.',
      'Wrote Bash scripts to automate routine maintenance tasks, saving an estimated 10 hours per week.',
    ],
    tech: ['Linux', 'VMware vSphere', 'Bash', 'NFS', 'Active Directory'],
  },
];
const testimonials = [
  {
    name: 'Jane Smith',
    role: 'Project Manager, Innovatech',
    photo: 'https://placehold.co/100x100/e2e8f0/475569?text=JS',
    message:
      'Alex is a rare talent who deeply understands both infrastructure and application development. His ability to bridge that gap was instrumental in the success of our flagship project. He is a master of automation and a true team player.',
  },
  {
    name: 'Michael Chen',
    role: 'Lead Software Engineer, DataCorp',
    photo: 'https://placehold.co/100x100/e2e8f0/475569?text=MC',
    message:
      'Working with Alex was a fantastic experience. His code is clean, well-documented, and highly performant. He has a keen eye for detail and a proactive approach to problem-solving that makes him an invaluable asset to any development team.',
  },
  {
    name: 'Dr. Emily White',
    role: 'Professor, UC Berkeley',
    photo: 'https://placehold.co/100x100/e2e8f0/475569?text=EW',
    message:
      'Alex was one of the brightest students in my advanced systems course. His curiosity and passion for technology were evident from day one. I am not surprised to see the incredible career he has built for himself.',
  },
];
const skills = {
  infrastructure: [
    { name: 'Linux Administration', level: 95 },
    { name: 'Shell Scripting (Bash)', level: 90 },
    { name: 'Virtualization (VMware)', level: 85 },
    { name: 'Cloud (AWS)', level: 80 },
    { name: 'Storage & Backup', level: 88 },
    { name: 'Networking', level: 75 },
  ],
  programming: [
    { name: 'JavaScript (ES6+)', level: 90 },
    { name: 'React.js', level: 92 },
    { name: 'Node.js & Express', level: 85 },
    { name: 'Python', level: 88 },
    { name: 'API Integration', level: 95 },
    { name: 'Databases (SQL/NoSQL)', level: 80 },
  ],
};
const projects = [
  {
    id: 1,
    title: 'Automated Server Provisioner',
    category: 'Automation',
    image: 'https://placehold.co/600x400/1e293b/94a3b8?text=Infra-Auto',
    tech: ['Python', 'Ansible', 'VMware API'],
    description:
      'A CLI tool to automate the provisioning of virtual machines on VMware vSphere, configured with base Linux templates and security hardening.',
    link: '#',
  },
  {
    id: 2,
    title: 'Cloud Cost Dashboard',
    category: 'Full-Stack',
    image: 'https://placehold.co/600x400/1e293b/94a3b8?text=Cloud-Dash',
    tech: ['React', 'Chart.js', 'Node.js', 'AWS SDK'],
    description:
      'A web dashboard that visualizes AWS cloud spending, pulling data from Cost Explorer API to provide insights and filter by service or tags.',
    link: '#',
  },
  {
    id: 3,
    title: 'CI/CD Pipeline for Web App',
    category: 'Infra',
    image: 'https://placehold.co/600x400/1e293b/94a3b8?text=CI/CD',
    tech: ['GitLab CI', 'Docker', 'Nginx'],
    description:
      'A complete CI/CD pipeline that automatically builds, tests, and deploys a containerized web application to a staging environment.',
    link: '#',
  },
];
const certifications = [
  {
    name: 'Red Hat Certified System Administrator (RHCSA)',
    year: '2018',
    issuer: 'Red Hat',
  },
  { name: 'CompTIA Security+', year: '2019', issuer: 'CompTIA' },
  {
    name: 'AWS Certified Solutions Architect - Associate',
    year: '2021',
    issuer: 'Amazon Web Services',
  },
  {
    name: 'Certified Kubernetes Administrator (CKA)',
    year: '2023',
    issuer: 'The Linux Foundation',
  },
];

// --- HELPER COMPONENTS ---
const Section = ({ id, children, className = '' }) => (
  <section
    id={id}
    className={`py-20 md:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden ${className}`}
  >
    {children}
  </section>
);
const SectionTitle = ({ children }) => (
  <motion.h2
    variants={fadeInUp}
    initial='hidden'
    whileInView='show'
    viewport={{ once: true, amount: 0.2 }}
    className='text-3xl md:text-4xl font-bold text-center mb-12 md:mb-16 text-slate-800 dark:text-slate-100'
  >
    {children}
  </motion.h2>
);
const AnimatedBlob = () => (
  <div className='absolute top-0 left-0 w-full h-full overflow-hidden z-0'>
    <div className='absolute w-[800px] h-[800px] bg-sky-300/30 dark:bg-sky-800/30 rounded-full -top-1/4 -left-1/4 animate-blob'></div>
    <div className='absolute w-[700px] h-[700px] bg-purple-300/30 dark:bg-purple-800/30 rounded-full -bottom-1/4 -right-1/4 animate-blob animation-delay-2000'></div>
    <div className='absolute w-[600px] h-[600px] bg-teal-300/30 dark:bg-teal-800/30 rounded-full bottom-1/4 left-1/4 animate-blob animation-delay-4000'></div>
  </div>
);
const Typewriter = ({ titles }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  useEffect(() => {
    if (subIndex === titles[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 1500);
      return;
    }
    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % titles.length);
      return;
    }
    const timeout = setTimeout(
      () => {
        setSubIndex((prev) => prev + (reverse ? -1 : 1));
      },
      reverse ? 75 : 150
    );
    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, titles]);
  return (
    <span className='inline-block bg-clip-text text-transparent bg-gradient-to-r from-sky-500 to-purple-500 min-h-[3rem] md:min-h-[4rem]'>
      {`${titles[index].substring(0, subIndex)}`}
      <span className='animate-pulse'>|</span>
    </span>
  );
};
const SkillBar = ({ name, level }) => (
  <motion.div variants={fadeInUp} className='mb-4'>
    <div className='flex justify-between mb-1'>
      <span className='text-base font-medium text-slate-700 dark:text-slate-300'>
        {name}
      </span>
      <span className='text-sm font-medium text-sky-700 dark:text-sky-400'>
        {level}%
      </span>
    </div>
    <div className='w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5'>
      <motion.div
        className='bg-gradient-to-r from-sky-500 to-purple-500 h-2.5 rounded-full'
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      />
    </div>
  </motion.div>
);
const ProjectCard = ({ project, onClick }) => (
  <motion.div
    className='rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-700 cursor-pointer'
    onClick={() => onClick(project)}
    layoutId={`card-container-${project.id}`}
    whileHover={{ y: -5 }}
  >
    <div className='overflow-hidden'>
      <motion.img
        src={project.image}
        alt={project.title}
        className='w-full h-48 object-cover'
        layoutId={`card-image-${project.id}`}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src =
            'https://placehold.co/600x400/1e293b/94a3b8?text=Image+Error';
        }}
      />
    </div>
    <div className='p-6'>
      <motion.h3
        className='text-xl font-bold mb-2 text-slate-800 dark:text-slate-100'
        layoutId={`card-title-${project.id}`}
      >
        {project.title}
      </motion.h3>
      <motion.p
        className='text-sm text-sky-600 dark:text-sky-400 font-semibold'
        layoutId={`card-category-${project.id}`}
      >
        {project.category}
      </motion.p>
    </div>
  </motion.div>
);
const ProjectModal = ({ project, onClose }) => (
  <motion.div
    className='fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4'
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
  >
    <motion.div
      className='bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden max-w-2xl w-full max-h-[90vh] flex flex-col'
      layoutId={`card-container-${project.id}`}
      onClick={(e) => e.stopPropagation()}
    >
      <div className='relative'>
        <motion.img
          src={project.image}
          alt={project.title}
          className='w-full h-64 object-cover'
          layoutId={`card-image-${project.id}`}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              'https://placehold.co/600x400/1e293b/94a3b8?text=Image+Error';
          }}
        />
        <button
          onClick={onClose}
          className='absolute top-4 right-4 bg-white/50 dark:bg-black/50 rounded-full p-2 hover:bg-white dark:hover:bg-black transition-colors'
        >
          <X className='w-5 h-5 text-slate-800 dark:text-slate-100' />
        </button>
      </div>
      <div className='p-6 sm:p-8 flex-grow overflow-y-auto'>
        <motion.h3
          className='text-3xl font-bold mb-2 text-slate-800 dark:text-slate-100'
          layoutId={`card-title-${project.id}`}
        >
          {project.title}
        </motion.h3>
        <motion.p
          className='text-md text-sky-600 dark:text-sky-400 font-semibold mb-4'
          layoutId={`card-category-${project.id}`}
        >
          {project.category}
        </motion.p>
        <p className='text-slate-600 dark:text-slate-300 mb-6'>
          {project.description}
        </p>
        <div className='mb-6'>
          <h4 className='text-lg font-semibold mb-3 text-slate-700 dark:text-slate-200'>
            Technologies Used:
          </h4>
          <div className='flex flex-wrap gap-2'>
            {project.tech.map((t) => (
              <span
                key={t}
                className='bg-sky-100 text-sky-800 text-sm font-medium px-2.5 py-0.5 rounded-full dark:bg-sky-900 dark:text-sky-300'
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        {project.link !== '#' && (
          <a
            href={project.link}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-sky-600 hover:bg-sky-700 transition-colors'
          >
            View Project <ChevronRight className='w-4 h-4 ml-2' />
          </a>
        )}
      </div>
    </motion.div>
  </motion.div>
);

// --- EDUCATION, EXPERIENCE & TESTIMONIALS COMPONENTS ---

const Education = () => {
  const [expanded, setExpanded] = useState(null);

  return (
    <Section id='education' className='bg-white dark:bg-slate-900/50'>
      <SectionTitle>Education</SectionTitle>
      <motion.div
        variants={staggerContainer}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, amount: 0.2 }}
        className='max-w-4xl mx-auto space-y-8'
      >
        {education.map((item, index) => (
          <motion.div
            key={index}
            variants={fadeInUp}
            className='bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg'
          >
            <div className='flex flex-col sm:flex-row items-start gap-6'>
              <img
                src={item.logo}
                alt={`${item.institution} logo`}
                className='w-16 h-16 rounded-full object-cover bg-slate-200 flex-shrink-0'
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    'https://placehold.co/100x100/e2e8f0/475569?text=Logo';
                }}
              />
              <div className='flex-grow'>
                <h3 className='font-bold text-xl text-slate-800 dark:text-slate-100'>
                  {item.institution}
                </h3>
                <h4 className='font-semibold text-sky-600 dark:text-sky-400 mb-1'>
                  {item.degree}
                </h4>
                <p className='text-sm text-slate-500 dark:text-slate-400 mb-3'>
                  {item.duration}
                </p>
                <p className='text-sm text-slate-600 dark:text-slate-300 mb-4'>
                  {item.description}
                </p>
                <button
                  onClick={() => setExpanded(expanded === index ? null : index)}
                  className='text-sm font-semibold text-sky-500 hover:text-sky-600 flex items-center gap-1'
                >
                  {expanded === index ? (
                    <MinusCircle className='w-4 h-4' />
                  ) : (
                    <PlusCircle className='w-4 h-4' />
                  )}
                  {expanded === index ? 'Show Less' : 'Show More'}
                </button>
                <AnimatePresence>
                  {expanded === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                      animate={{
                        opacity: 1,
                        height: 'auto',
                        marginTop: '1rem',
                      }}
                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                      className='overflow-hidden'
                    >
                      <ul className='list-disc list-inside space-y-1 text-sm text-slate-500 dark:text-slate-400'>
                        {item.details.map((detail, i) => (
                          <li key={i}>{detail}</li>
                        ))}
                      </ul>
                      {item.transcriptUrl && item.transcriptUrl !== '#' && (
                        <a
                          href={item.transcriptUrl}
                          download
                          className='inline-flex items-center mt-4 text-sm font-semibold text-sky-500 hover:underline'
                        >
                          <Download className='w-4 h-4 mr-1' /> Download
                          Transcript
                        </a>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};

const WorkExperience = () => {
  const [filter, setFilter] = useState('All');
  const filteredExperience =
    filter === 'All'
      ? workExperience
      : workExperience.filter((e) => e.category === filter);
  const categories = ['All', ...new Set(workExperience.map((e) => e.category))];

  const filterButtonClasses = (cat) =>
    `px-4 py-2 text-sm sm:text-base font-semibold rounded-full transition-all duration-300 ${
      filter === cat
        ? 'bg-sky-600 text-white shadow-md'
        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
    }`;

  return (
    <Section id='experience' className='bg-slate-100 dark:bg-slate-900'>
      <SectionTitle>Work Experience</SectionTitle>
      <div className='flex justify-center flex-wrap gap-2 sm:gap-4 mb-12'>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={filterButtonClasses(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <motion.div
        variants={staggerContainer}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, amount: 0.2 }}
        className='max-w-4xl mx-auto space-y-8'
      >
        <AnimatePresence>
          {filteredExperience.map((job) => (
            <motion.div
              key={`${filter}-${job.company}`}
              variants={fadeInUp}
              layout
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.5 }}
              className='bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg flex flex-col sm:flex-row items-start gap-6'
            >
              <img
                src={job.logo}
                alt={`${job.company} logo`}
                className='w-16 h-16 rounded-full object-cover bg-slate-200 flex-shrink-0'
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    'https://placehold.co/100x100/1e293b/94a3b8?text=Logo';
                }}
              />
              <div className='flex-grow'>
                <h3 className='font-bold text-xl text-slate-800 dark:text-slate-100'>
                  {job.title}
                </h3>
                <p className='font-semibold text-purple-600 dark:text-purple-400'>
                  {job.company}
                </p>
                <div className='text-sm text-slate-500 dark:text-slate-400 my-2 flex flex-wrap items-center gap-x-4 gap-y-1'>
                  <span>{job.duration}</span>
                  <span className='flex items-center gap-1'>
                    <MapPin className='w-3 h-3' />
                    {job.location}
                  </span>
                </div>
                <ul className='space-y-2 my-4'>
                  {job.responsibilities.map((resp, i) => (
                    <li
                      key={i}
                      className='flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300'
                    >
                      <ChevronRight className='w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0' />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
                <div className='flex flex-wrap gap-2'>
                  {job.tech.map((t) => (
                    <span
                      key={t}
                      className='bg-sky-100 text-sky-800 text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-slate-700 dark:text-sky-300'
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
};

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <Section id='testimonials' className='bg-slate-100 dark:bg-slate-900'>
      <SectionTitle>What Others Say</SectionTitle>
      <motion.div
        variants={fadeInUp}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, amount: 0.2 }}
        className='max-w-3xl mx-auto relative'
      >
        <div className='bg-white dark:bg-slate-800 p-8 rounded-lg shadow-xl text-center relative overflow-hidden'>
          <Quote className='absolute top-4 left-4 w-12 h-12 text-sky-100 dark:text-sky-900' />
          <AnimatePresence mode='wait'>
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={testimonials[currentIndex].photo}
                alt={testimonials[currentIndex].name}
                className='w-24 h-24 rounded-full mx-auto mb-4 border-4 border-sky-200 dark:border-sky-700'
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    'https://placehold.co/100x100/e2e8f0/475569?text=Photo';
                }}
              />
              <p className='text-lg italic text-slate-600 dark:text-slate-300 mb-4'>
                "{testimonials[currentIndex].message}"
              </p>
              <h4 className='font-bold text-lg text-slate-800 dark:text-slate-100'>
                {testimonials[currentIndex].name}
              </h4>
              <p className='text-sm text-slate-500 dark:text-slate-400'>
                {testimonials[currentIndex].role}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
        <button
          onClick={prevTestimonial}
          className='absolute top-1/2 -translate-y-1/2 -left-4 md:-left-12 bg-white dark:bg-slate-700 rounded-full p-2 shadow-md hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors'
        >
          <ChevronRight className='w-6 h-6 text-slate-600 dark:text-slate-200 transform rotate-180' />
        </button>
        <button
          onClick={nextTestimonial}
          className='absolute top-1/2 -translate-y-1/2 -right-4 md:-right-12 bg-white dark:bg-slate-700 rounded-full p-2 shadow-md hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors'
        >
          <ChevronRight className='w-6 h-6 text-slate-600 dark:text-slate-200' />
        </button>
      </motion.div>
    </Section>
  );
};

// --- BLOG COMPONENTS ---
const BlogSection = ({ posts, setView, loading }) => (
  <Section id='blog' className='bg-white dark:bg-slate-900/50'>
    {' '}
    <SectionTitle>From the Blog</SectionTitle>{' '}
    <motion.div
      variants={staggerContainer}
      initial='hidden'
      whileInView='show'
      viewport={{ once: true, amount: 0.2 }}
      className='max-w-6xl mx-auto grid md:grid-cols-3 gap-8'
    >
      {' '}
      {loading && !posts.length ? (
        <p className='text-center col-span-3 text-slate-500'>
          Loading posts...
        </p>
      ) : (
        posts.map((post) => (
          <motion.div
            variants={fadeInUp}
            key={post.slug}
            className='bg-white dark:bg-slate-800/50 rounded-lg shadow-lg overflow-hidden cursor-pointer group'
            onClick={() => setView({ page: 'post', slug: post.slug })}
            whileHover={{
              y: -5,
              shadow:
                '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
            }}
          >
            {' '}
            <div className='p-6'>
              {' '}
              <p className='text-sm text-slate-500 dark:text-slate-400 mb-2'>
                {post.createdAt &&
                  new Date(post.createdAt.seconds * 1000).toLocaleDateString()}
              </p>{' '}
              <h3 className='text-xl font-bold text-slate-800 dark:text-slate-100 mb-3 group-hover:text-sky-500 transition-colors'>
                {post.title}
              </h3>{' '}
              <p className='text-slate-600 dark:text-slate-300 text-sm leading-relaxed'>
                {post.summary}
              </p>{' '}
            </div>{' '}
          </motion.div>
        ))
      )}{' '}
    </motion.div>{' '}
    <motion.div
      variants={fadeInUp}
      initial='hidden'
      whileInView='show'
      viewport={{ once: true, amount: 0.2 }}
      className='text-center mt-12'
    >
      {' '}
      <button
        onClick={() => setView({ page: 'blog', slug: null })}
        className='inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-sky-600 hover:bg-sky-700 transition-transform transform hover:scale-105'
      >
        {' '}
        View All Posts <Rss className='w-4 h-4 ml-2' />{' '}
      </button>{' '}
    </motion.div>{' '}
  </Section>
);
const BlogList = ({ posts, setView }) => (
  <div className='min-h-screen bg-white dark:bg-slate-900/50 pt-24'>
    {' '}
    <Section id='blog-list'>
      {' '}
      <div className='flex items-center justify-between mb-12 max-w-4xl mx-auto'>
        {' '}
        <button
          onClick={() => setView({ page: 'home', slug: null })}
          className='flex items-center text-sky-600 dark:text-sky-400 hover:underline'
        >
          {' '}
          <ArrowLeft className='w-4 h-4 mr-2' /> Back to Portfolio{' '}
        </button>{' '}
        <h2 className='text-3xl md:text-4xl font-bold text-slate-800 dark:text-slate-100'>
          All Posts
        </h2>{' '}
        <div className='w-28'></div>{' '}
      </div>{' '}
      <div className='max-w-4xl mx-auto space-y-8'>
        {' '}
        {posts.map((post, index) => (
          <motion.div
            key={post.slug}
            className='bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md cursor-pointer group'
            onClick={() => setView({ page: 'post', slug: post.slug })}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
          >
            {' '}
            <p className='text-sm text-slate-500 dark:text-slate-400 mb-2'>
              {post.createdAt &&
                new Date(post.createdAt.seconds * 1000).toLocaleDateString()}
            </p>{' '}
            <h3 className='text-2xl font-bold text-slate-800 dark:text-slate-100 mb-3 group-hover:text-sky-500 transition-colors'>
              {post.title}
            </h3>{' '}
            <p className='text-slate-600 dark:text-slate-300'>{post.summary}</p>{' '}
          </motion.div>
        ))}{' '}
      </div>{' '}
    </Section>{' '}
  </div>
);
const BlogPost = ({ post, setView }) => (
  <div className='min-h-screen bg-white dark:bg-slate-900/50 pt-24'>
    {' '}
    <Section id='blog-post'>
      {' '}
      <div className='max-w-3xl mx-auto'>
        {' '}
        <button
          onClick={() => setView({ page: 'blog', slug: null })}
          className='flex items-center text-sky-600 dark:text-sky-400 hover:underline mb-8'
        >
          {' '}
          <ArrowLeft className='w-4 h-4 mr-2' /> Back to All Posts{' '}
        </button>{' '}
        <h1 className='text-4xl md:text-5xl font-extrabold text-slate-800 dark:text-slate-100 mb-4'>
          {post.title}
        </h1>{' '}
        <p className='text-slate-500 dark:text-slate-400 mb-8'>
          {post.createdAt &&
            new Date(post.createdAt.seconds * 1000).toLocaleDateString()}
        </p>{' '}
        <div
          className='prose prose-lg dark:prose-invert max-w-none prose-sky prose-p:text-slate-600 dark:prose-p:text-slate-300 prose-headings:text-slate-800 dark:prose-headings:text-slate-100 prose-a:text-sky-600 hover:prose-a:text-sky-700 dark:prose-a:text-sky-400'
          dangerouslySetInnerHTML={parseMarkdown(post.content)}
        />{' '}
      </div>{' '}
    </Section>{' '}
  </div>
);

// --- MAIN PAGE SECTIONS ---
const Header = ({ darkMode, setDarkMode, setView }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-20'>
          <a
            href='#'
            onClick={(e) => {
              e.preventDefault();
              setView({ page: 'home', slug: null });
            }}
            className='text-2xl font-bold text-slate-800 dark:text-slate-100'
          >
            {personalInfo.name.split(' ')[0]}
            <span className='text-sky-500'>.</span>
          </a>
          <div className='hidden md:flex items-center space-x-8'>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  if (link.name === 'Blog') {
                    setView({ page: 'blog', slug: null });
                  } else {
                    setView({ page: 'home', slug: null });
                    setTimeout(() => {
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }
                }}
                className='text-slate-600 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 transition-colors font-medium'
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className='flex items-center'>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className='p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors mr-4'
            >
              {darkMode ? (
                <Sun className='w-5 h-5' />
              ) : (
                <Moon className='w-5 h-5' />
              )}
            </button>
            <div className='md:hidden'>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className='p-2 rounded-md text-slate-600 dark:text-slate-300'
              >
                <Menu className='w-6 h-6' />
              </button>
            </div>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className='md:hidden bg-white dark:bg-slate-900 pb-4'
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  setIsOpen(false);
                  if (link.name === 'Blog') {
                    setView({ page: 'blog', slug: null });
                  } else {
                    setView({ page: 'home', slug: null });
                    setTimeout(() => {
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }
                }}
                className='block py-2 px-4 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
const Hero = () => (
  <section
    id='home'
    className='relative h-screen flex items-center justify-center text-center overflow-hidden bg-white dark:bg-slate-900/50'
  >
    <AnimatedBlob />
    <div className='relative z-10 p-4 flex flex-col items-center'>
      <motion.h1
        className='text-4xl sm:text-5xl md:text-7xl font-extrabold text-slate-800 dark:text-slate-100 mb-4'
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Hi, I'm {personalInfo.name}
      </motion.h1>
      <motion.h2
        className='text-xl sm:text-2xl md:text-3xl font-medium text-slate-700 dark:text-slate-300 mb-8'
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        A <Typewriter titles={personalInfo.titles} />
      </motion.h2>
      <motion.a
        href='#experience'
        onClick={(e) => {
          e.preventDefault();
          document
            .querySelector('#experience')
            ?.scrollIntoView({ behavior: 'smooth' });
        }}
        className='inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-sky-600 hover:bg-sky-700 transition-transform transform hover:scale-105'
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        View My Work <ArrowDown className='w-4 h-4 ml-2' />
      </motion.a>
    </div>
  </section>
);
const About = () => (
  <Section id='about' className='bg-slate-100 dark:bg-slate-900'>
    <SectionTitle>About Me</SectionTitle>
    <div className='max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center'>
      <motion.div
        variants={fadeInLeft}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, amount: 0.2 }}
      >
        <img
          src='https://placehold.co/600x600/1e293b/94a3b8?text=Illustration'
          alt='Abstract illustration'
          className='rounded-lg shadow-2xl w-full h-auto'
        />
      </motion.div>
      <motion.div
        variants={fadeInRight}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, amount: 0.2 }}
      >
        <p className='text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6'>
          {aboutMe.story}
        </p>
        <a
          href={personalInfo.resumeUrl}
          download
          className='inline-flex items-center justify-center px-6 py-3 border border-sky-600 text-base font-medium rounded-md text-sky-600 dark:text-sky-400 dark:border-sky-400 hover:bg-sky-50 dark:hover:bg-slate-800 transition-colors'
        >
          <Download className='w-5 h-5 mr-2' />
          Download CV
        </a>
      </motion.div>
    </div>
  </Section>
);
const Skills = () => {
  const [activeTab, setActiveTab] = useState('infra');
  const tabButtonClasses = (tabName) =>
    `px-6 py-2 text-lg font-semibold rounded-t-lg transition-colors duration-300 border-b-2 ${
      activeTab === tabName
        ? 'text-sky-600 dark:text-sky-400 border-sky-500'
        : 'text-slate-500 dark:text-slate-400 border-transparent hover:text-sky-500 hover:border-sky-500'
    }`;
  return (
    <Section id='skills' className='bg-white dark:bg-slate-900/50'>
      <SectionTitle>My Expertise</SectionTitle>
      <div className='max-w-4xl mx-auto'>
        <div className='border-b border-slate-200 dark:border-slate-700 mb-8 flex justify-center'>
          <button
            onClick={() => setActiveTab('infra')}
            className={tabButtonClasses('infra')}
          >
            <Server className='inline-block w-5 h-5 mr-2' /> Infrastructure
          </button>
          <button
            onClick={() => setActiveTab('prog')}
            className={tabButtonClasses('prog')}
          >
            <Code className='inline-block w-5 h-5 mr-2' /> Programming
          </button>
        </div>
        <AnimatePresence mode='wait'>
          <motion.div
            key={activeTab}
            variants={staggerContainer}
            initial='hidden'
            animate='show'
            className='grid md:grid-cols-2 gap-x-12 gap-y-8'
          >
            {(activeTab === 'infra'
              ? skills.infrastructure
              : skills.programming
            ).map((skill) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
};
const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('All');
  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);
  const categories = ['All', ...new Set(projects.map((p) => p.category))];
  const filterButtonClasses = (cat) =>
    `px-4 py-2 text-sm sm:text-base font-semibold rounded-full transition-all duration-300 ${
      filter === cat
        ? 'bg-sky-600 text-white shadow-md'
        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
    }`;
  return (
    <Section id='projects' className='bg-slate-100 dark:bg-slate-900'>
      <SectionTitle>Featured Projects</SectionTitle>
      <div className='flex justify-center flex-wrap gap-2 sm:gap-4 mb-12'>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={filterButtonClasses(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <motion.div
        layout
        className='grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'
      >
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              variants={zoomIn}
              initial='hidden'
              animate='show'
              exit='exit'
            >
              <ProjectCard project={project} onClick={setSelectedProject} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </Section>
  );
};
const Certifications = () => (
  <Section id='certs' className='bg-white dark:bg-slate-900/50'>
    <SectionTitle>Certifications</SectionTitle>
    <motion.div
      variants={staggerContainer}
      initial='hidden'
      whileInView='show'
      viewport={{ once: true, amount: 0.2 }}
      className='max-w-3xl mx-auto space-y-8'
    >
      {certifications.map((cert) => (
        <motion.div
          variants={fadeInUp}
          key={cert.name}
          className='flex items-center p-4 bg-white dark:bg-slate-800 rounded-lg shadow-sm'
        >
          <div className='p-3 bg-sky-100 dark:bg-sky-900 rounded-full mr-4'>
            <ShieldCheck className='w-6 h-6 text-sky-600 dark:text-sky-400' />
          </div>
          <div>
            <h3 className='font-bold text-lg text-slate-800 dark:text-slate-100'>
              {cert.name}
            </h3>
            <p className='text-sm text-slate-500 dark:text-slate-400'>
              {cert.issuer} - {cert.year}
            </p>
          </div>
        </motion.div>
      ))}{' '}
      <motion.div variants={fadeInUp} className='text-center pt-4'>
        <a
          href={personalInfo.resumeUrl}
          download
          className='inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-medium rounded-md text-white bg-sky-600 hover:bg-sky-700 transition-transform transform hover:scale-105'
        >
          <Download className='w-5 h-5 mr-3' />
          Download Full Resume
        </a>
      </motion.div>
    </motion.div>
  </Section>
);
const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    // --- REPLACE WITH YOUR EMAILJS CREDENTIALS ---
    const serviceID = 'service_eemv17g';
    const templateID = 'template_gu7c4r9';
    const publicKey = 'GBZQBCol4h112g9zY';
    // -------------------------------------------

    emailjs.sendForm(serviceID, templateID, form.current, publicKey).then(
      (result) => {
        console.log(result.text);
        setStatus('success');
        form.current.reset();
        setTimeout(() => setStatus(''), 4000);
      },
      (error) => {
        console.log(error.text);
        setStatus('error');
        setTimeout(() => setStatus(''), 4000);
      }
    );
  };

  return (
    <Section id='contact' className='bg-slate-100 dark:bg-slate-900'>
      <SectionTitle>Get In Touch</SectionTitle>
      <div className='max-w-4xl mx-auto grid md:grid-cols-2 gap-12'>
        <motion.div
          variants={fadeInLeft}
          initial='hidden'
          whileInView='show'
          viewport={{ once: true, amount: 0.2 }}
          className='space-y-6'
        >
          <h3 className='text-2xl font-bold text-slate-800 dark:text-slate-100'>
            Let's Connect
          </h3>
          <p className='text-slate-600 dark:text-slate-300'>
            I'm currently open to new opportunities and collaborations. Feel
            free to reach out via email, phone, or the contact form.
          </p>
          <div className='space-y-4'>
            <div className='flex items-center gap-4'>
              <Mail className='w-6 h-6 text-sky-500' />
              <a
                href={`mailto:${personalInfo.email}`}
                className='text-slate-700 dark:text-slate-200 hover:text-sky-500'
              >
                {personalInfo.email}
              </a>
            </div>
            <div className='flex items-center gap-4'>
              <Phone className='w-6 h-6 text-sky-500' />
              <span className='text-slate-700 dark:text-slate-200'>
                {personalInfo.phone}
              </span>
            </div>
            <div className='flex items-center gap-4'>
              <MapPin className='w-6 h-6 text-sky-500' />
              <span className='text-slate-700 dark:text-slate-200'>
                {personalInfo.location}
              </span>
            </div>
          </div>
          <div className='flex space-x-4 pt-4'>
            <a
              href={personalInfo.socials.github}
              target='_blank'
              rel='noopener noreferrer'
              className='text-slate-500 hover:text-sky-500'
            >
              <svg
                className='w-7 h-7'
                role='img'
                viewBox='0 0 24 24'
                xmlns='http://www.w3.org/2000/svg'
              >
                <title>GitHub</title>
                <path
                  fill='currentColor'
                  d='M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'
                />
              </svg>
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target='_blank'
              rel='noopener noreferrer'
              className='text-slate-500 hover:text-sky-500'
            >
              <svg
                className='w-7 h-7'
                role='img'
                viewBox='0 0 24 24'
                xmlns='http://www.w3.org/2000/svg'
              >
                <title>LinkedIn</title>
                <path
                  fill='currentColor'
                  d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z'
                />
              </svg>
            </a>
          </div>
        </motion.div>
        <motion.form
          ref={form}
          variants={fadeInRight}
          initial='hidden'
          whileInView='show'
          viewport={{ once: true, amount: 0.2 }}
          onSubmit={handleSubmit}
          className='space-y-6'
        >
          <div>
            <label
              htmlFor='name'
              className='block text-sm font-medium text-slate-700 dark:text-slate-300'
            >
              Full Name
            </label>
            <input
              type='text'
              name='name'
              id='name'
              required
              className='mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-sky-500 focus:border-sky-500'
            />
          </div>
          <div>
            <label
              htmlFor='email'
              className='block text-sm font-medium text-slate-700 dark:text-slate-300'
            >
              Email Address
            </label>
            <input
              type='email'
              name='email'
              id='email'
              required
              className='mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-sky-500 focus:border-sky-500'
            />
          </div>
          <div>
            <label
              htmlFor='message'
              className='block text-sm font-medium text-slate-700 dark:text-slate-300'
            >
              Message
            </label>
            <textarea
              name='message'
              id='message'
              rows='4'
              required
              className='mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-sky-500 focus:border-sky-500'
            ></textarea>
          </div>
          <div>
            <button
              type='submit'
              disabled={status === 'sending'}
              className='w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 disabled:bg-sky-400 disabled:cursor-not-allowed'
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
          </div>
          {status === 'success' && (
            <p className='text-center text-green-600 dark:text-green-400'>
              Message sent successfully!
            </p>
          )}
          {status === 'error' && (
            <p className='text-center text-red-500 dark:text-red-400'>
              Failed to send message. Please try again later.
            </p>
          )}
        </motion.form>
      </div>
    </Section>
  );
};
const Footer = () => (
  <footer className='bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800'>
    <div className='max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-sm text-slate-500 dark:text-slate-400'>
      <p>
        &copy; {new Date().getFullYear()} {personalInfo.name}. All Rights
        Reserved.
      </p>
    </div>
  </footer>
);

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [view, setView] = useState({ page: 'home', slug: null }); // home, blog, post
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        if (firebaseConfig.apiKey === 'YOUR_API_KEY') {
          console.warn('Firebase config is not set. Using mock data.');
          setPosts([]);
          return;
        }
        const postsCollection = collection(db, 'posts');
        const q = query(
          postsCollection,
          where('published', '==', true),
          orderBy('createdAt', 'desc')
        );
        const postSnapshot = await getDocs(q);
        const postList = postSnapshot.docs.map((doc) => ({
          ...doc.data(),
          slug: doc.id,
        }));
        setPosts(postList);
      } catch (error) {
        console.error('Error fetching posts: ', error);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const renderContent = () => {
    if (loading && view.page !== 'home') {
      return (
        <div className='min-h-screen flex items-center justify-center bg-white dark:bg-slate-900'>
          <p className='text-xl text-slate-500'>Loading Posts...</p>
        </div>
      );
    }

    switch (view.page) {
      case 'blog':
        return <BlogList posts={posts} setView={setView} />;
      case 'post':
        const post = posts.find((p) => p.slug === view.slug);
        return post ? (
          <BlogPost post={post} setView={setView} />
        ) : (
          <BlogList posts={posts} setView={setView} />
        );
      case 'home':
      default:
        return (
          <main>
            <Hero />
            <About />
            <WorkExperience />
            <Skills />
            <Projects />
            <Education />
            <Testimonials />
            <BlogSection
              posts={posts.slice(0, 3)}
              setView={setView}
              loading={loading}
            />
            <Certifications />
            <Contact />
          </main>
        );
    }
  };

  return (
    <div className={`transition-colors duration-300 ${darkMode ? 'dark' : ''}`}>
      <div className='bg-white dark:bg-slate-900'>
        <Header
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          setView={setView}
        />
        <AnimatePresence mode='wait'>
          <motion.div
            key={view.page + (view.slug || '')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
        {view.page === 'home' && <Footer />}
      </div>
    </div>
  );
}
