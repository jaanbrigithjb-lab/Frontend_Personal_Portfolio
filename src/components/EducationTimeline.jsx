import React from 'react';
import { GraduationCap, Calendar, Building2 } from 'lucide-react';

export default function EducationTimeline() {
  const educationData = [
    {
      degree: 'Master of Computer Application',
      institution: 'Nandha Engineering College',
      period: '2024 - 2026',
      gpa: '6.68',
    },
    {
      degree: 'Bachelor of Computer Application',
      institution: 'Shree Venkateshwara Arts and Science College',
      period: '2021 - 2024',
      gpa: '5.77',
    },
  ];

  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-purple-500/30 shadow-2xl text-center space-y-3 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950/80 border border-purple-500/50 text-purple-300 text-xs font-bold uppercase tracking-widest">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Qualifications</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">Education <span className="gradient-text">Journey</span></h2>
        </div>

        <div className="grid gap-6 max-w-4xl mx-auto">
          {educationData.map((item) => (
            <article key={item.degree} className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/15 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono px-3 py-1 rounded-full border border-cyan-500/30 text-cyan-300">CGPA: {item.gpa}</span>
                <span className="text-xs font-mono text-slate-200 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                  {item.period}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-5">{item.degree}</h3>
              <p className="text-sm text-slate-200 flex items-center gap-2 mt-2">
                <Building2 className="w-4 h-4 text-purple-400" />
                {item.institution}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
