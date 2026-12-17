export interface ProjectCaseStudyData {
  problemStatement: string;
  objective: string;
  role: string;
  implementationApproach: string[];
  challengesAndSolutions: {
    challenge: string;
    solution: string;
  }[];
  outcomesAndLearnings: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  technologies: string[];
  contributions: string[];
  verifiedResults?: string[];
  liveUrl: string | null;
  repoUrl: string | null;
  screenshotPath: string | null;
  screenshotAlt: string;
  featured: boolean;
  caseStudy: ProjectCaseStudyData;
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  items: {
    name: string;
    tag: string;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string | null;
  category: string;
  summary: string;
  credentialUrl: string | null;
  certificateImage: string | null;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
  highlights: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization?: string;
  description: string;
  tag: string;
}

export interface AssistantQA {
  id: string;
  question: string;
  answer: string;
  actionLabel?: string;
  actionTarget?: string;
}

export const portfolioConfig = {
  personal: {
    name: 'Syed Munwar Ali',
    greeting: "Hello, I'm",
    heroTitle: 'Software Developer & AI Enthusiast',
    positioning:
      'Software Developer | Full-Stack Developer | AI & Generative AI Enthusiast',
    availabilityLabel: 'OPEN TO OPPORTUNITIES',
    shortIntro:
      'I build practical digital products by combining software engineering, full-stack development, and emerging AI technologies. I enjoy turning ideas into functional applications, improving user experiences, and solving real-world problems through technology.',
    location: 'India',
    email: 'sdmunwarali2002@gmail.com',
    phone: '+91 8328299003',
    profileImageUrl: '/images/profile_photo.png',
    profileImageDarkUrl: '/images/profile_photo_darkmode.png',
    profileImageAlt: 'Portrait of Syed Munwar Ali',
    // Google Drive direct download link for Syed Munwar Ali's resume
    resumeUrl:
      'https://drive.google.com/uc?export=download&id=1hIe-PRLfK9Fntl9MfdvQusIMwdspNhoi',
    resumeViewUrl:
      'https://drive.google.com/file/d/1hIe-PRLfK9Fntl9MfdvQusIMwdspNhoi/view?usp=sharing',
    careerObjectives: [
      'Software Development',
      'Full-Stack Development',
      'Python Development',
      'AI Engineering',
      'Generative AI Development',
    ],
  },

  links: {
    githubUrl: 'https://github.com/MUNWAR-557',
    linkedinUrl: 'https://www.linkedin.com/in/munwar-ali-syed-034945268/',
  },

  contact: {
    heading: "Let's Build Something Meaningful Together.",
    description:
      "I'm actively exploring opportunities where I can contribute my software development skills, learn from experienced engineers, and build impactful technology solutions.",
    // FormSubmit AJAX endpoint delivering submissions directly to sdmunwarali2002@gmail.com.
    // Note: Click the one-time activation link sent to sdmunwarali2002@gmail.com on your first form submission.
    formEndpoint: 'https://formsubmit.co/ajax/sdmunwarali2002@gmail.com',
  },

  heroFloatingTags: ['Python', 'JavaScript', 'PHP', 'AI', 'MySQL'],

  heroInfoCard: {
    label: 'B.Tech CS • 2024',
    role: 'Entry-Level Engineer',
    focus: 'Full-Stack & AI Systems',
    shipped: '1,000+ Monthly Users (Finsery)',
  },

  impactStats: [
    {
      id: 'users',
      value: 1000,
      suffix: '+',
      label: 'Monthly Users',
      context: 'Finsery platform',
    },
    {
      id: 'pages',
      value: 10,
      suffix: '+',
      label: 'Custom WordPress Pages',
      context: 'Developed reusable pages and templates',
    },
    {
      id: 'traffic',
      value: 40,
      suffix: '%',
      label: 'Organic Traffic Growth',
      context: 'Improved SEO and Google search visibility',
    },
    {
      id: 'records',
      value: 10000,
      suffix: '+',
      label: 'Records Processed',
      context: 'Food recommendation project dataset',
    },
  ],

  about: {
    heading: 'A Little About Me',
    paragraphs: [
      'I am a Computer Science graduate with a foundation in software engineering, Artificial Intelligence, Generative AI, Python, Java, and full-stack development.',
      'I have worked on responsive web applications using PHP, WordPress, JavaScript, HTML, CSS, and MySQL.',
      'I am familiar with LLMs, prompt engineering, machine learning fundamentals, and AI-assisted development tools.',
      'I enjoy exploring modern technologies, learning continuously, and building useful products.',
    ],
    pillars: [
      {
        id: 'swe',
        title: 'Software Engineering',
        description:
          'Strong grounding in OOP, DBMS, computer networks, and structured problem solving in Python and Java.',
      },
      {
        id: 'fullstack',
        title: 'Full-Stack Development',
        description:
          'Hands-on delivery of responsive interfaces, custom templates, SEO architecture, and production web deployments.',
      },
      {
        id: 'ai',
        title: 'Artificial Intelligence',
        description:
          'Practical experience with ML pipelines, PCA dimensionality reduction, LLMs, prompt engineering, and modern AI coding workflows.',
      },
    ],
    journeySteps: [
      {
        period: '2020 – 2024',
        title: 'Computer Science Foundation',
        detail:
          'B.Tech in Computer Science (8.9/10 CGPA), mastering OOP, DBMS, Java, Python, and data workflows.',
      },
      {
        period: 'Academic ML',
        title: 'Data & Machine Learning',
        detail:
          'Processed 10,000+ restaurant records and engineered a PCA-powered food recommendation system.',
      },
      {
        period: 'Production Web',
        title: 'Full-Stack Delivery (Finsery)',
        detail:
          'Built responsive components, 10+ custom WordPress pages, and SEO optimizations serving 1,000+ monthly users.',
      },
      {
        period: 'Current Focus',
        title: 'AI & Modern Engineering',
        detail:
          'Applying LLMs, prompt engineering, and AI-assisted workflows to ship practical entry-level software.',
      },
    ],
  },

  projects: [
    {
      id: 'finsery',
      number: '01',
      title: 'Finsery — Personal Finance & Credit Education Platform',
      shortTitle: 'Finsery Platform',
      category: 'Full-Stack Web Application | Personal Project',
      summary:
        'Developed a responsive personal finance and credit education platform focused on the US audience, engineered for clarity, SEO visibility, and Core Web Vitals performance.',
      technologies: [
        'PHP',
        'WordPress',
        'HTML',
        'CSS',
        'JavaScript',
        'Tailwind CSS',
        'MySQL',
      ],
      contributions: [
        'Developed responsive website components using PHP, WordPress, HTML, CSS, and JavaScript.',
        'Built 10+ custom WordPress pages and reusable templates.',
        'Implemented technical SEO improvements and optimized website structure.',
        'Worked on website performance and Core Web Vitals.',
        'Deployed the platform on Hostinger.',
        'Contributed to a production-ready finance platform serving 1,000+ monthly users.',
      ],
      verifiedResults: [
        '1,000+ monthly users',
        '40% organic traffic growth',
        '10+ custom WordPress pages',
      ],
      liveUrl: 'https://finsery.com/',
      repoUrl: null,
      screenshotPath: '/images/finsery-live.webp',
      screenshotAlt: 'Live screenshot of the Finsery personal finance and credit education platform',
      featured: true,
      caseStudy: {
        problemStatement:
          'US consumers navigating personal finance and credit education often face cluttered interfaces, slow-loading pages, and poorly structured content that struggles to rank organically or remain readable on mobile devices.',
        objective:
          'Build and deploy a fast, responsive, SEO-ready personal finance and credit education web platform with reusable templates and clean information architecture.',
        role: 'Full-Stack & WordPress Developer — Responsible for responsive UI components, custom PHP/WordPress templates, technical SEO structure, Core Web Vitals tuning, and Hostinger deployment.',
        implementationApproach: [
          'Architected 10+ custom WordPress pages and reusable modular PHP templates backed by MySQL.',
          'Styled responsive layouts with semantic HTML, CSS, Tailwind CSS, and interactive JavaScript components.',
          'Structured heading hierarchies, clean URLs, and technical SEO metadata to improve Google search visibility.',
          'Tuned page assets, critical rendering paths, and caching strategies for Core Web Vitals and deployed reliably on Hostinger.',
        ],
        challengesAndSolutions: [
          {
            challenge:
              'Balancing rich multi-page financial guides with fast mobile load times and Core Web Vitals targets.',
            solution:
              'Built lean reusable PHP/WordPress templates, minimized blocking scripts, and streamlined asset delivery across devices.',
          },
          {
            challenge:
              'Scaling content additions consistently without duplicating layout code across 10+ pages.',
            solution:
              'Created modular reusable WordPress page templates and consistent CSS/Tailwind component blocks.',
          },
        ],
        outcomesAndLearnings: [
          'Production platform serving 1,000+ monthly users.',
          'Achieved 40% organic traffic growth through structured technical SEO improvements.',
          'Delivered 10+ custom WordPress pages and reusable templates on Hostinger.',
        ],
      },
    },
    {
      id: 'food-recommendation-pca',
      number: '02',
      title: 'Food Recommendation System Using PCA',
      shortTitle: 'Food Recommendation (PCA)',
      category: 'Machine Learning | Academic Project',
      summary:
        'Designed and developed a food recommendation system that delivers personalized restaurant and food suggestions by reducing high-dimensional user and venue features via Principal Component Analysis.',
      technologies: [
        'Python',
        'Pandas',
        'Scikit-learn',
        'PCA',
        'HTML',
        'CSS',
        'JavaScript',
      ],
      contributions: [
        'Processed 10,000+ restaurant and user records.',
        'Performed data preprocessing and feature engineering.',
        'Applied Principal Component Analysis (PCA) for dimensionality reduction.',
        'Implemented predictive recommendation models using ratings, cuisine preferences, location, pricing, and order history.',
        'Worked on improving recommendation relevance and computational efficiency.',
      ],
      verifiedResults: ['10,000+ records processed', 'PCA dimensionality reduction'],
      liveUrl: null,
      repoUrl: null,
      screenshotPath: null,
      screenshotAlt: 'Food Recommendation System Using PCA architecture and pipeline dashboard',
      featured: false,
      caseStudy: {
        problemStatement:
          'High-dimensional restaurant datasets combining cuisine tags, locations, price tiers, ratings, and historical user orders introduce sparsity and slow similarity computations during recommendation.',
        objective:
          'Deliver accurate, personalized restaurant and food suggestions efficiently over 10,000+ records by compressing correlated features while preserving predictive variance.',
        role: 'ML & Frontend Developer — Handled dataset cleaning, feature engineering, PCA modeling in Python/Scikit-learn, and the web interface.',
        implementationApproach: [
          'Ingested and cleaned 10,000+ restaurant and user records using Python and Pandas.',
          'Engineered normalized feature vectors across ratings, cuisine preferences, location, pricing, and order history.',
          'Applied Principal Component Analysis (PCA) in Scikit-learn to reduce dimensionality and remove redundant collinear features.',
          'Connected predictive recommendation outputs to an accessible web UI built with HTML, CSS, and JavaScript.',
        ],
        challengesAndSolutions: [
          {
            challenge:
              'Sparse multi-attribute user preference matrices causing noisy recommendations and slower inference.',
            solution:
              'Standardized numerical and encoded categorical signals before applying PCA, improving computational efficiency while retaining core preference variance.',
          },
          {
            challenge:
              'Combining heterogeneous features such as price brackets, geography, ratings, and order history fairly.',
            solution:
              'Applied targeted preprocessing, missing-value imputation, and feature scaling in Pandas prior to dimensionality reduction.',
          },
        ],
        outcomesAndLearnings: [
          'Successfully processed and modeled 10,000+ restaurant and user records.',
          'Improved computational efficiency and recommendation relevance using PCA dimensionality reduction.',
          'Strengthened end-to-end understanding of Pandas, Scikit-learn, feature engineering, and full-stack ML integration.',
        ],
      },
    },
  ] as ProjectItem[],

  skillCategories: [
    {
      id: 'languages',
      label: 'Programming Languages',
      description: 'Core languages for backend logic, data processing, and frontend engineering.',
      items: [
        { name: 'Python', tag: 'Scripting & ML' },
        { name: 'Java', tag: 'OOP & Core CS' },
        { name: 'SQL', tag: 'Relational Queries' },
        { name: 'JavaScript', tag: 'Interactive UI' },
        { name: 'PHP', tag: 'Server Templates' },
        { name: 'HTML', tag: 'Semantic Markup' },
        { name: 'CSS', tag: 'Responsive Layout' },
      ],
    },
    {
      id: 'frameworks',
      label: 'Frameworks & CMS',
      description: 'Web architecture and customizable content delivery platforms.',
      items: [{ name: 'WordPress', tag: 'Custom Themes & Pages' }],
    },
    {
      id: 'ai-ml',
      label: 'AI & Machine Learning',
      description: 'Foundations in statistical learning, tabular pipelines, and generative AI workflows.',
      items: [
        { name: 'Generative AI', tag: 'Applied AI' },
        { name: 'Large Language Models (LLMs)', tag: 'Prompt Workflows' },
        { name: 'Prompt Engineering', tag: 'Structured Outputs' },
        { name: 'Machine Learning Fundamentals', tag: 'Modeling & PCA' },
        { name: 'NumPy', tag: 'Vectorized Math' },
        { name: 'Pandas', tag: 'Data Preprocessing' },
        { name: 'Scikit-learn', tag: 'PCA & Prediction' },
      ],
    },
    {
      id: 'tools',
      label: 'Development Tools',
      description: 'Daily environment for version control, containers, and systems work.',
      items: [
        { name: 'Git', tag: 'Version Control' },
        { name: 'GitHub', tag: 'Collaboration' },
        { name: 'Linux', tag: 'CLI & Server Env' },
        { name: 'Visual Studio Code', tag: 'Primary IDE' },
        { name: 'Docker', tag: 'Containerization' },
      ],
    },
    {
      id: 'ai-tools',
      label: 'AI-Assisted Development',
      description: 'Modern AI coding assistants used responsibly to accelerate engineering.',
      items: [
        { name: 'Claude', tag: 'Reasoning & Code' },
        { name: 'Cursor', tag: 'AI Editor' },
        { name: 'ChatGPT', tag: 'Ideation & Debug' },
        { name: 'OpenCode', tag: 'Terminal Agent' },
        { name: 'Antigravity', tag: 'Agentic Workflow' },
        { name: 'Windsurf', tag: 'AI IDE' },
      ],
    },
    {
      id: 'cloud',
      label: 'Cloud',
      description: 'Cloud infrastructure concepts and foundational deployment familiarity.',
      items: [{ name: 'AWS Cloud Fundamentals', tag: 'Cloud Architecture' }],
    },
    {
      id: 'concepts',
      label: 'Concepts',
      description: 'Computer Science fundamentals underpinning maintainable software.',
      items: [
        { name: 'Object-Oriented Programming', tag: 'Design Principles' },
        { name: 'Database Management Systems', tag: 'MySQL & Schema' },
        { name: 'Agile Methodologies', tag: 'Iterative Delivery' },
        { name: 'Computer Networks', tag: 'Web & Protocols' },
      ],
    },
  ] as SkillCategory[],

  certifications: [
    {
      id: 'codechef-python',
      title: 'Python Programming',
      issuer: 'CodeChef',
      category: 'Programming',
      summary:
        'Validated core Python syntax, problem solving, data structures, and algorithmic exercises.',
      credentialUrl: null,
      certificateImage: null,
    },
    {
      id: 'redhat-java',
      title: 'Java Programming',
      issuer: 'Red Hat',
      category: 'Software Engineering',
      summary:
        'Focused on object-oriented design, core Java fundamentals, and structured application logic.',
      credentialUrl: null,
      certificateImage: null,
    },
    {
      id: 'aws-aiml',
      title: 'AI-ML Virtual Internship',
      issuer: 'AWS Academy, EduSkills & AICTE',
      category: 'AI & Cloud',
      summary:
        'Applied cloud-based machine learning concepts, model workflows, and foundational AWS AI services.',
      credentialUrl: null,
      certificateImage: null,
    },
    {
      id: 'genai-eng',
      title: 'Generative AI Engineering',
      issuer: null,
      category: 'Generative AI',
      summary:
        'Explored LLM foundations, prompt engineering strategies, and practical generative AI application patterns.',
      credentialUrl: null,
      certificateImage: null,
    },
  ] as CertificationItem[],

  education: [
    {
      id: 'btech',
      degree: 'B.Tech — Computer Science',
      institution: 'Usha Rama College of Engineering and Technology',
      period: '2020–2024',
      score: 'CGPA: 8.9/10',
      highlights:
        'Core coursework across Object-Oriented Programming, Database Management Systems, Computer Networks, Python, Java, and Machine Learning.',
    },
    {
      id: 'class-xii',
      degree: 'Class XII',
      institution: 'Narayana Junior College',
      period: '2020',
      score: '97%',
      highlights: 'Strong analytical and quantitative foundation prior to engineering.',
    },
    {
      id: 'class-x',
      degree: 'Class X',
      institution: 'Sri Srinivasa High School',
      period: '2018',
      score: '87%',
      highlights: 'Secondary schooling with consistent academic performance.',
    },
  ] as EducationItem[],

  achievements: [
    {
      id: 'brainovision',
      title: 'Data Science Workshop',
      organization: 'Brainovision',
      description:
        'Completed hands-on training in data preprocessing, exploratory analysis, and applied data science workflows.',
      tag: 'Workshop',
    },
    {
      id: 'aws-hackathon',
      title: 'AWS Cloud Hackathon',
      organization: 'Cloud Architecture Challenge',
      description:
        'Participated in designing and deploying cloud-based solutions using foundational AWS services.',
      tag: 'Hackathon',
    },
  ] as AchievementItem[],

  assistantQAs: [
    {
      id: 'who',
      question: 'Who is Ali?',
      answer:
        'Syed Munwar Ali is a 2024 Computer Science graduate (B.Tech, 8.9/10 CGPA) from Usha Rama College of Engineering and Technology in India. He is an entry-level Software Developer, Full-Stack Developer, and AI & Generative AI Enthusiast focused on turning ideas into practical, user-friendly software products.',
      actionLabel: 'Read About Section',
      actionTarget: '#about',
    },
    {
      id: 'projects',
      question: 'What projects has he built?',
      answer:
        'He built two flagship projects featured here: (1) Finsery (https://finsery.com/), a production personal finance & credit education platform using PHP, WordPress, HTML, CSS, JavaScript, Tailwind CSS, and MySQL—with 10+ custom pages, 40% organic traffic growth, and 1,000+ monthly users; and (2) a Food Recommendation System using Python, Pandas, Scikit-learn, and PCA across 10,000+ restaurant and user records.',
      actionLabel: 'Inspect Projects',
      actionTarget: '#projects',
    },
    {
      id: 'tech',
      question: 'What technologies does he use?',
      answer:
        'His toolkit spans Python, Java, SQL, JavaScript, PHP, HTML, CSS, and WordPress; data & ML libraries including NumPy, Pandas, and Scikit-learn; developer tools like Git, GitHub, Linux, VS Code, and Docker; AWS Cloud Fundamentals; and CS fundamentals (OOP, DBMS, Agile, Computer Networks).',
      actionLabel: 'Explore Skills Grid',
      actionTarget: '#skills',
    },
    {
      id: 'ai',
      question: 'What is his experience with AI?',
      answer:
        'He completed the AWS Academy, EduSkills & AICTE AI-ML Virtual Internship and Generative AI Engineering coursework, built an academic Food Recommendation System applying PCA dimensionality reduction on 10,000+ records, and actively works with LLMs, prompt engineering, and AI-assisted development tools (Claude, Cursor, ChatGPT, OpenCode, Antigravity, Windsurf).',
      actionLabel: 'View Certificates',
      actionTarget: '#certificates',
    },
    {
      id: 'contact',
      question: 'How can I contact him?',
      answer:
        'You can email Syed Munwar Ali at sdmunwarali2002@gmail.com, call +91 8328299003, connect on LinkedIn (munwar-ali-syed-034945268) or GitHub (MUNWAR-557), download his resume, or send a direct message using the contact form below.',
      actionLabel: 'Go to Contact',
      actionTarget: '#contact',
    },
  ] as AssistantQA[],
};
