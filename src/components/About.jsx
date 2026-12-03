import React from 'react';
import { User, HeartHandshake } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/30 shadow-2xl text-center space-y-3 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950/80 border border-cyan-500/50 text-cyan-300 text-xs font-bold uppercase tracking-widest shadow-md">
            <User className="w-3.5 h-3.5 text-cyan-400" />
            <span>Profile & Background</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            About <span className="gradient-text">Jaan Brigith</span>
          </h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto">
            Front-end development and applied machine learning, with a focus on accessible, practical solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-3 glass-panel rounded-3xl p-6 border border-cyan-500/30 flex items-center justify-center relative overflow-hidden shadow-2xl">
            <div className="relative w-full max-w-64 aspect-[3/4] rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-neutral-900">
              <img
                src={`${import.meta.env.BASE_URL}projects/photo.jpg`}
                alt="Jaan Brigith I"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-9 glass-panel rounded-3xl p-8 sm:p-10 border border-cyan-500/30 shadow-2xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-slate-950/90 border border-cyan-500/40 text-cyan-400">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">Professional Summary</h3>
                <span className="text-xs text-cyan-300 font-mono font-semibold">Frontend | Python | Machine Learning</span>
              </div>
            </div>

            <blockquote className="text-slate-100 italic text-base sm:text-lg leading-relaxed border-l-4 border-cyan-500 pl-5 py-3 bg-slate-950/60 rounded-r-2xl">
              "MCA graduate eager to apply my technical skills, contribute to open-source projects, and grow as a developer in a collaborative team."
            </blockquote>

            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              I build responsive web interfaces with HTML, CSS, JavaScript, and React JS, and work with Python,
              MySQL, Git, GitHub, and VS Code. My project experience includes machine-learning-based cyber security
              operations and real-time facial emotion recognition using deep learning.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
