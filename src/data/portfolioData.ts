export interface Project {
  id: string;
  title: string;
  subtitle: string;
  tool: string;
  category: string;
  image: string;
  highlights: string[];
  tags: string[];
  metrics: { label: string; value: string }[];
  description: string;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level: number; iconName?: string }[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  award?: string;
  points: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  badgeType: string;
  category: 'data' | 'web' | 'programming' | 'award';
}

export const PORTFOLIO_DATA = {
  personal: {
    name: 'DIVYA DHARSHINI S',
    headline: 'Fresher | Aspiring Full Stack Developer',
    subheadline: 'Crafting user-focused web applications & data-driven visual intelligence.',
    email: 'dharshinimzcet@gmail.com',
    phone: '+91 9043309499',
    location: 'Pudukkottai, Tamil Nadu, India',
    linkedin: 'https://linkedin.com/in/divyadharshini0205',
    linkedinShort: 'divyadharshini0205',
    profileImage: '/assets/divya_profile.png',
    preferredRole: 'Full Stack Developer',
    languages: ['Tamil', 'English'],
    cgpa: '7.43 / 10',
    currentSemester: '6th Semester',
    college: 'Mount Zion College of Engineering and Technology',
    degree: 'B.E. — Computer Science and Engineering (2023 – 2027)'
  },
  
  summary: `Computer Science Engineering undergraduate with knowledge of Java, SQL, MySQL, HTML, Object-Oriented Programming (OOP), and application development. Hands-on experience in building interactive dashboards and working with structured datasets. Familiar with database concepts, data visualization, development tools, and software application workflows. Strong problem-solving, analytical, communication, teamwork, and adaptability skills with an interest in developing practical and user-focused applications.`,

  strengths: [
    'Analytical Thinking',
    'Problem Solving',
    'Communication',
    'Team Collaboration',
    'Time Management',
    'Adaptability',
    'Quick Learner'
  ],

  skillCategories: [
    {
      title: 'Programming & Web Development',
      skills: [
        { name: 'Java', level: 85 },
        { name: 'SQL / MySQL', level: 90 },
        { name: 'HTML & Web App Dev', level: 88 },
        { name: 'Object-Oriented Programming (OOP)', level: 85 }
      ]
    },
    {
      title: 'Data & Visualization',
      skills: [
        { name: 'Data Analysis & Cleaning', level: 92 },
        { name: 'Power BI', level: 88 },
        { name: 'Power Query & DAX', level: 85 },
        { name: 'Tableau', level: 80 },
        { name: 'Microsoft Excel (Advanced)', level: 90 }
      ]
    },
    {
      title: 'Tools & Ecosystem',
      skills: [
        { name: 'VS Code & Eclipse IDE', level: 88 },
        { name: 'Database Concepts', level: 85 },
        { name: 'ArgoUML', level: 78 },
        { name: 'MS Word & Office Tools', level: 90 }
      ]
    }
  ] as SkillCategory[],

  projects: [
    {
      id: 'burger-king-analytics',
      title: 'Burger King Sales Analytics Dashboard',
      subtitle: 'Interactive Power BI Business Intelligence & Performance Dashboard',
      tool: 'Power BI',
      category: 'Data Analytics',
      image: '/assets/burger_king.png',
      description: 'An interactive analytical dashboard designed to evaluate sales metrics, regional distribution, and product performance for strategic decisions.',
      highlights: [
        'Designed an interactive dashboard to analyze sales and product performance.',
        'Performed data cleaning and transformation using Power Query.',
        'Created KPIs, DAX measures, and visual reports to identify business insights.',
        'Used dashboard visualizations to present business information in a clear and user-friendly format.'
      ],
      tags: ['Power BI', 'DAX', 'Power Query', 'Data Analytics', 'KPI Reports'],
      metrics: [
        { label: 'Tool', value: 'Power BI' },
        { label: 'Focus', value: 'Sales & Products' },
        { label: 'Transformation', value: 'Power Query' }
      ]
    },
    {
      id: 'city-traffic-analysis',
      title: 'City Traffic Accident Analysis Dashboard',
      subtitle: 'Dynamic Interactive Excel Reporting & Severity Trend System',
      tool: 'Microsoft Excel',
      category: 'Data Science',
      image: '/assets/traffic_accident.png',
      description: 'Comprehensive accident data dashboard mapping severity levels, weather impacts, and spatial distribution patterns.',
      highlights: [
        'Developed an interactive dashboard to analyze accident-related data.',
        'Created Pivot Tables, Pivot Charts, and Slicers for dynamic and interactive reporting.',
        'Analyzed accident trends based on location, weather conditions, and severity levels.',
        'Organized analytical results into visual reports for easier interpretation.'
      ],
      tags: ['MS Excel', 'Pivot Tables', 'Slicers', 'Trend Analysis', 'Visual Reports'],
      metrics: [
        { label: 'Platform', value: 'Microsoft Excel' },
        { label: 'Technique', value: 'Pivot & Slicers' },
        { label: 'Analysis', value: 'Location & Weather' }
      ]
    }
  ] as Project[],

  experience: [
    {
      role: 'GB Tech – Intern',
      company: 'GB Tech',
      period: 'Internship Duration',
      award: '🏆 Project Success Partner Award',
      points: [
        'Gained practical exposure to software and technology-oriented development activities.',
        'Worked on technical tasks and strengthened problem-solving and application development skills.',
        'Developed familiarity with practical project workflows, data-oriented tasks, and application-based problem solving.',
        'Received the Project Success Partner Award during the internship for outstanding performance.'
      ]
    }
  ] as Experience[],

  education: {
    degree: 'Bachelor of Engineering (B.E.)',
    department: 'Computer Science and Engineering',
    institution: 'Mount Zion College of Engineering and Technology, Pudukkottai',
    timeline: '2023 – 2027',
    cgpa: '7.43 / 10 (Till 6th Semester)',
    status: 'Undergraduate Engineering Student'
  },

  certifications: [
    {
      title: 'Google Data Analytics Professional Certificate',
      issuer: 'Coursera',
      badgeType: 'Professional Certificate',
      category: 'data'
    },
    {
      title: 'IBM Introduction to Data Analytics',
      issuer: 'Coursera',
      badgeType: 'Specialization',
      category: 'data'
    },
    {
      title: 'Data Analytics Internship Completion Certificate',
      issuer: 'GB Tech',
      badgeType: 'Internship',
      category: 'data'
    },
    {
      title: 'Microsoft Excel Certificate',
      issuer: 'Great Learning',
      badgeType: 'Skill Certification',
      category: 'data'
    },
    {
      title: 'MongoDB Basics Certification',
      issuer: 'MongoDB University',
      badgeType: 'Database Certificate',
      category: 'programming'
    },
    {
      title: 'Java Programming Internship Certificate',
      issuer: 'CT Interns',
      badgeType: 'Internship',
      category: 'programming'
    },
    {
      title: 'Best Paper Award',
      issuer: 'Mount Zion College of Engineering and Technology',
      badgeType: 'Academic Award',
      category: 'award'
    }
  ] as Certification[]
};
