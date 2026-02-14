'use client'

import { skills } from '@/lib/data'

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-bg-dark">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Skills</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-bg-card p-6 rounded-lg border border-ember/20">
            <h3 className="text-xl font-semibold mb-4 text-ember">Languages</h3>
            <div className="flex flex-wrap gap-2">
              {skills.languages.map((lang) => (
                <span key={lang} className="px-3 py-1 bg-ember/10 text-ember rounded text-sm border border-ember/30">
                  {lang}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-bg-card p-6 rounded-lg border border-ember/20">
            <h3 className="text-xl font-semibold mb-4 text-ember">Libraries & Frameworks</h3>
            <div className="flex flex-wrap gap-2">
              {skills.frameworks.map((framework) => (
                <span key={framework} className="px-3 py-1 bg-ember/10 text-ember rounded text-sm border border-ember/30">
                  {framework}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-bg-card p-6 rounded-lg border border-ember/20">
            <h3 className="text-xl font-semibold mb-4 text-ember">Databases</h3>
            <div className="flex flex-wrap gap-2">
              {skills.databases.map((db) => (
                <span key={db} className="px-3 py-1 bg-ember/10 text-ember rounded text-sm border border-ember/30">
                  {db}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-bg-card p-6 rounded-lg border border-ember/20">
            <h3 className="text-xl font-semibold mb-4 text-ember">Tools & Platforms</h3>
            <div className="flex flex-wrap gap-2">
              {skills.tools.map((tool) => (
                <span key={tool} className="px-3 py-1 bg-ember/10 text-ember rounded text-sm border border-ember/30">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
