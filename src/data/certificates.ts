export type CertificateCategory =
  | 'Virtual Internships'
  | 'Technical Certifications'
  | 'Internship & AI Experience'
  | 'Workshops & Hackathons'
  | 'Awards & Activities';

export interface CertificateItem {
  id: string;
  title: string;
  category: CertificateCategory;
  issuer: string;
  supportingOrg?: string;
  date: string;
  sortDate: string; // ISO YYYY-MM-DD for deterministic newest-first sorting
  duration?: string;
  score?: string;
  credentialType?: string;
  award?: string;
  certificateId?: string;
  verificationUrl?: string;
  verificationNote?: string;
  activities?: string[];
  pdfPage: number;
  imagePath: string;
  description: string;
}

export const CERTIFICATE_CATEGORIES: readonly (
  | 'All Certificates'
  | CertificateCategory
)[] = [
  'All Certificates',
  'Virtual Internships',
  'Technical Certifications',
  'Internship & AI Experience',
  'Workshops & Hackathons',
  'Awards & Activities',
] as const;

export const certificatesSectionContent = {
  eyebrow: '04 // Certificates & Achievements',
  heading: 'Certificates & Learning',
  subheading:
    'Continuous learning. Practical exposure. Recognised achievements.',
  introduction:
    'Throughout my academic journey, I have actively explored technologies beyond the classroom through industry-supported virtual internships, technical certifications, AI experiences, workshops, and collaborative events. These credentials reflect my interest in software development, cloud computing, artificial intelligence, automation, and emerging technologies.',
};

