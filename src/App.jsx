const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#docs" },
];

const features = [
  {
    id: "speed",
    title: "Instant HMR",
    description:
      "Sub-second module updates keep feedback tight while building interactive interfaces.",
  },
  {
    id: "utility",
    title: "Utility-First Styling",
    description:
      "Compose responsive layouts directly in JSX with predictable spacing and contrast.",
  },
  {
    id: "scale",
    title: "Composable State",
    description:
      "Structure components around clean data flow without CSS specificity collisions.",
  },
];

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      {/* Navbar */}
      <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-bold tracking-tight text-white">
            PulseUI
          </a>
          <ul className="flex items-center gap-6 text-sm font-medium text-slate-300">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition-colors hover:text-emerald-400"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-4xl px-6 py-24 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Ship crisp React interfaces faster
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            A minimal Vite and Tailwind CSS starter built for responsive layouts,
            accessible controls, and maintainable component boundaries.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <a
              href="#features"
              className="rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
            >
              Get Started
            </a>
          </div>
        </section>

        {/* 3-Card Section */}
        <section
          id="features"
          className="mx-auto max-w-6xl px-6 pb-24"
        >
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.id}
                className="rounded-xl border border-slate-800 bg-slate-900/70 p-6 transition-colors hover:border-slate-700"
              >
                <h2 className="text-lg font-semibold text-white">
                  {feature.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-6 text-center text-sm text-slate-500">
        <div className="mx-auto max-w-6xl px-6">
          PulseUI — Built with React, Vite, and Tailwind CSS.
        </div>
      </footer>
    </div>
  );
}