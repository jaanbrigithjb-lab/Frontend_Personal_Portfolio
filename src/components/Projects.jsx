import React, { useState } from 'react';
import { FolderGit2, ShieldCheck, ScanFace, Check, ExternalLink } from 'lucide-react';

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const projects = [
    {
      id: 'soc-framework',
      title: 'User-Centric Machine Learning Framework for Cyber Security Operations',
      category: 'Python | HTML | CSS | JavaScript',
      icon: ShieldCheck,
      description: 'A machine learning framework that helps Security Operations Center analysts interpret network activity and threat alerts more clearly.',
      highlights: [
        'Addressed high volumes of alerts and raw, difficult-to-interpret network records.',
        'Built Python workflows for data preprocessing, model training, and threat classification.',
        'Developed an HTML, CSS, and JavaScript interface for reviewing predictions and alerts.',
        'Presented results in a clear, role-friendly view to support SOC decision-making.',
      ],
      stack: ['Python', 'Machine Learning', 'HTML', 'CSS', 'JavaScript'],
    },
    {
      id: 'emotion-recognition',
      title: 'Realtime Emotion Recognition from Facial Expressions',
      category: 'Python | Deep Learning | React.js',
      icon: ScanFace,
      description: 'A real-time deep learning system that detects facial expressions from live webcam input and displays the emotion through a React interface.',
      highlights: [
        'Detected faces and classified happy, sad, angry, surprised, and neutral expressions.',
        'Used Python deep learning models for live webcam analysis.',
        'Built a React.js frontend for instant emotion display.',
        'Demonstrated use cases in education, customer experience, mental health monitoring, and human-computer interaction.',
      ],
      stack: ['Python', 'Deep Learning', 'React.js', 'Webcam'],
    },
  ];

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/30 shadow-2xl text-center space-y-3 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950/80 border border-cyan-500/50 text-cyan-300 text-xs font-bold uppercase tracking-widest">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Projects</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">Projects & <span className="gradient-text">Experience</span></h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto">Machine learning and deep learning solutions built for cyber security analysis and real-time facial emotion recognition.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {projects.map((project) => {
            const Icon = project.icon;
            const isSelected = selected === project.id;
            return (
              <article key={project.id} className={`glass-panel rounded-3xl p-6 sm:p-8 border shadow-2xl transition-all ${isSelected ? 'border-cyan-400/70' : 'border-white/15'}`}>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400"><Icon className="w-7 h-7" /></div>
                  <div>
                    <span className="text-xs font-mono text-cyan-300">{project.category}</span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-2">{project.title}</h3>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mt-5">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.stack.map((item) => <span key={item} className="px-2.5 py-1 rounded-md text-xs text-cyan-300 bg-cyan-500/10 border border-cyan-500/20">{item}</span>)}
                </div>
                {isSelected && (
                  <ul className="mt-6 pt-5 border-t border-white/10 space-y-2">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2 text-sm text-slate-200"><Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />{highlight}</li>
                    ))}
                  </ul>
                )}
                <button onClick={() => setSelected(isSelected ? null : project.id)} className="mt-6 px-5 py-2.5 rounded-full text-xs font-bold bg-slate-950 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/10 flex items-center gap-2">
                  {isSelected ? 'Hide Details' : 'View Project Details'} <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
