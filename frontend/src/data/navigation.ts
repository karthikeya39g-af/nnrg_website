import type { NavItem } from '../types';

export const mainNavigation: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    href: '/about',
    children: [
      { label: 'About NNRG', href: '/about' },
      { label: 'Vision & Mission', href: '/about#vision-mission' },
      { label: "Chairman's Desk", href: '/about#chairman' },
      { label: "Director's Desk", href: '/about#director' },
      { label: 'Approvals & Affiliations', href: '/about#approvals' },
    ],
  },
  {
    label: 'Academics',
    href: '/academics',
    children: [
      { label: 'Courses Offered', href: '/academics' },
      { label: 'Admission Process', href: '/academics#admission' },
      { label: 'Fee Structure', href: '/academics#fees' },
      { label: 'Academic Calendars', href: '/academics#calendars' },
      { label: 'Examination Cell', href: '/academics#exams' },
      { label: 'Academic Regulations', href: '/academics#regulations' },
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
          { label: 'CSE (AI&ML)', href: '/programs/cse-aiml' },
          { label: 'CSE (DS)', href: '/programs/cse-ds' },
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
      { label: 'Digital Library', href: '/facilities#digital-library' },
      { label: 'Seminar Hall', href: '/facilities#seminar' },
      { label: 'Sports & Games', href: '/facilities#sports' },
      { label: 'Hostel', href: '/facilities#hostel' },
      { label: 'Transportation', href: '/facilities#transport' },
      { label: 'Cafeteria', href: '/facilities#cafeteria' },
    ],
  },
  {
    label: 'Placements',
    href: '/placements',
    children: [
      { label: 'Placement Cell', href: '/placements' },
      { label: 'Training & Placement Team', href: '/placements#team' },
      { label: 'Placement Records', href: '/placements#records' },
      { label: 'Internships', href: '/placements#internships' },
    ],
  },
  {
    label: 'Research',
    href: '/research',
    children: [
      { label: 'R&D Cell', href: '/research' },
      { label: 'IIC', href: '/research#iic' },
      { label: 'IIIC', href: '/research#iiic' },
      { label: 'MoUs', href: '/research#mous' },
    ],
  },
  { label: 'Gallery', href: '/gallery' },
  {
    label: 'Contact',
    href: '/contact',
    children: [
      { label: 'Contact Us', href: '/contact' },
      { label: 'Route Map', href: '/contact#route-map' },
      { label: 'FAQs', href: '/contact#faqs' },
    ],
  },
];
