import React, { useState } from 'react';
import { FileText, Download, Eye, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export default function ResumeSection() {
  const [viewMode, setViewMode] = useState('sheet');
  const resumeUrl = `${import.meta.env.BASE_URL}New_Resume.pdf`;

  return (
    <section id="resume" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/30 shadow-2xl text-center space-y-3 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950/80 border border-cyan-500/50 text-cyan-300 text-xs font-bold uppercase tracking-widest">
            <FileText className="w-3.5 h-3.5" />
            <span>Official CV</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">Official <span className="gradient-text">Resume</span></h2>
        </div>

        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-4 glass-panel p-4 rounded-2xl border border-white/15">
          <div className="flex gap-2">
            <button onClick={() => setViewMode('sheet')} className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 ${viewMode === 'sheet' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-900 text-slate-200'}`}>
              <Eye className="w-4 h-4" /> Interactive CV
            </button>
            <button onClick={() => setViewMode('pdf')} className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 ${viewMode === 'pdf' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-900 text-slate-200'}`}>
              <FileText className="w-4 h-4" /> PDF
            </button>
          </div>
          <a href={resumeUrl} download="Jaan_Brigith_I_Resume.pdf" className="px-4 py-2.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-bold flex items-center gap-2">
            <Download className="w-4 h-4" /> Download CV
          </a>
        </div>

        <div className="max-w-4xl mx-auto">
          {viewMode === 'sheet' ? (
            <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-cyan-500/30 space-y-8 text-slate-200">
              <header className="border-b border-white/15 pb-6 text-center space-y-3">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white">JAAN BRIGITH I</h1>
                <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-300">
                  <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-cyan-400" /> +91 9842295963</span>
                  <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-cyan-400" /> jaanbrigithjb@gmail.com</span>
                  <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-cyan-400" /> Erode, Tamil Nadu, India</span>
                </div>
                <div className="flex justify-center gap-4 text-xs text-cyan-400"><span>LinkedIn</span><span>GitHub</span></div>
              </header>

              <section className="space-y-2">
                <h2 className="text-xs font-mono font-bold text-cyan-400 border-b border-cyan-500/30 pb-1">SUMMARY</h2>
                <p className="text-sm leading-relaxed">MCA graduate with a strong foundation in front-end development using HTML, CSS, JavaScript, and React JS, along with working knowledge of Python. Hands-on experience building projects in machine learning and deep learning, including a cyber security framework and a real-time facial emotion recognition system. Eager to apply my technical skills, contribute to open-source projects, and grow as a developer in a collaborative team.</p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xs font-mono font-bold text-cyan-400 border-b border-cyan-500/30 pb-1">SKILLS</h2>
                <p className="text-sm"><b>Web Languages:</b> HTML, CSS, JS, ReactJS</p>
                <p className="text-sm"><b>Programming Languages:</b> Python</p>
                <p className="text-sm"><b>Database:</b> MySQL</p>
                <p className="text-sm"><b>Tools:</b> Git/GitHub, VS Code</p>
              </section>

              <section className="space-y-4">
                <h2 className="text-xs font-mono font-bold text-cyan-400 border-b border-cyan-500/30 pb-1">PROJECTS</h2>
                <div>
                  <h3 className="font-bold text-white">A User Centric Machine Learning Framework For Cyber Security Operation Center</h3>
                  <ul className="list-disc pl-5 mt-2 text-sm space-y-1 text-slate-300">
                    <li>Addressed high-volume SOC alerts and raw, difficult-to-interpret network activity records.</li>
                    <li>Built a Python machine learning framework for preprocessing, model training, and threat classification.</li>
                    <li>Created an HTML, CSS, and JavaScript interface for reviewing predictions and alerts in a clear, role-friendly view.</li>
                    <li>Helped analysts identify suspicious activity faster and reduce manual workload.</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-white">Realtime Emotion Recognition From Facial Expression Using Deep Learning</h3>
                  <ul className="list-disc pl-5 mt-2 text-sm space-y-1 text-slate-300">
                    <li>Built a Python deep learning model to detect faces and classify happy, sad, angry, surprised, and neutral expressions from live webcam input.</li>
                    <li>Developed a React.js frontend that displays detected emotions instantly.</li>
                    <li>Demonstrated practical applications in education, customer experience, mental health monitoring, and human-computer interaction.</li>
                  </ul>
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="text-xs font-mono font-bold text-cyan-400 border-b border-cyan-500/30 pb-1">EDUCATION</h2>
                <p className="text-sm"><b>Master of Computer Application – CGPA: 6.68</b><br /><span className="text-slate-300">Nandha Engineering College — 2024-2026</span></p>
                <p className="text-sm"><b>Bachelor of Computer Application – CGPA: 5.77</b><br /><span className="text-slate-300">Shree Venkateshwara Arts and Science College — 2021-2024</span></p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xs font-mono font-bold text-cyan-400 border-b border-cyan-500/30 pb-1">CERTIFICATIONS</h2>
                <ul className="list-disc pl-5 text-sm space-y-1 text-slate-300">
                  <li>Frontend Developer (React) – HackerRank</li>
                  <li>MySQL (Intermediate) – HackerRank</li>
                  <li>Python (Basic) – HackerRank</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xs font-mono font-bold text-cyan-400 border-b border-cyan-500/30 pb-1 mb-2">LANGUAGES</h2>
                <p className="text-sm text-slate-300">English, Tamil</p>
              </section>
            </div>
          ) : (
            <div className="glass-panel rounded-3xl p-4 border border-cyan-500/30">
              <div className="flex justify-end px-2 pb-3">
                <a href={resumeUrl} target="_blank" rel="noreferrer" className="text-xs text-cyan-400 flex items-center gap-1">Open in new tab <ExternalLink className="w-3.5 h-3.5" /></a>
              </div>
              <iframe src={resumeUrl} className="w-full h-[700px] rounded-2xl bg-slate-950" title="Jaan Brigith I Resume PDF" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
