'use client'

import { useState } from 'react'
import Modal from './Modal'
import { projects } from '@/lib/data'

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  return (
    <section id="projects" className="py-24 px-6 bg-bg-dark">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Web Development</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="bg-bg-card p-6 rounded-lg cursor-pointer transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-glow-orange hover:ring-1 hover:ring-ember group"
            >
              <h3 className="text-2xl font-semibold mb-3 group-hover:text-ember transition-colors">
                {project.title}
              </h3>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2 py-1 bg-ember/10 text-ember rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <p className="text-text-muted text-sm leading-relaxed">
                {project.summary}
              </p>
            </div>
          ))}
        </div>
      </div>

      <Modal isOpen={!!selectedProject} onClose={() => setSelectedProject(null)}>
        {selectedProject && (
          <div>
            <h2 className="text-3xl font-bold mb-6">{selectedProject.title}</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-ember font-semibold mb-2">Problem</h3>
                <p className="text-text-muted">{selectedProject.problem}</p>
              </div>
              
              <div>
                <h3 className="text-ember font-semibold mb-2">Technical Approach</h3>
                <p className="text-text-muted">{selectedProject.approach}</p>
              </div>
              
              <div>
                <h3 className="text-ember font-semibold mb-2">Architecture</h3>
                <p className="text-text-muted">{selectedProject.architecture}</p>
              </div>
              
              <div>
                <h3 className="text-ember font-semibold mb-2">Outcome</h3>
                <p className="text-text-muted">{selectedProject.outcome}</p>
              </div>
              
              <div className="flex gap-4 pt-4">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 border border-ember text-ember hover:bg-ember hover:text-bg-dark transition-all duration-300"
                >
                  GitHub
                </a>
                <a
                  href={selectedProject.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 bg-ember text-bg-dark hover:bg-amber transition-all duration-300"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
