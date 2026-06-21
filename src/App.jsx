export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <span className="text-xl font-bold text-indigo-600">TailwindUI</span>
          <div className="hidden md:flex gap-6 text-gray-600">
            <a href="#" className="hover:text-indigo-600 transition">Home</a>
            <a href="#" className="hover:text-indigo-600 transition">Features</a>
            <a href="#" className="hover:text-indigo-600 transition">Pricing</a>
            <a href="#" className="hover:text-indigo-600 transition">Contact</a>
          </div>
          <button className="md:hidden text-gray-600">☰</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Responsive Layouts with Tailwind</h1>
          <p className="text-lg md:text-xl text-indigo-100 mb-8">Assessment 16 — Mobile-first responsive design</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition">Get Started</button>
            <button className="border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition">Learn More</button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-6xl mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: '📱', title: 'Mobile First', desc: 'Designed for mobile, enhanced for desktop' },
            { icon: '⚡', title: 'Fast Loading', desc: 'Optimized performance with utility classes' },
            { icon: '🎨', title: 'Customizable', desc: 'Easy to theme with Tailwind config' },
            { icon: '🔒', title: 'Accessible', desc: 'Built with accessibility in mind' },
            { icon: '📐', title: 'Flexible Grid', desc: 'CSS Grid and Flexbox utilities' },
            { icon: '🌙', title: 'Dark Mode', desc: 'Dark mode support out of the box' },
          ].map((f) => (
            <div key={f.title} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100">
              <span className="text-3xl">{f.icon}</span>
              <h3 className="text-lg font-semibold mt-3 text-gray-800">{f.title}</h3>
              <p className="text-gray-500 mt-2 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Two Column Layout */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Responsive Two-Column Layout</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              This section stacks vertically on mobile and displays side-by-side on large screens,
              demonstrating Tailwind's responsive breakpoint system.
            </p>
            <ul className="space-y-3">
              {['sm: 640px', 'md: 768px', 'lg: 1024px', 'xl: 1280px'].map((bp) => (
                <li key={bp} className="flex items-center gap--2 text-gray-700">
                  <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
                  Breakpoint: {bp}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-8 h-64 flex items-center justify-center">
            <span className="text-6xl">🖥️</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 px-4 text-center text-sm">
        © 2026 TailwindUI — Assessment 16
      </footer>
    </div>
  )
}
