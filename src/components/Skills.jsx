import React, { useState } from 'react';
import { Cpu, Layout, Terminal, Atom, Database, GitBranch, Code2, BrainCircuit } from 'lucide-react';

export default function Skills() {
  const [filter, setFilter] = useState('all');
  const skillsData = [
    { name: 'HTML', category: 'web', icon: Layout, desc: 'Semantic structure and accessible web markup.', pills: ['Semantic HTML', 'Forms', 'Accessibility'] },
    { name: 'CSS', category: 'web', icon: Layout, desc: 'Responsive layouts and modern interface styling.', pills: ['Responsive Design', 'Flexbox', 'Grid'] },
    { name: 'JavaScript', category: 'web', icon: Terminal, desc: 'Core web scripting for interactive experiences.', pills: ['ES6+', 'DOM', 'Async JavaScript'] },
    { name: 'React JS', category: 'web', icon: Atom, desc: 'Component-based frontend application development.', pills: ['Components', 'Hooks', 'State'] },
    { name: 'Python', category: 'programming', icon: Code2, desc: 'Machine learning, preprocessing, modeling, and scripting.', pills: ['Python', 'Deep Learning', 'ML'] },
    { name: 'MySQL', category: 'database', icon: Database, desc: 'Relational database querying and data storage.', pills: ['SQL', 'Queries', 'Tables'] },
    { name: 'Git / GitHub', category: 'tools', icon: GitBranch, desc: 'Version control and collaborative source-code workflows.', pills: ['Git', 'GitHub', 'Version Control'] },
    { name: 'VS Code', category: 'tools', icon: Cpu, desc: 'Development, debugging, and project workflow environment.', pills: ['Editor', 'Extensions', 'Debugging'] },
  ];

  const categories = [
    { id: 'all', label: 'All Skills' },
    { id: 'web', label: 'Web Languages' },
    { id: 'programming', label: 'Programming' },
    { id: 'database', label: 'Database' },
    { id: 'tools', label: 'Tools' },
  ];
  const filteredSkills = filter === 'all' ? skillsData : skillsData.filter((skill) => skill.category === filter);

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/30 shadow-2xl text-center space-y-3 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950/80 border border-cyan-500/50 text-cyan-300 text-xs font-bold uppercase tracking-widest">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">Skills & <span className="gradient-text">Technologies</span></h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto">Frontend development, Python, databases, machine learning, and developer tools.</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {categories.map((category) => (
            <button key={category.id} onClick={() => setFilter(category.id)} className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${filter === category.id ? 'bg-cyan-500 text-slate-950 border-cyan-400' : 'bg-slate-950/80 text-slate-300 border-white/15 hover:border-cyan-500/50'}`}>
              {category.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredSkills.map((skill) => {
            const Icon = skill.icon;
            return (
              <article key={skill.name} className="glass-panel rounded-2xl p-6 border border-white/15 hover:border-cyan-500/50 transition-colors">
                <Icon className="w-8 h-8 text-cyan-400 mb-4" />
                <h3 className="text-lg font-bold text-white">{skill.name}</h3>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">{skill.desc}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {skill.pills.map((pill) => <span key={pill} className="px-2 py-1 rounded-md text-[11px] text-cyan-300 bg-cyan-500/10 border border-cyan-500/20">{pill}</span>)}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
