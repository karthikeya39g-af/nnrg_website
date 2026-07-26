import re
import os

filepath = '/home/karthikeya/Downloads/nnrg-campus-navigator/src/app/curriculum/page.tsx'

with open(filepath, 'r') as f:
    content = f.read()

# 1. Update ROADMAP_MILESTONES definition
old_milestones_start = 'const ROADMAP_MILESTONES = ['
old_milestones_end = 'const SKILL_BADGES = '

new_milestones_code = '''const ROADMAP_MILESTONES = [
  {
    year: "Year 1",
    title: "Foundation",
    color: "from-blue-400 to-blue-600",
    shadow: "shadow-blue-500/20",
    border: "border-blue-200",
    bg: "bg-blue-50/50",
    icon: Laptop,
    description: "Build a strong foundation in programming, mathematics, and problem-solving while developing analytical thinking and communication skills.",
    highlights: ["Programming Fundamentals", "Python Programming", "Data Structures", "Engineering Mathematics", "Communication Skills"],
    skills: ["Problem Solving", "Logical Thinking", "Python Development", "Algorithm Design", "Team Collaboration"],
    projects: ["Calculator App", "Student Record System", "CLI Applications", "Python Mini Projects"],
    careerFoundation: "This year prepares students with the core knowledge required for advanced subjects such as Java, Machine Learning, and Data Science."
  },
  {
    year: "Year 2",
    title: "Development",
    color: "from-purple-400 to-purple-600",
    shadow: "shadow-purple-500/20",
    border: "border-purple-200",
    bg: "bg-purple-50/50",
    icon: Code,
    description: "Transition into core software engineering concepts, database design, and object-oriented programming to build functional applications.",
    highlights: ["Java Programming", "Database Management", "Software Engineering", "Operating Systems", "Machine Learning Basics"],
    skills: ["Java", "SQL Database Design", "Software Architecture", "Web Development", "AI Fundamentals"],
    projects: ["Inventory Management System", "Full-stack Web App", "Sorting Visualizers", "Basic AI Models"],
    careerFoundation: "Provides the necessary architectural knowledge and database skills needed for advanced Big Data and scalable cloud systems."
  },
  {
    year: "Year 3",
    title: "AI & Analytics",
    color: "from-orange-400 to-orange-600",
    shadow: "shadow-orange-500/20",
    border: "border-orange-200",
    bg: "bg-orange-50/50",
    icon: Brain,
    description: "Dive deep into the world of Artificial Intelligence, exploring machine learning models, neural networks, and big data processing.",
    highlights: ["Machine Learning", "Deep Learning", "Big Data Analytics", "Cloud Computing", "Natural Language Processing"],
    skills: ["TensorFlow & Keras", "Data Mining", "Hadoop & Spark", "AWS / Azure Cloud", "NLP"],
    projects: ["Predictive ML Models", "Neural Network Classifiers", "Sentiment Analysis Tool", "Big Data Pipeline"],
    careerFoundation: "Directly translates to industry-ready skills for roles such as Data Scientist, ML Engineer, and AI Architect."
  },
  {
    year: "Year 4",
    title: "Career & Specialization",
    color: "from-emerald-400 to-emerald-600",
    shadow: "shadow-emerald-500/20",
    border: "border-emerald-200",
    bg: "bg-emerald-50/50",
    icon: Rocket,
    description: "Finalize your expertise with specialized electives, real-world industry internships, and a comprehensive major capstone project.",
    highlights: ["Predictive Analytics", "Professional Electives", "Capstone Project", "Industrial Internship", "Placement Preparation"],
    skills: ["Project Management", "Technical Research", "Product Development", "Interview Readiness", "System Design"],
    projects: ["Industry-sponsored Capstone", "Research Papers", "Production AI System", "Open Source Contributions"],
    careerFoundation: "Bridges the gap between academic learning and corporate environments, ensuring you are fully prepared for successful campus placements."
  }
];

'''

