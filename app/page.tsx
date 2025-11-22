  export default function Page() {
    return (
      <main className="min-h-screen bg-gray-950 text-white p-8 font-sans">
        <nav className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">Ajitvir Singh</h1>
          <div className="flex gap-4">
            <a href="#experience" className="hover:text-blue-400">Experience</a>
            <a href="#projects" className="hover:text-blue-400">Projects</a>
            <a href="#skills" className="hover:text-blue-400">Skills</a>
            <a href="#contact" className="hover:text-blue-400">Contact</a>
            <a href="https://github.com/ajitvirsingh" target="_blank" rel="noreferrer" className="px-3 py-1 border rounded">GitHub</a>
          </div>
        </nav>

        <section id="home" className="text-center py-8">
          <h2 className="text-5xl font-bold">Ajitvir Singh</h2>
          <p className="mt-2 text-gray-300">Oracle DBA | Algo Trading & Quant Strategy Developer</p>
          <p className="max-w-2xl mx-auto mt-4 text-gray-400">
            Experienced Database Administrator and Quant Strategy Developer with expertise in algorithmic
            trading, derivatives hedging models, portfolio management and mission-critical Oracle database
            infrastructures. Delivered 18–22% simulated returns using structured strategy engineering.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <a href="#contact" className="px-6 py-2 bg-blue-600 rounded">Contact</a>
            <a href="/Ajitvirsingh_full.pdf" className="px-6 py-2 bg-white text-black rounded" target="_blank">Download Resume</a>
          </div>
        </section>

        <section id="experience" className="mt-12">
          <h3 className="text-3xl font-bold mb-4">Experience</h3>
          <div className="space-y-6">
            <div className="p-4 bg-gray-900 rounded">
              <h4 className="font-semibold">Co-Founder — Stealth Mode Startup <span className="text-sm text-gray-400">Mar 2019 – Nov 2025</span></h4>
              <ul className="list-disc ml-6 mt-2 text-gray-300">
                <li>Managed discretionary equity & mutual fund portfolios up to ₹50 Lakhs using disciplined risk frameworks.</li>
                <li>Developed mutual-fund alpha rotation model producing 18–22% simulated annualized returns.</li>
                <li>Designed and implemented derivatives hedging strategies using Futures & Options.</li>
              </ul>
            </div>

            <div className="p-4 bg-gray-900 rounded">
              <h4 className="font-semibold">Oracle DBA — Sopra Steria Ltd <span className="text-sm text-gray-400">Jun 2018 – Mar 2019</span></h4>
              <p className="text-gray-300 mt-2">Administered Oracle 11g/12c/19c/21c databases, RMAN backups and high availability operations.</p>
            </div>

            <div className="p-4 bg-gray-900 rounded">
              <h4 className="font-semibold">Oracle DBA — Cignex Datamatics <span className="text-sm text-gray-400">Jul 2017 – May 2018</span></h4>
            </div>

            <div className="p-4 bg-gray-900 rounded">
              <h4 className="font-semibold">Oracle DBA — Tata Consultancy Services <span className="text-sm text-gray-400">Jan 2013 – Jul 2017</span></h4>
            </div>
          </div>
        </section>

        <section id="projects" className="mt-12">
          <h3 className="text-3xl font-bold mb-4">Projects</h3>
          <div className="space-y-4">
            <div className="p-4 bg-gray-900 rounded">
              <h4 className="font-semibold">Mutual-Fund Rotation System (2019–2023)</h4>
              <p className="text-gray-300">Momentum & macro-driven fund allocation with risk parity rebalancing.</p>
            </div>
            <div className="p-4 bg-gray-900 rounded">
              <h4 className="font-semibold">Derivatives Algos & Hedging (2023–2025)</h4>
              <p className="text-gray-300">Pine Script strategies, options hedging and volatility-based systems.</p>
            </div>
          </div>
        </section>

        <section id="skills" className="mt-12">
          <h3 className="text-3xl font-bold mb-4">Skills</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <div className="p-3 bg-gray-900 rounded">Oracle 10g–21c / RAC / GoldenGate / RMAN</div>
            <div className="p-3 bg-gray-900 rounded">Linux / Unix (RHCE)</div>
            <div className="p-3 bg-gray-900 rounded">F&O Trading / Hedging</div>
            <div className="p-3 bg-gray-900 rounded">Portfolio Management (₹50L)</div>
            <div className="p-3 bg-gray-900 rounded">Pine Script</div>
            <div className="p-3 bg-gray-900 rounded">Python (Intermediate) / SQL</div>
          </div>
        </section>

        <section id="education" className="mt-12">
          <h3 className="text-3xl font-bold mb-4">Education</h3>
          <div className="p-4 bg-gray-900 rounded">
            <h4 className="font-semibold">B.Tech — Information Technology</h4>
            <p className="text-gray-300">Jaipur Engineering College & Research Centre — Rajasthan Technical University (2008–2012)</p>
          </div>
        </section>

        <section id="contact" className="mt-12 mb-24">
          <h3 className="text-3xl font-bold mb-4">Contact</h3>
          <div className="flex gap-4">
            <a href="mailto:ajitvirsingh1@gmail.com" className="px-4 py-2 bg-white text-black rounded">Email</a>
            <a href="https://linkedin.com/in/ajitvir-singh" target="_blank" rel="noreferrer" className="px-4 py-2 border rounded">LinkedIn</a>
            <a href="https://github.com/ajitvirsingh" target="_blank" rel="noreferrer" className="px-4 py-2 border rounded">GitHub</a>
          </div>
        </section>

        <footer className="mt-12 text-center text-gray-500 pb-8">© 2025 Ajitvir Singh — All Rights Reserved</footer>
      </main>
  )
}
