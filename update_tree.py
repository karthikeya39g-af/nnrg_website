import re
import os

filepath = '/home/karthikeya/Downloads/nnrg-campus-navigator/src/app/curriculum/page.tsx'

with open(filepath, 'r') as f:
    content = f.read()

# 1. Add state to component
# Search for `const [expandedYear, setExpandedYear] = useState<number | null>(null);`
# and add `const [hoveredCareer, setHoveredCareer] = useState<string | null>(null);`
state_pattern = 'const [expandedYear, setExpandedYear] = useState<number | null>(null);'
new_state = 'const [expandedYear, setExpandedYear] = useState<number | null>(null);\n  const [hoveredCareer, setHoveredCareer] = useState<string | null>(null);'
content = content.replace(state_pattern, new_state)

# 2. Add CAREERS mapping outside component
careers_data = '''
const CAREERS = [
  { id: 'ds', title: 'Data Scientist', branch: 'Machine Learning', trunk: ['Data Structures', 'Algorithms', 'DBMS', 'Java', 'Operating Systems', 'Networks'] },
  { id: 'mle', title: 'ML Engineer', branch: 'Deep Learning', trunk: ['Data Structures', 'Algorithms', 'DBMS', 'Java', 'Operating Systems', 'Networks'] },
  { id: 'aia', title: 'AI Architect', branch: 'Artificial Intelligence', trunk: ['Data Structures', 'Algorithms', 'DBMS', 'Java', 'Operating Systems', 'Networks'] },
  { id: 'da', title: 'Data Analyst', branch: 'Data Visualization', trunk: ['Data Structures', 'Algorithms', 'DBMS', 'Java', 'Operating Systems', 'Networks'] },
  { id: 'de', title: 'Data Engineer', branch: 'Big Data Analytics', trunk: ['Data Structures', 'Algorithms', 'DBMS', 'Java', 'Operating Systems', 'Networks'] },
  { id: 'cae', title: 'Cloud AI Engineer', branch: 'Cloud Computing', trunk: ['Data Structures', 'Algorithms', 'DBMS', 'Java', 'Operating Systems', 'Networks'] },
];
'''
content = content.replace('const SKILL_BADGES = ', careers_data + '\nconst SKILL_BADGES = ')

# 3. Replace Tree section
start_marker = '{/* 4. DATA SCIENCE CAREER TREE */}'
end_marker = '{/* 5. SKILLS YOU\'LL MASTER */}'

