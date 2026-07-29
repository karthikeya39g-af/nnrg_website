export interface FacultyMember {
  name: string;
  designation: string;
  qualification: string;
  specialization: string;
  experience: string;
  department: string;
  email?: string;
  phone?: string;
}

export const faculty: FacultyMember[] = [
  // CSE
  { name: 'Dr. K. Srinivasa Rao', designation: 'HOD & Professor', qualification: 'Ph.D., M.Tech (CSE)', specialization: 'Data Mining, Machine Learning', experience: '18 years', department: 'cse', email: 'hod.cse@nnrg.edu.in' },
  { name: 'Mrs. A. Swathi', designation: 'Assistant Professor', qualification: 'M.Tech (CSE)', specialization: 'Software Engineering, Web Technologies', experience: '8 years', department: 'cse' },
  { name: 'Mr. D. Ravi Kumar', designation: 'Assistant Professor', qualification: 'M.Tech (CSE)', specialization: 'Computer Networks, IoT', experience: '6 years', department: 'cse' },
  { name: 'Mrs. B. Lakshmi', designation: 'Assistant Professor', qualification: 'M.Tech (CSE)', specialization: 'Database Management, Cloud Computing', experience: '7 years', department: 'cse' },
  { name: 'Mr. P. Suresh Babu', designation: 'Associate Professor', qualification: 'M.Tech (CSE)', specialization: 'Operating Systems, Compiler Design', experience: '11 years', department: 'cse' },

  // CSE AI&ML
  { name: 'Dr. M. Ramesh', designation: 'HOD & Associate Professor', qualification: 'Ph.D., M.Tech (CSE)', specialization: 'Artificial Intelligence, Deep Learning', experience: '14 years', department: 'cse-aiml', email: 'hod.aiml@nnrg.edu.in' },
  { name: 'Mrs. N. Priya', designation: 'Assistant Professor', qualification: 'M.Tech (AI&ML)', specialization: 'NLP, Computer Vision', experience: '5 years', department: 'cse-aiml' },
  { name: 'Mr. K. Arun', designation: 'Assistant Professor', qualification: 'M.Tech (CSE)', specialization: 'Reinforcement Learning, Robotics', experience: '4 years', department: 'cse-aiml' },

  // CSE Data Science
  { name: 'Dr. P. Venkatesh', designation: 'HOD & Associate Professor', qualification: 'Ph.D., M.Tech (CSE)', specialization: 'Data Science, Big Data Analytics', experience: '12 years', department: 'cse-ds', email: 'hod.ds@nnrg.edu.in' },
  { name: 'Mrs. S. Kavitha', designation: 'Assistant Professor', qualification: 'M.Tech (Data Science)', specialization: 'Machine Learning, Visualization', experience: '5 years', department: 'cse-ds' },
  { name: 'Mr. V. Krishna', designation: 'Assistant Professor', qualification: 'M.Tech (CSE)', specialization: 'Python, R, Statistical Analysis', experience: '4 years', department: 'cse-ds' },

  // ECE
  { name: 'Dr. B. Pradeep Kumar', designation: 'HOD & Professor', qualification: 'Ph.D., M.Tech (ECE)', specialization: 'VLSI Design, Embedded Systems', experience: '16 years', department: 'ece', email: 'hod.ece@nnrg.edu.in' },
  { name: 'Mr. T. Suresh', designation: 'Assistant Professor', qualification: 'M.Tech (ECE)', specialization: 'Signal Processing, Communication Systems', experience: '7 years', department: 'ece' },
  { name: 'Mrs. R. Anusha', designation: 'Assistant Professor', qualification: 'M.Tech (VLSI)', specialization: 'VLSI, Digital Electronics', experience: '6 years', department: 'ece' },

  // Mechanical
  { name: 'Dr. S. Ramana Reddy', designation: 'HOD & Professor', qualification: 'Ph.D., M.Tech (ME)', specialization: 'Thermal Engineering, CAD/CAM', experience: '20 years', department: 'mechanical', email: 'hod.me@nnrg.edu.in' },
  { name: 'Mr. C. Venkat', designation: 'Associate Professor', qualification: 'M.Tech (ME)', specialization: 'Manufacturing Technology, Robotics', experience: '10 years', department: 'mechanical' },

  // Civil
  { name: 'Dr. G. Nagaraju', designation: 'HOD & Associate Professor', qualification: 'Ph.D., M.Tech (Structural)', specialization: 'Structural Engineering, Concrete Technology', experience: '15 years', department: 'civil', email: 'hod.ce@nnrg.edu.in' },
  { name: 'Mr. N. Shiva Kumar', designation: 'Assistant Professor', qualification: 'M.Tech (CE)', specialization: 'Geotechnical Engineering, Transportation', experience: '8 years', department: 'civil' },

  // EEE
  { name: 'Dr. K. Madhavi', designation: 'HOD & Professor', qualification: 'Ph.D., M.Tech (EEE)', specialization: 'Power Systems, Renewable Energy', experience: '17 years', department: 'eee', email: 'hod.eee@nnrg.edu.in' },
  { name: 'Mr. P. Raju', designation: 'Assistant Professor', qualification: 'M.Tech (EEE)', specialization: 'Power Electronics, Electric Drives', experience: '9 years', department: 'eee' },

  // IT
  { name: 'Dr. R. Vijaya Kumar', designation: 'HOD & Associate Professor', qualification: 'Ph.D., M.Tech (IT)', specialization: 'Cloud Computing, Cybersecurity', experience: '13 years', department: 'it', email: 'hod.it@nnrg.edu.in' },
  { name: 'Mrs. M. Sirisha', designation: 'Assistant Professor', qualification: 'M.Tech (IT)', specialization: 'Web Development, Networking', experience: '6 years', department: 'it' },

  // Pharmacy
  { name: 'Dr. V. Sridhar', designation: 'HOD & Professor', qualification: 'Ph.D., M.Pharm', specialization: 'Pharmacology, Drug Delivery', experience: '16 years', department: 'pharmacy', email: 'hod.pharm@nnrg.edu.in' },
  { name: 'Mrs. K. Padma', designation: 'Associate Professor', qualification: 'M.Pharm (Pharmaceutics)', specialization: 'Pharmaceutics, Pharmacognosy', experience: '10 years', department: 'pharmacy' },

  // MBA
  { name: 'Dr. M. Suresh Babu', designation: 'HOD & Professor', qualification: 'Ph.D., MBA', specialization: 'Finance, Strategic Management', experience: '18 years', department: 'mba', email: 'hod.mba@nnrg.edu.in' },
  { name: 'Mrs. R. Saritha', designation: 'Associate Professor', qualification: 'MBA (HR), M.Phil', specialization: 'Human Resources, OB', experience: '12 years', department: 'mba' },
];

export function getFacultyByDepartment(slug: string): FacultyMember[] {
  return faculty.filter((f) => f.department === slug);
}
