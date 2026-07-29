import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumb() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  if (pathnames.length === 0) return null;

  const formatLabel = (segment: string) => {
    const map: Record<string, string> = {
      about: 'About Us',
      academics: 'Academics',
      programs: 'Programs',
      facilities: 'Facilities',
      placements: 'Placements',
      research: 'Research & Innovation',
      gallery: 'Gallery',
      contact: 'Contact',
      cse: 'CSE',
      'cse-aiml': 'CSE (AI&ML)',
      'cse-ds': 'CSE (DS)',
      ece: 'ECE',
      mechanical: 'Mechanical',
      civil: 'Civil',
      eee: 'EEE',
      it: 'IT',
      hs: 'H&S',
      pharmacy: 'Pharmacy',
      mba: 'MBA',
      'vision-mission': 'Vision & Mission',
      'hod-profile': 'HOD Profile',
      faculty: 'Faculty',
      labs: 'Labs',
      curriculum: 'Curriculum',
      'course-outcomes': 'Course Outcomes',
      activities: 'Activities',
    };
    return map[segment] || segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
  };

  return (
    <nav className="bg-surface-alt border-b border-border" aria-label="Breadcrumb" id="breadcrumb">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ol className="flex items-center gap-1.5 py-3 text-sm overflow-x-auto scrollbar-hide">
          <li>
            <Link to="/" className="text-slate-400 hover:text-accent-blue transition-colors flex items-center gap-1">
              <Home className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Home</span>
            </Link>
          </li>
          {pathnames.map((segment, index) => {
            const href = `/${pathnames.slice(0, index + 1).join('/')}`;
            const isLast = index === pathnames.length - 1;
            return (
              <li key={href} className="flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-slate-300 flex-shrink-0" />
                {isLast ? (
                  <span className="text-primary font-medium truncate max-w-[200px]">
                    {formatLabel(segment)}
                  </span>
                ) : (
                  <Link to={href} className="text-slate-400 hover:text-accent-blue transition-colors truncate max-w-[200px]">
                    {formatLabel(segment)}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
