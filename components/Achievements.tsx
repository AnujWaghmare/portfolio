export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6 bg-bg-dark">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
          Achievements & Certifications
        </h2>
        
        <div className="text-center">
          <p className="text-lg text-text-muted mb-8">
            View my professional certifications and achievements
          </p>
          <a
            href="https://drive.google.com/drive/folders/1MKwupSRsaeGiUGOhjtJ7JtniiDrM2h0t?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-ember text-bg-dark hover:bg-amber transition-all duration-300 ease-out hover:shadow-glow-orange"
          >
            View Certifications
          </a>
        </div>
      </div>
    </section>
  )
}