new_tree_section = '''
      {/* 4. DIGITAL CAREER TREE */}
      <section className="w-full py-32 bg-gray-900 relative overflow-hidden">
        
        {/* Environment Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-gray-900 to-gray-900" />
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)', backgroundSize: '32px 32px' }} />
          {/* Animated waves/lines */}
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute top-[20%] left-[10%] w-64 h-64 border border-blue-500/20 rounded-full blur-sm" />
          <motion.div animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="absolute bottom-[20%] right-[10%] w-96 h-96 border border-purple-500/10 rounded-full blur-md" />
        </div>

        <div className="w-full px-6 md:px-12 lg:px-24 text-center mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-extrabold font-poppins text-white mb-4">Tree of Knowledge</h2>
            <p className="text-lg md:text-xl text-blue-200 max-w-2xl mx-auto mb-20">Hover over any career to illuminate the complete learning path from the roots to your future.</p>
          </motion.div>
          
          <div className="relative flex flex-col items-center w-full max-w-6xl mx-auto overflow-visible pb-8">
            
            {/* SVG Background Lines linking the tree (Desktop) */}
            <div className="hidden lg:block absolute inset-0 pointer-events-none z-0">
               <svg className="w-full h-full" viewBox="0 0 1000 800" preserveAspectRatio="none">
                 {/* Trunk Line */}
                 <motion.path 
                   d="M 500 800 L 500 350" 
                   stroke={hoveredCareer ? "url(#glowGradient)" : "rgba(255,255,255,0.1)"} 
                   strokeWidth={hoveredCareer ? 8 : 4} 
                   className="transition-all duration-300"
                 />
                 
                 {/* Branch Lines */}
                 {[
                   { id: 'ds', path: "M 500 350 C 400 300, 200 250, 150 150" },
                   { id: 'mle', path: "M 500 350 C 450 300, 300 250, 300 150" },
                   { id: 'aia', path: "M 500 350 C 480 300, 450 250, 450 150" },
                   { id: 'cae', path: "M 500 350 C 520 300, 550 250, 550 150" },
                   { id: 'da', path: "M 500 350 C 550 300, 700 250, 700 150" },
                   { id: 'de', path: "M 500 350 C 600 300, 800 250, 850 150" }
                 ].map((branch, i) => (
                   <motion.path 
                     key={i}
                     d={branch.path} 
                     fill="none"
                     stroke={hoveredCareer === branch.id ? "url(#glowGradient)" : "rgba(255,255,255,0.1)"} 
                     strokeWidth={hoveredCareer === branch.id ? 6 : 2} 
                     className="transition-all duration-300"
                   />
                 ))}

                 <defs>
                   <linearGradient id="glowGradient" x1="0" y1="1" x2="0" y2="0">
                     <stop offset="0%" stopColor="#3b82f6" />
                     <stop offset="50%" stopColor="#a855f7" />
                     <stop offset="100%" stopColor="#06b6d4" />
                   </linearGradient>
                 </defs>
               </svg>
            </div>

            <div className="flex flex-col-reverse items-center w-full relative z-10 gap-16 lg:gap-8">
              
              {/* 1. ROOTS (Programming Foundation) */}
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`bg-gray-900/80 backdrop-blur-md border border-gray-800 rounded-3xl p-8 w-full max-w-3xl shadow-2xl transition-all duration-300 ${hoveredCareer ? 'shadow-blue-500/20 border-blue-500/50' : ''}`}
              >
                <div className="flex items-center justify-center gap-3 mb-6">
                  <div className={`w-3 h-3 rounded-full bg-blue-500 ${hoveredCareer ? 'animate-ping' : ''}`} />
                  <h3 className="text-2xl font-bold text-white tracking-widest uppercase">Programming Foundation</h3>
                  <div className={`w-3 h-3 rounded-full bg-blue-500 ${hoveredCareer ? 'animate-ping' : ''}`} />
                </div>
                <div className="flex flex-wrap justify-center gap-4">
                  {['Python Programming', 'Problem Solving', 'Mathematics', 'Logical Thinking', 'Programming Fundamentals'].map((root, i) => (
                    <span key={i} className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors duration-300 ${hoveredCareer ? 'bg-blue-500/20 text-blue-200 border border-blue-500/30' : 'bg-gray-800 text-gray-400 border border-gray-700'}`}>
                      {root}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* 2. TRUNK (Core CS) */}
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                whileInView={{ opacity: 1, height: 'auto' }}
                viewport={{ once: true }}
                className="flex flex-col items-center gap-4 py-8 relative"
              >
                <div className={`absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-32 bg-gradient-to-t from-blue-500/5 to-purple-500/5 rounded-full blur-xl transition-opacity duration-300 ${hoveredCareer ? 'opacity-100' : 'opacity-0'}`} />
                
                <h3 className="text-xl font-bold text-purple-300 mb-2 uppercase tracking-widest">Core Computer Science</h3>
                
                {['Data Structures', 'Algorithms', 'DBMS', 'Java', 'Operating Systems', 'Networks'].map((subject, i) => (
                  <div key={i} className={`px-8 py-3 rounded-xl border text-base font-bold transition-all duration-300 backdrop-blur-sm ${hoveredCareer ? 'bg-purple-500/20 text-purple-100 border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.3)] scale-105' : 'bg-gray-800/80 text-gray-400 border-gray-700'}`}>
                    {subject}
                  </div>
                ))}
              </motion.div>

              {/* 3 & 4. BRANCHES & LEAVES (Careers) */}
              <motion.div 
                initial={{ opacity: 0, y: -50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="w-full mt-12"
              >
                <div className="flex flex-wrap justify-center gap-6 lg:gap-4 relative z-20">
                  {CAREERS.map((career) => {
                    const isHovered = hoveredCareer === career.id;
                    const isOtherHovered = hoveredCareer !== null && hoveredCareer !== career.id;
                    
                    return (
                      <div 
                        key={career.id}
                        onMouseEnter={() => setHoveredCareer(career.id)}
                        onMouseLeave={() => setHoveredCareer(null)}
                        className={`flex flex-col items-center cursor-pointer transition-all duration-300 ${isHovered ? 'scale-110 z-30' : isOtherHovered ? 'opacity-30 scale-95' : 'hover:scale-105'}`}
                      >
                        {/* The Career Leaf */}
                        <div className={`bg-gray-900/90 backdrop-blur-xl border-2 rounded-2xl p-6 w-40 h-40 flex flex-col items-center justify-center text-center shadow-xl transition-all duration-300 ${isHovered ? 'border-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.4)]' : 'border-gray-700'}`}>
                          <div className={`w-12 h-12 rounded-full mb-3 flex items-center justify-center transition-colors duration-300 ${isHovered ? 'bg-cyan-500/20 text-cyan-300' : 'bg-gray-800 text-gray-500'}`}>
                            <Briefcase size={24} />
                          </div>
                          <h4 className={`font-bold text-sm ${isHovered ? 'text-white' : 'text-gray-300'}`}>{career.title}</h4>
                        </div>
                        
                        {/* The Branch Label */}
                        <div className={`mt-4 px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${isHovered ? 'bg-cyan-500 text-gray-900 shadow-[0_0_15px_rgba(6,182,212,0.5)]' : 'bg-gray-800 text-gray-500'}`}>
                          {career.branch}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

      {/* 5. SKILLS YOU'LL MASTER */}
'''

pattern = re.compile(re.escape(start_marker) + r'.*?' + re.escape(end_marker), re.DOTALL)
content = pattern.sub(new_tree_section, content)

with open(filepath, 'w') as f:
    f.write(content)

print("Career Tree successfully implemented!")
