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
}

export interface FacultyMember {
  name: string;
  designation: string;
  qualification: string;
  specialization: string;
  experience: string;
  department: string;
  imageUrl?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface QuickLink {
  label: string;
  href: string;
  icon?: string;
  external?: boolean;
}

export interface EventItem {
  title: string;
  date: string;
  description: string;
  category: 'academic' | 'cultural' | 'sports' | 'placement' | 'seminar';
}

export interface StatItem {
  label: string;
  value: string;
  suffix?: string;
}

export interface DepartmentTab {
  label: string;
  slug: string;
  icon?: string;
}