pattern_milestones = re.compile(re.escape(old_milestones_start) + r'.*?' + re.escape(old_milestones_end), re.DOTALL)
content = pattern_milestones.sub(new_milestones_code + old_milestones_end, content)

# 2. Add expanded state to component
comp_start = 'export default function CurriculumRoadmap() {'
new_comp_start = '''export default function CurriculumRoadmap() {
  const [expandedYear, setExpandedYear] = useState<number | null>(null);
'''
content = content.replace(comp_start, new_comp_start)

# 3. Replace the map rendering logic for ROADMAP_MILESTONES
render_start = '{ROADMAP_MILESTONES.map((year, idx) => {'
render_end = '{/* Skill Progression Badges'

new_render_code = '''{ROADMAP_MILESTONES.map((year, idx) => {
                const isEven = idx % 2 === 0;
                const isExpanded = expandedYear === idx;
                
                return (
                  <div key={idx} className="relative flex flex-col md:flex-row items-center w-full group">
                    
                    {/* Timeline Node */}
                    <div className={`absolute left-8 md:left-1/2 w-12 h-12 -translate-x-1/2 bg-white rounded-full border-4 ${isExpanded ? year.border : 'border-gray-200'} flex items-center justify-center shadow-lg z-20 group-hover:scale-125 transition-all duration-300 ${isExpanded ? 'scale-125 shadow-' + year.color.split('-')[1] + '-500/50' : ''}`}>
                      <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${year.color}`} />
                    </div>

                    {/* Desktop Layout */}
                    <div className={`hidden md:flex w-full ${isEven ? "justify-start" : "justify-end"}`}>
                      <div className={`w-5/12 ${isEven ? "pr-12" : "pl-12"}`}>
                        <motion.div 
                          initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: "-100px" }}
                          transition={{ duration: 0.6 }}
                          className={`bg-white/90 backdrop-blur-xl border p-8 rounded-3xl transition-all duration-300 relative overflow-hidden ${isExpanded ? year.border + ' shadow-2xl ' + year.shadow + ' -translate-y-2' : 'border-gray-200 shadow-md hover:-translate-y-1 hover:shadow-lg'}`}
                        >
                          <div className={`absolute top-0 ${isEven ? 'right-0' : 'left-0'} w-48 h-48 bg-gradient-to-br ${year.color} rounded-full blur-3xl transition-opacity duration-300 ${isExpanded ? 'opacity-10' : 'opacity-5'}`} />
                          
                          <div className={`flex items-center gap-4 mb-4`}>
                            <div className={`p-4 rounded-2xl ${year.bg} text-gray-900`}>
                              <year.icon size={32} />
                            </div>
                            <div>
                              <h3 className="text-3xl font-black text-gray-900">{year.year}</h3>
                              <p className={`font-bold bg-clip-text text-transparent bg-gradient-to-r ${year.color}`}>{year.title}</p>
                            </div>
                          </div>

                          <p className="text-gray-600 mb-6 font-medium leading-relaxed">{year.description}</p>
                          
                          {/* Collapsed/Expanded Content */}
                          <div className="mb-8">
                            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">{isExpanded ? 'Semester Highlights' : 'Highlights'}</h4>
                            <ul className="space-y-2">
                              {year.highlights.map((hlt, i) => (
                                <li key={i} className={`flex items-center gap-3 text-gray-800 font-medium`}>
                                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${year.color}`} />
                                  <span>{hlt}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.4, ease: "easeInOut" }}
                                className="overflow-hidden border-t border-gray-100 pt-6 mt-6"
                              >
                                <div className="space-y-6">
                                  <div>
                                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Skills You'll Gain</h4>
                                    <div className="flex flex-wrap gap-2">
                                      {year.skills.map((skill, i) => (
                                        <span key={i} className={`px-3 py-1.5 rounded-full text-sm font-bold border ${year.border} ${year.bg} text-gray-800`}>
                                          {skill}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                  
                                  <div>
                                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Mini Projects</h4>
                                    <ul className="space-y-2">
                                      {year.projects.map((proj, i) => (
                                        <li key={i} className={`flex items-center gap-2 text-gray-700 font-medium`}>
                                          <CheckCircle size={14} className="text-gray-400" />
                                          <span>{proj}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>

                                  <div>
                                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Career Foundation</h4>
                                    <p className="text-gray-600 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                      {year.careerFoundation}
                                    </p>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                          
                          <button 
                            onClick={() => setExpandedYear(isExpanded ? null : idx)} 
                            className={`mt-4 px-6 py-3 rounded-full border border-gray-200 text-sm font-bold text-gray-700 hover:text-white hover:bg-gray-900 transition-colors w-full flex justify-center items-center gap-2`}
                          >
                            {isExpanded ? 'Show Less ↑' : 'View Complete Curriculum ↓'}
                          </button>
                        </motion.div>
                      </div>
                    </div>
                    
                    {/* Mobile Layout */}
                    <div className="md:hidden w-full pl-20 pr-4">
                      <motion.div 
                          initial={{ opacity: 0, x: 50 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          className={`bg-white/95 backdrop-blur-md border p-6 rounded-3xl transition-all duration-300 relative overflow-hidden ${isExpanded ? year.border + ' shadow-xl ' + year.shadow : 'border-gray-200 shadow-md'}`}
                        >
                          <div className="flex items-center gap-4 mb-4">
                            <div className={`p-3 rounded-2xl ${year.bg} text-gray-900`}>
                              <year.icon size={24} />
                            </div>
                            <div>
                              <h3 className="text-2xl font-black text-gray-900">{year.year}</h3>
                              <p className={`font-bold text-sm bg-clip-text text-transparent bg-gradient-to-r ${year.color}`}>{year.title}</p>
                            </div>
                          </div>
                          
                          <p className="text-gray-600 text-sm mb-6 font-medium">{year.description}</p>

                          <div className="mb-6">
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">{isExpanded ? 'Semester Highlights' : 'Highlights'}</h4>
                            <ul className="space-y-2">
                              {year.highlights.map((hlt, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-700 font-medium text-sm">
                                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${year.color}`} />
                                  <span>{hlt}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.4 }}
                                className="overflow-hidden border-t border-gray-100 pt-6 mt-6"
                              >
                                <div className="space-y-6">
                                  <div>
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Skills You'll Gain</h4>
                                    <div className="flex flex-wrap gap-2">
                                      {year.skills.map((skill, i) => (
                                        <span key={i} className={`px-2 py-1 rounded-full text-xs font-bold border ${year.border} ${year.bg} text-gray-800`}>
                                          {skill}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                  
                                  <div>
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Mini Projects</h4>
                                    <ul className="space-y-2">
                                      {year.projects.map((proj, i) => (
                                        <li key={i} className={`flex items-center gap-2 text-gray-700 font-medium text-sm`}>
                                          <CheckCircle size={12} className="text-gray-400" />
                                          <span>{proj}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>

                                  <div>
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Career Foundation</h4>
                                    <p className="text-gray-600 text-sm font-medium bg-gray-50 p-3 rounded-lg border border-gray-100">
                                      {year.careerFoundation}
                                    </p>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <button 
                            onClick={() => setExpandedYear(isExpanded ? null : idx)} 
                            className={`mt-4 px-4 py-3 rounded-xl border border-gray-200 text-sm font-bold text-gray-700 hover:text-white hover:bg-gray-900 transition-colors w-full flex justify-center items-center gap-2`}
                          >
                            {isExpanded ? 'Show Less ↑' : 'View Complete Curriculum ↓'}
                          </button>
                      </motion.div>
                    </div>

                  </div>
                );
              })}
            </div>
            
            '''

pattern_render = re.compile(re.escape(render_start) + r'.*?' + re.escape(render_end), re.DOTALL)
content = pattern_render.sub(new_render_code + render_end, content)

with open(filepath, 'w') as f:
    f.write(content)

print("Page successfully updated for interactive cards!")
