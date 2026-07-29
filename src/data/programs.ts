export interface Department {
  slug: string;
  name: string;
  shortName: string;
  school: 'engineering' | 'pharmacy' | 'management';
  intake: number;
  established: number;
  description: string;
  hodName: string;
  hodQualification: string;
  vision: string;
  mission: string[];
  color: string;
  icon: string;
}

export const departments: Department[] = [
  {
    slug: 'cse',
    name: 'Computer Science and Engineering',
    shortName: 'CSE',
    school: 'engineering',
    intake: 180,
    established: 2008,
    description:
      'The Department of Computer Science and Engineering at NNRG offers a comprehensive B.Tech program that equips students with strong foundations in computing, software engineering, and emerging technologies. The department is committed to providing quality education, fostering innovation, and preparing students for successful careers in the IT industry.',
    hodName: 'Dr. K. Srinivasa Rao',
    hodQualification: 'Ph.D., M.Tech',
    vision:
      'To be a center of excellence in Computer Science and Engineering education, research, and innovation that produces globally competent professionals.',
    mission: [
      'To provide quality education in Computer Science and Engineering with emphasis on practical knowledge.',
      'To encourage research and development activities among faculty and students.',
      'To establish industry-academia collaboration for enhanced learning.',
      'To develop ethical and socially responsible professionals.',
    ],
    color: 'from-blue-500 to-indigo-600',
    icon: '💻',
  },
  {
    slug: 'cse-aiml',
    name: 'CSE (Artificial Intelligence & Machine Learning)',
    shortName: 'CSE (AI&ML)',
    school: 'engineering',
    intake: 120,
    established: 2020,
    description:
      'The CSE (AI&ML) department focuses on cutting-edge artificial intelligence and machine learning technologies. Students learn about deep learning, natural language processing, computer vision, and data-driven decision making. The curriculum is designed to meet the growing demand for AI professionals in the industry.',
    hodName: 'Dr. M. Ramesh',
    hodQualification: 'Ph.D., M.Tech (CSE)',
    vision:
      'To emerge as a premier department in AI & Machine Learning education, producing innovators who can leverage AI for societal benefit.',
    mission: [
      'To impart quality education in AI and Machine Learning with hands-on experience.',
      'To promote research in emerging areas of AI, Deep Learning, and NLP.',
      'To foster innovation and entrepreneurship through AI-driven solutions.',
      'To build strong industry connections for internships and placements.',
    ],
    color: 'from-purple-500 to-pink-600',
    icon: '🤖',
  },
  {
    slug: 'cse-ds',
    name: 'CSE (Data Science)',
    shortName: 'CSE (DS)',
    school: 'engineering',
    intake: 120,
    established: 2021,
    description:
      'The CSE (Data Science) program at NNRG prepares students to analyze and interpret complex data sets. The curriculum covers statistics, machine learning, big data analytics, data visualization, and database management. Students gain proficiency in tools like Python, R, Hadoop, and Tableau.',
    hodName: 'Dr. P. Venkatesh',
    hodQualification: 'Ph.D., M.Tech (CSE)',
    vision:
      'To be a leading department in Data Science education, empowering students to transform data into actionable insights.',
    mission: [
      'To provide comprehensive education in Data Science with emphasis on real-world applications.',
      'To encourage data-driven research and innovation.',
      'To collaborate with industry partners for practical learning experiences.',
      'To develop data scientists with strong analytical and ethical foundations.',
    ],
    color: 'from-cyan-500 to-blue-600',
    icon: '📊',
  },
  {
    slug: 'ece',
    name: 'Electronics and Communication Engineering',
    shortName: 'ECE',
    school: 'engineering',
    intake: 120,
    established: 2008,
    description:
      'The Department of Electronics and Communication Engineering offers a dynamic curriculum that covers VLSI design, embedded systems, signal processing, communication networks, and IoT. The department has well-equipped laboratories and experienced faculty dedicated to academic excellence.',
    hodName: 'Dr. B. Pradeep Kumar',
    hodQualification: 'Ph.D., M.Tech (ECE)',
    vision:
      'To be a nationally recognized department producing competent engineers in Electronics and Communication.',
    mission: [
      'To provide quality education with state-of-the-art laboratory facilities.',
      'To promote research and innovation in electronics and communication technologies.',
      'To establish strong industry partnerships for student development.',
      'To inculcate professional ethics and lifelong learning skills.',
    ],
    color: 'from-green-500 to-emerald-600',
    icon: '📡',
  },
  {
    slug: 'mechanical',
    name: 'Mechanical Engineering',
    shortName: 'ME',
    school: 'engineering',
    intake: 60,
    established: 2008,
    description:
      'The Mechanical Engineering department provides comprehensive education in design, manufacturing, thermal sciences, and industrial engineering. Students gain practical experience through well-equipped workshops and labs, industry visits, and project work.',
    hodName: 'Dr. S. Ramana Reddy',
    hodQualification: 'Ph.D., M.Tech (ME)',
    vision:
      'To develop globally competitive mechanical engineers with strong design, analysis, and manufacturing capabilities.',
    mission: [
      'To provide quality mechanical engineering education with practical exposure.',
      'To encourage research and development in emerging mechanical technologies.',
      'To promote industry-academia collaboration.',
      'To develop responsible engineers committed to sustainable development.',
    ],
    color: 'from-orange-500 to-red-600',
    icon: '⚙️',
  },
  {
    slug: 'civil',
    name: 'Civil Engineering',
    shortName: 'CE',
    school: 'engineering',
    intake: 60,
    established: 2008,
    description:
      'The Civil Engineering department equips students with knowledge in structural engineering, geotechnical engineering, transportation, water resources, and environmental engineering. The department emphasizes sustainable construction practices and modern design tools.',
    hodName: 'Dr. G. Nagaraju',
    hodQualification: 'Ph.D., M.Tech (Structural Engineering)',
    vision:
      'To produce competent civil engineers who contribute to sustainable infrastructure development.',
    mission: [
      'To impart quality education in civil engineering with focus on sustainability.',
      'To promote research in infrastructure and environmental engineering.',
      'To develop industry-ready professionals through practical training.',
      'To foster ethical practices in civil engineering.',
    ],
    color: 'from-yellow-500 to-orange-600',
    icon: '🏗️',
  },
  {
    slug: 'eee',
    name: 'Electrical and Electronics Engineering',
    shortName: 'EEE',
    school: 'engineering',
    intake: 60,
    established: 2008,
    description:
      'The EEE department offers education in power systems, electrical machines, control systems, power electronics, and renewable energy. Students are prepared for careers in the power sector, electronics industry, and research.',
    hodName: 'Dr. K. Madhavi',
    hodQualification: 'Ph.D., M.Tech (EEE)',
    vision:
      'To be a center of excellence in Electrical and Electronics Engineering, producing competent professionals for the power and electronics sectors.',
    mission: [
      'To provide quality education with modern laboratory facilities.',
      'To encourage research in renewable energy and smart grid technologies.',
      'To promote industry interaction for student development.',
      'To develop ethically responsible electrical engineers.',
    ],
    color: 'from-amber-500 to-yellow-600',
    icon: '⚡',
  },
  {
    slug: 'it',
    name: 'Information Technology',
    shortName: 'IT',
    school: 'engineering',
    intake: 60,
    established: 2008,
    description:
      'The IT department focuses on software development, web technologies, networking, cybersecurity, and cloud computing. Students gain comprehensive knowledge in information systems management and emerging IT trends.',
    hodName: 'Dr. R. Vijaya Kumar',
    hodQualification: 'Ph.D., M.Tech (IT)',
    vision:
      'To produce IT professionals who are innovative, adaptable, and ready to meet global technological challenges.',
    mission: [
      'To provide quality IT education with emphasis on practical skills.',
      'To promote research in emerging IT domains.',
      'To foster industry partnerships for real-world learning.',
      'To develop ethical IT professionals with leadership skills.',
    ],
    color: 'from-teal-500 to-cyan-600',
    icon: '🌐',
  },
  {
    slug: 'hs',
    name: 'Humanities & Sciences',
    shortName: 'H&S',
    school: 'engineering',
    intake: 0,
    established: 2008,
    description:
      'The Department of Humanities and Sciences provides the foundational courses in Mathematics, Physics, Chemistry, English, and Management for all engineering programs. The department plays a vital role in building strong fundamentals for engineering education.',
    hodName: 'Dr. L. Padmavathi',
    hodQualification: 'Ph.D. (Mathematics)',
    vision:
      'To provide strong foundational education that supports engineering learning and personal development.',
    mission: [
      'To deliver quality education in basic sciences and humanities.',
      'To support engineering departments with strong foundational courses.',
      'To promote communication skills and professional development.',
      'To encourage scientific temper and analytical thinking.',
    ],
    color: 'from-rose-500 to-pink-600',
    icon: '📚',
  },
  {
    slug: 'pharmacy',
    name: 'School of Pharmacy (B.Pharm)',
    shortName: 'B.Pharm',
    school: 'pharmacy',
    intake: 60,
    established: 2009,
    description:
      'The School of Pharmacy at NNRG offers a comprehensive B.Pharm program approved by PCI and affiliated to JNTUH. The program covers pharmaceutical chemistry, pharmacology, pharmaceutics, and pharmacognosy, preparing students for careers in the pharmaceutical industry, research, and healthcare.',
    hodName: 'Dr. V. Sridhar',
    hodQualification: 'Ph.D., M.Pharm',
    vision:
      'To be a premier institution in pharmaceutical education, producing competent pharmacists who contribute to healthcare.',
    mission: [
      'To provide quality pharmaceutical education with state-of-the-art facilities.',
      'To promote research in drug discovery and pharmaceutical sciences.',
      'To develop ethically responsible pharmacists.',
      'To foster industry collaboration for practical training.',
    ],
    color: 'from-green-500 to-teal-600',
    icon: '💊',
  },
  {
    slug: 'mba',
    name: 'School of Management Sciences (MBA)',
    shortName: 'MBA',
    school: 'management',
    intake: 60,
    established: 2009,
    description:
      'The School of Management Sciences offers an MBA program that develops future business leaders. The program covers finance, marketing, human resources, operations, and business analytics. Students benefit from case study methodology, industry interactions, and guest lectures from corporate leaders.',
    hodName: 'Dr. M. Suresh Babu',
    hodQualification: 'Ph.D., MBA',
    vision:
      'To develop ethical and socially responsible business leaders who contribute to organizational and national development.',
    mission: [
      'To provide quality management education with global perspective.',
      'To promote research in management and business studies.',
      'To build strong industry-academia linkages.',
      'To develop leadership, entrepreneurship, and communication skills.',
    ],
    color: 'from-indigo-500 to-purple-600',
    icon: '🎯',
  },
];

export function getDeptBySlug(slug: string): Department | undefined {
  return departments.find((d) => d.slug === slug);
}

export function getDeptsBySchool(school: string): Department[] {
  return departments.filter((d) => d.school === school);
}

export const deptSections = [
  { label: 'About Department', slug: 'about' },
  { label: 'Vision & Mission', slug: 'vision-mission' },
  { label: 'POs & PSOs', slug: 'pos-psos' },
  { label: 'Board of Studies', slug: 'board-of-studies' },
  { label: 'Course Structure', slug: 'course-structure' },
  { label: 'Course Outcomes', slug: 'course-outcomes' },
  { label: 'HOD Profile', slug: 'hod-profile' },
  { label: 'Department Faculty', slug: 'faculty' },
  { label: 'Department Labs', slug: 'labs' },
  { label: 'Department Activities', slug: 'activities' },
  { label: 'Faculty Achievements', slug: 'faculty-achievements' },
  { label: 'Student Achievements', slug: 'student-achievements' },
  { label: 'Feedback', slug: 'feedback' },
];
