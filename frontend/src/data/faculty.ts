import type { FacultyMember } from '../types';

export const faculty: FacultyMember[] = [
  {
    name: 'Dr. K. Srinivasa Rao',
    designation: 'HOD & Professor',
    qualification: 'Ph.D., M.Tech (CSE)',
    specialization: 'Data Mining, Machine Learning',
    experience: '18 years',
    department: 'cse',
  },
  {
    name: 'Dr. M. Ramesh',
    designation: 'HOD & Associate Professor',
    qualification: 'Ph.D., M.Tech (CSE)',
    specialization: 'Artificial Intelligence, Deep Learning',
    experience: '14 years',
    department: 'cse-aiml',
  },
  {
    name: 'Dr. P. Venkatesh',
    designation: 'HOD & Associate Professor',
    qualification: 'Ph.D., M.Tech (CSE)',
    specialization: 'Data Science, Big Data Analytics',
    experience: '12 years',
    department: 'cse-ds',
  },
  {
    name: 'Dr. B. Pradeep Kumar',
    designation: 'HOD & Professor',
    qualification: 'Ph.D., M.Tech (ECE)',
    specialization: 'VLSI Design, Embedded Systems',
    experience: '16 years',
    department: 'ece',
  },
  {
    name: 'Dr. S. Ramana Reddy',
    designation: 'HOD & Professor',
    qualification: 'Ph.D., M.Tech (ME)',
    specialization: 'Thermal Engineering, CAD/CAM',
    experience: '20 years',
    department: 'mechanical',
  },
  {
    name: 'Dr. G. Nagaraju',
    designation: 'HOD & Associate Professor',
    qualification: 'Ph.D., M.Tech (Structural)',
    specialization: 'Structural Engineering, Concrete Technology',
    experience: '15 years',
    department: 'civil',
  },
  {
    name: 'Dr. K. Madhavi',
    designation: 'HOD & Professor',
    qualification: 'Ph.D., M.Tech (EEE)',
    specialization: 'Power Systems, Renewable Energy',
    experience: '17 years',
    department: 'eee',
  },
  {
    name: 'Dr. R. Vijaya Kumar',
    designation: 'HOD & Associate Professor',
    qualification: 'Ph.D., M.Tech (IT)',
    specialization: 'Cloud Computing, Cybersecurity',
    experience: '13 years',
    department: 'it',
  },
  {
    name: 'Mrs. A. Swathi',
    designation: 'Assistant Professor',
    qualification: 'M.Tech (CSE)',
    specialization: 'Software Engineering, Web Technologies',
    experience: '8 years',
    department: 'cse',
  },
  {
    name: 'Mr. D. Ravi Kumar',
    designation: 'Assistant Professor',
    qualification: 'M.Tech (CSE)',
    specialization: 'Computer Networks, IoT',
    experience: '6 years',
    department: 'cse',
  },
  {
    name: 'Mrs. N. Priya',
    designation: 'Assistant Professor',
    qualification: 'M.Tech (AI&ML)',
    specialization: 'NLP, Computer Vision',
    experience: '5 years',
    department: 'cse-aiml',
  },
  {
    name: 'Mr. T. Suresh',
    designation: 'Assistant Professor',
    qualification: 'M.Tech (ECE)',
    specialization: 'Signal Processing, Communication Systems',
    experience: '7 years',
    department: 'ece',
  },
];

export function getFacultyByDepartment(departmentSlug: string): FacultyMember[] {
  return faculty.filter((f) => f.department === departmentSlug);
}