export const certificatesData: CertificateItem[] = [
  // CATEGORY A: VIRTUAL INTERNSHIPS (5)
  {
    id: 'cybersecurity-virtual-internship',
    title: 'Cybersecurity Virtual Internship',
    category: 'Virtual Internships',
    issuer: 'EduSkills / AICTE / NEAT',
    supportingOrg: 'Palo Alto Networks',
    date: 'December 2022 – February 2023',
    sortDate: '2023-02-01',
    duration: '10 weeks',
    certificateId: 'bc91f68a3b1fd13894b5b0727f89c6c7',
    pdfPage: 33,
    imagePath: '/certificates/internships/cybersecurity-virtual-internship.jpg',
    description:
      'Completed a 10-week virtual internship focused on cybersecurity through the EduSkills and AICTE programme, supported by Palo Alto Networks. This experience provided exposure to cybersecurity concepts and the importance of protecting digital systems and information.',
  },
  {
    id: 'intelligent-automation-internship',
    title: 'Intelligent Automation Virtual Internship',
    category: 'Virtual Internships',
    issuer: 'EduSkills / AICTE / NEAT',
    supportingOrg: 'SS&C Blue Prism',
    date: 'May – July 2023',
    sortDate: '2023-07-01',
    duration: '10 weeks',
    certificateId: 'f7e966bc56a4280cca1ec4e6ce1e0192',
    pdfPage: 34,
    imagePath:
      '/certificates/internships/intelligent-automation-internship.jpg',
    description:
      'Completed a virtual internship in intelligent automation supported by SS&C Blue Prism. The programme introduced automation-focused technologies and their role in improving repetitive business processes and operational workflows.',
  },
  {
    id: 'cloud-virtual-internship',
    title: 'Cloud Virtual Internship',
    category: 'Virtual Internships',
    issuer: 'EduSkills / AICTE / NEAT',
    supportingOrg: 'AWS Academy',
    date: 'September – November 2023',
    sortDate: '2023-11-01',
    duration: '10 weeks',
    certificateId: '5045b036edceb0eedd691e8ba0b7f9be',
    pdfPage: 35,
    imagePath: '/certificates/internships/cloud-virtual-internship.jpg',
    description:
      'Completed a 10-week cloud virtual internship supported by AWS Academy. This programme strengthened my exposure to cloud computing concepts and the role of cloud technologies in modern application infrastructure.',
  },
  {
    id: 'ai-ml-virtual-internship',
    title: 'AI-ML Virtual Internship',
    category: 'Virtual Internships',
    issuer: 'EduSkills / AICTE',
    supportingOrg: 'AWS Academy',
    date: 'March – May 2022',
    sortDate: '2022-05-01',
    duration: '10 weeks',
    certificateId: '12e80170d7bb85fb88b3bd0668b4f158',
    pdfPage: 36,
    imagePath: '/certificates/internships/ai-ml-virtual-internship.jpg',
    description:
      'Completed a 10-week virtual internship in Artificial Intelligence and Machine Learning supported by AWS Academy. The programme provided an introduction to AI and ML concepts and their applications in technology-driven solutions.',
  },
  {
    id: 'process-mining-internship',
    title: 'Process Mining Virtual Internship',
    category: 'Virtual Internships',
    issuer: 'EduSkills / AICTE',
    supportingOrg: 'Celonis',
    date: 'July – September 2022',
    sortDate: '2022-09-01',
    duration: '10 weeks',
    certificateId: '4d2568c097383caee459ab0dab0aea5e',
    pdfPage: 37,
    imagePath: '/certificates/internships/process-mining-internship.jpg',
    description:
      'Completed a virtual internship focused on process mining with Celonis. The programme introduced how process data can be analysed to understand workflows, identify inefficiencies, and support better business process decisions.',
  },

  // CATEGORY B: TECHNICAL CERTIFICATIONS (5)
  {
    id: 'aws-cloud-foundations',
    title: 'AWS Academy Graduate – AWS Academy Cloud Foundations',
    category: 'Technical Certifications',
    issuer: 'AWS Academy',
    date: 'April 27, 2022',
    sortDate: '2022-04-27',
    duration: '20 hours',
    verificationUrl: 'https://www.credly.com/go/mp3XisWa',
    pdfPage: 38,
    imagePath: '/certificates/technical/aws-cloud-foundations.jpg',
    description:
      'Successfully completed AWS Academy Cloud Foundations, a 20-hour course covering foundational cloud computing concepts. This certification demonstrates my learning in cloud infrastructure, core AWS services, and fundamental cloud architecture concepts.',
  },
  {
    id: 'codechef-python',
    title: 'Learn Python',
    category: 'Technical Certifications',
    issuer: 'CodeChef',
    date: 'August 29, 2023',
    sortDate: '2023-08-29',
    certificateId: '3347d73',
    verificationUrl: 'https://www.codechef.com/certificates/verify',
    pdfPage: 39,
    imagePath: '/certificates/technical/codechef-python.jpg',
    description:
      'Completed the Learn Python course offered by CodeChef. This certification reflects my foundational learning in Python programming and my interest in developing problem-solving and programming skills.',
  },
  {
    id: 'infosys-angular',
    title: 'Angular Course Completion',
    category: 'Technical Certifications',
    issuer: 'Infosys Springboard',
    date: 'September 6, 2023',
    sortDate: '2023-09-06',
    verificationNote: 'QR code available on the original certificate',
    pdfPage: 41,
    imagePath: '/certificates/technical/infosys-angular.jpg',
    description:
      'Completed an Angular course through Infosys Springboard. This learning experience expanded my exposure to frontend development and the Angular framework for building structured web application interfaces.',
  },
  {
    id: 'nptel-industry-4-0',
    title: 'Introduction to Industry 4.0 and Industrial Internet of Things',
    category: 'Technical Certifications',
    issuer: 'NPTEL / IIT Kharagpur',
    date: 'January – April 2022',
    sortDate: '2022-04-01',
    duration: '12 weeks',
    score: '57%',
    credentialType: 'Successfully Completed',
    pdfPage: 46,
    imagePath: '/certificates/technical/nptel-industry-4-0.jpg',
    description:
      'Successfully completed a 12-week NPTEL course introducing Industry 4.0 and the Industrial Internet of Things. The course covered concepts related to connected industrial systems and the role of digital technologies in modern industry.',
  },
  {
    id: 'nptel-social-networks',
    title: 'Social Networks',
    category: 'Technical Certifications',
    issuer: 'NPTEL / IIT Madras',
    date: 'July – October 2022',
    sortDate: '2022-10-01',
    duration: '12 weeks',
    score: '52%',
    pdfPage: 47,
    imagePath: '/certificates/technical/nptel-social-networks.jpg',
    description:
      'Successfully completed a 12-week NPTEL course on Social Networks. This course provided academic exposure to social network concepts and the study of relationships and interactions within network structures.',
  },

  // CATEGORY C: INTERNSHIP AND AI EXPERIENCE (2)
  {
    id: 'optimization-machine-downtime',
    title: 'Long-Term Internship – Optimization Machine Downtime',
    category: 'Internship & AI Experience',
    issuer: '360DigiTMG',
    supportingOrg:
      'Andhra Pradesh State Council of Higher Education (APSCHE)',
    date: 'April 19, 2024',
    sortDate: '2024-04-19',
    duration: '600 hours',
    pdfPage: 31,
    imagePath: '/certificates/ai-experience/optimization-machine-downtime.jpg',
    description:
      'Completed a 600-hour long-term internship focused on Optimization of Machine Downtime through 360DigiTMG in collaboration with APSCHE. This internship provided practical exposure to an industry-oriented problem-solving topic involving machine downtime and operational improvement.',
  },
  {
    id: 'forage-ai-experience',
    title: 'Artificial Intelligence Virtual Experience Program',
    category: 'Internship & AI Experience',
    issuer: 'Forage',
    date: 'August 15, 2023',
    sortDate: '2023-08-15',
    activities: [
      'Exploratory Data Analysis',
      'Data Modeling',
      'Model Building and Interpretation',
      'Machine Learning Production',
      'Quality Assurance',
    ],
    pdfPage: 32,
    imagePath: '/certificates/ai-experience/forage-ai-experience.jpg',
    description:
      'Completed a virtual AI experience programme through Forage, covering exploratory data analysis, data modelling, model building and interpretation, machine learning production, and quality assurance. This experience introduced important stages involved in developing and evaluating machine learning solutions.',
  },

  // CATEGORY D: WORKSHOPS AND HACKATHONS (4)
  {
    id: 'data-science-python-workshop',
    title: 'International Level Student Workshop – Data Science using Python',
    category: 'Workshops & Hackathons',
    issuer: 'Usha Rama College of Engineering and Technology',
    supportingOrg: 'Brainovision Solutions India Pvt. Ltd.',
    date: 'February 26, 2024',
    sortDate: '2024-02-26',
    duration: 'February 19–23, 2024',
    certificateId: 'INSW24URC044',
    pdfPage: 30,
    imagePath: '/certificates/workshops/data-science-python-workshop.jpg',
    description:
      'Participated in an international-level student workshop on Data Science using Python. The five-day workshop provided additional exposure to Python-based data science concepts and learning opportunities beyond the regular academic curriculum.',
  },
  {
    id: 'prompt-engineering-workshop',
    title: 'Prompt Engineering with Data Science – 3-Day Workshop',
    category: 'Workshops & Hackathons',
    issuer: 'Usha Rama College of Engineering and Technology',
    supportingOrg: 'Brainovision Solutions India Pvt. Ltd.',
    date: 'September 25–27, 2023',
    sortDate: '2023-09-27',
    duration: '3-Day Workshop',
    pdfPage: 64,
    imagePath: '/certificates/workshops/prompt-engineering-workshop.jpg',
    description:
      'Participated in a three-day workshop on Prompt Engineering with Data Science. The workshop introduced the intersection of prompt engineering and data science, expanding my exposure to emerging AI-related concepts.',
  },
  {
    id: 'aws-devops-hackathon',
    title: 'AWS Web Services & DevOps – 3-Day Workshop and 24-Hour Hackathon',
    category: 'Workshops & Hackathons',
    issuer: 'Usha Rama College of Engineering and Technology',
    supportingOrg: 'Brainovision Solutions India Pvt. Ltd.',
    date: 'July 17–21, 2023',
    sortDate: '2023-07-21',
    duration: '3-Day Workshop & 24-Hour Hackathon',
    pdfPage: 65,
    imagePath: '/certificates/workshops/aws-devops-hackathon.jpg',
    description:
      'Participated in a workshop covering AWS Web Services and DevOps, alongside a 24-hour hackathon. The event provided an opportunity to explore cloud-related technologies and collaborative, practical problem-solving.',
  },
  {
    id: 'technozore-hackathon',
    title: 'CSE Hackathon Participation',
    category: 'Workshops & Hackathons',
    issuer: 'Usha Rama College of Engineering and Technology',
    supportingOrg: 'Technozore',
    date: 'September 29, 2022',
    sortDate: '2022-09-29',
    pdfPage: 70,
    imagePath: '/certificates/workshops/technozore-hackathon.jpg',
    description:
      'Participated in the CSE Hackathon at Technozore. This event provided an opportunity to engage in a collaborative technical environment and experience a competitive, problem-solving-focused activity.',
  },

  // CATEGORY E: AWARDS AND EXTRACURRICULAR ACTIVITIES (5)
  {
    id: 'your-fest-poster-first-prize',
    title: 'Your Fest – First Prize, Poster Presentation',
    category: 'Awards & Activities',
    issuer: 'Usha Rama College of Engineering and Technology',
    date: 'March 25, 2023',
    sortDate: '2023-03-25',
    award: 'First Prize',
    pdfPage: 66,
    imagePath: '/certificates/awards/your-fest-poster-first-prize.jpg',
    description:
      'Secured First Prize in the Poster Presentation event at Your Fest, organised by Usha Rama College of Engineering and Technology. This recognition highlights my participation and achievement in a technical presentation activity.',
  },
  {
    id: 'nss-special-camp',
    title: 'National Service Scheme – Special Camping Programme 2021–2022',
    category: 'Awards & Activities',
    issuer: 'Jawaharlal Nehru Technological University, Kakinada – NSS Unit',
    supportingOrg: 'Theme: Youth for Emergency Interventions and Education',
    date: 'March 7–13, 2022',
    sortDate: '2022-03-13',
    pdfPage: 67,
    imagePath: '/certificates/awards/nss-special-camp.jpg',
    description:
      "Participated in the NSS Special Camping Programme under the theme 'Youth for Emergency Interventions and Education'. The programme provided an opportunity to take part in a structured community-oriented initiative.",
  },
  {
    id: 'smart-aec',
    title: 'SMART AEC Event Participation',
    category: 'Awards & Activities',
    issuer: 'Usha Rama College of Engineering and Technology',
    date: 'March 25, 2023',
    sortDate: '2023-03-25',
    pdfPage: 68,
    imagePath: '/certificates/awards/smart-aec.jpg',
    description:
      'Participated in the SMART AEC event organised by Usha Rama College of Engineering and Technology. This credential records my involvement in a college-level event and extracurricular activity.',
  },
  {
    id: 'red-cross-cycle-rally',
    title: 'Centennial Cycle Rally Participation Credential',
    category: 'Awards & Activities',
    issuer: 'Indian Red Cross Society, Krishna District Branch',
    date: 'March 24–25, 2021',
    sortDate: '2021-03-25',
    pdfPage: 69,
    imagePath: '/certificates/awards/red-cross-cycle-rally.jpg',
    description:
      "Participated in the Centennial Cycle Rally organised as part of the Indian Red Cross Society's centenary celebrations in Krishna District. This credential recognises my participation in the commemorative community event.",
  },
  {
    id: 'your-fest-technical-crossword',
    title: 'Your Fest – Technical Crossword Puzzle Participation',
    category: 'Awards & Activities',
    issuer: 'Usha Rama College of Engineering and Technology',
    supportingOrg: 'Your Fest, National Level Techno Cultural Symposium',
    date: 'January 24, 2023',
    sortDate: '2023-01-24',
    pdfPage: 63,
    imagePath: '/certificates/awards/your-fest-technical-crossword.jpg',
    description:
      'Participated in the Technical Crossword Puzzle event at Your Fest, a national-level techno-cultural symposium. The event provided an opportunity to engage with technical concepts through an interactive puzzle-based activity.',
  },
];

export const certificatesSortedNewestFirst: CertificateItem[] = [
  ...certificatesData,
].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
