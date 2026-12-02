import WavyNavHeader from "@/components/WavyNavHeader";

const SKILLS = [
  {
    category: "Frontend & Creative Coding",
    items: "TypeScript, React, Next.js, Three.js, GLSL, GSAP, Tailwind CSS",
  },
  {
    category: "3D & Computational Design",
    items: "Rhino3D, Grasshopper3D, Python, Procedural Geometry",
  },
  {
    category: "Tools & Workflow",
    items: "Git, ESLint, Node.js, WebGL",
  },
];

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[#050507] text-white px-6 pb-20">
      <WavyNavHeader />
      <div className="max-w-3xl mx-auto pt-28 md:pt-32 space-y-12">
        <header>
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#e6d5b8]/70 mb-3">
            03 / Curriculum Vitae
          </p>
          <h1 className="text-4xl font-semibold tracking-tight mb-3">Resume</h1>
          <p className="text-base text-white/70">
            Pouria Tavakoli — Designer &amp; Software Developer bridging
            computational 3D design and interactive web engineering.
          </p>
        </header>

        <section className="space-y-4">
          <h2 className="text-xl font-medium border-b border-white/10 pb-2">
            Core Skills
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {SKILLS.map((group) => (
              <div
                key={group.category}
                className="editorial-card rounded-xl p-4"
              >
                <h3 className="text-sm font-medium text-white mb-1">
                  {group.category}
                </h3>
                <p className="text-xs text-white/70 leading-relaxed">
                  {group.items}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-medium border-b border-white/10 pb-2">
            Background
          </h2>
          <div className="space-y-4 text-sm text-white/70 leading-relaxed">
            <div>
              <h3 className="text-white font-medium">
                Computational Designer &amp; Developer
              </h3>
              <p className="text-xs text-white/50 mb-1">
                Architecture · Jewelry · WebGL
              </p>
              <p>
                Self-taught in Grasshopper3D, Python, and modern web
                technologies, building interactive 3D experiences and parametric
                design tools.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
