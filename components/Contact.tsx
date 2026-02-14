'use client'

import { useState } from 'react'
import emailjs from '@emailjs/browser'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    try {
      await emailjs.send(
        'service_f9tbud5',
        'template_u9q625a',
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        'Llb3ctM6MNsoy3sMj'
      )
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setStatus(''), 3000)
    } catch (error) {
      setStatus('error')
      setTimeout(() => setStatus(''), 3000)
    }
  }

  return (
    <section id="contact" className="py-24 px-6 bg-bg-dark">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Contact</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6 mb-12">
          <div>
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-bg-card border border-text-muted/20 rounded focus:border-ember focus:outline-none transition-colors"
              required
            />
          </div>
          
          <div>
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-bg-card border border-text-muted/20 rounded focus:border-ember focus:outline-none transition-colors"
              required
            />
          </div>
          
          <div>
            <textarea
              placeholder="Message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={6}
              className="w-full px-4 py-3 bg-bg-card border border-text-muted/20 rounded focus:border-ember focus:outline-none transition-colors resize-none"
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full px-8 py-3 bg-ember text-bg-dark hover:bg-amber transition-all duration-300 ease-out disabled:opacity-50"
          >
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
          
          {status === 'success' && (
            <p className="text-center text-ember">Message sent successfully!</p>
          )}
          {status === 'error' && (
            <p className="text-center text-red-500">Failed to send. Please try again.</p>
          )}
        </form>
        
        <div className="flex justify-center gap-6">
          <a
            href="https://github.com/AnujWaghmare"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-ember transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://in.linkedin.com/in/anujwaghmare"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-ember transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://leetcode.com/u/AnujWaghmare/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-ember transition-colors"
          >
            LeetCode
          </a>
          <a
            href="https://www.instagram.com/anuj_w04"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-ember transition-colors"
          >
            Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
