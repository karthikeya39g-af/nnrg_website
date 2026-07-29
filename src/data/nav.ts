export interface NavChild {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: (NavChild & { children?: NavChild[] })[];
}

export const mainNav: NavItem[] = [
  {
    label: 'About Us',
    href: '/about',
    children: [
      { label: 'About NNRG', href: '/about' },
      { label: 'Vision, Mission & Values', href: '/about/vision-mission' },
      {
        label: 'Administration',
        href: '/about/administration',
        children: [
          { label: "Chairman's Desk", href: '/about/administration#chairman' },
          { label: "Director's Desk", href: '/about/administration#director' },
          { label: "Dean's Desk", href: '/about/administration#dean' },
        ],
      },
      {
        label: 'Approvals & Affiliations',
        href: '/about/approvals',
        children: [
          { label: 'UGC', href: '/about/approvals#ugc' },
          { label: 'AICTE', href: '/about/approvals#aicte' },
          { label: 'PCI', href: '/about/approvals#pci' },
          { label: 'JNTUH', href: '/about/approvals#jntuh' },
        ],
      },
      { label: 'Mandatory Disclosure', href: 'https://nnrg.edu.in/PDF/Mandatory_Disclosure_NNRG_UP.pdf' },
    ],
  },
  {
    label: 'Academics',
    href: '/academics',
    children: [
      { label: 'Courses Offered', href: '/academics#courses' },
      { label: 'Admission Process', href: '/academics#admission' },
      { label: 'Fee Structure', href: '/academics#fees' },
      { label: 'Academic Calendars', href: '/academics#calendars' },
      {
        label: 'Examination Cell',
        href: '/academics/exam-cell',
        children: [
          { label: 'About Exam Cell', href: '/academics/exam-cell#about' },
          { label: 'Time Tables', href: '/academics/exam-cell#timetables' },
          { label: 'Results', href: '/academics/exam-cell#results' },
          { label: 'Downloads', href: '/academics/exam-cell#downloads' },
        ],
      },
      { label: 'Academic Regulations', href: '/academics/regulations' },
      { label: 'Curriculum Roadmap', href: '/curriculum' },
      { label: 'Committees', href: '/academics#committees' },
    ],
  },
  {
    label: 'Programs',
    href: '/programs',
    children: [
      {
        label: 'School of Engineering',
        href: '/programs',
        children: [
          { label: 'CSE', href: '/programs/cse' },
          { label: 'CSE (AI & ML)', href: '/programs/cse-aiml' },
          { label: 'CSE (Data Science)', href: '/programs/cse-ds' },
          { label: 'ECE', href: '/programs/ece' },
          { label: 'Mechanical', href: '/programs/mechanical' },
          { label: 'Civil', href: '/programs/civil' },
          { label: 'EEE', href: '/programs/eee' },
          { label: 'IT', href: '/programs/it' },
          { label: 'H&S', href: '/programs/hs' },
        ],
      },
      { label: 'School of Pharmacy', href: '/programs/pharmacy' },
      { label: 'School of Management (MBA)', href: '/programs/mba' },
    ],
  },
  {
    label: 'Facilities',
    href: '/facilities',
    children: [
      { label: 'Central Library', href: '/facilities#library' },
      { label: 'Digital Library', href: '/facilities#digital' },
      { label: 'Seminar Hall', href: '/facilities#seminar' },
      { label: 'Sports & Games', href: '/facilities#sports' },
      { label: 'Girls Hostel', href: '/facilities#hostel' },
      { label: 'Transportation', href: '/facilities#transport' },
      { label: 'Cafeteria', href: '/facilities#cafeteria' },
      { label: 'NCC / NSS', href: '/facilities#ncc-nss' },
      { label: 'Clubs', href: '/facilities#clubs' },
    ],
  },
  {
    label: 'Placements',
    href: '/placements',
    children: [
      { label: 'Placement Cell', href: '/placements#cell' },
      { label: 'Training & Placement Team', href: '/placements#team' },
      { label: 'Placement Records', href: '/placements/records' },
      { label: 'Internships', href: '/placements/internships' },
    ],
  },
  {
    label: 'Research & Innovation',
    href: '/research',
    children: [
      { label: 'R&D Cell', href: '/research#rnd' },
      { label: 'IIC', href: '/research#iic' },
      { label: 'IIIC', href: '/research#iiic' },
      { label: 'MoUs', href: '/research#mous' },
      { label: 'Latest Events', href: '/research#events' },
    ],
  },
  {
    label: 'IQAC',
    href: '/iqac',
    children: [
      { label: 'About IQAC', href: '/iqac#about' },
      { label: 'Vision & Mission', href: '/iqac#vision' },
      { label: 'Initiations', href: '/iqac#initiations' },
      { label: 'AQAR Data', href: '/iqac#aqar' },
    ],
  },
  {
    label: 'More',
    href: '/gallery',
    children: [
      { label: 'Gallery', href: '/gallery' },
      { label: 'NIRF', href: '/nirf' },
      { label: 'NBA', href: '/nba' },
      { label: 'NAAC', href: '/naac' },
      { label: 'Webmail', href: 'https://webmail1.hostinger.in' },
      { label: 'ERP Portal', href: 'https://nnrg.beessoftware.cloud/CloudilyaUnited' },
    ],
  },
  { label: 'Contact', href: '/contact' },
];
