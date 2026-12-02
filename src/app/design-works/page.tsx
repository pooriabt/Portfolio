import WavyNavHeader from "@/components/WavyNavHeader";

const DESIGN_CATEGORIES = [
  {
    title: "Algorithmic & Parametric Architecture",
    tools: "Rhino3D · Grasshopper3D · Python",
    description:
      "Computational form-finding, facade tessellations, and structural optimization workflows.",
  },
  {
    title: "Jewelry & Industrial Design",
    tools: "Rhino3D · KeyShot · 3D Printing",
    description:
      "Precision organic and geometric modeling for custom jewelry pieces and physical prototypes.",
  },
  {
    title: "Interactive 3D & Shaders",
    tools: "Three.js · GLSL · WebGL",
    description:
      "Real-time procedural visuals, custom fragment shaders, and spatial web experiences.",
  },
];

export default function DesignWorksPage() {
  return (
    <main className="min-h-screen bg-[#050507] text-white px-6 pb-20">
      <WavyNavHeader />
      <div className="max-w-4xl mx-auto pt-28 md:pt-32">
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#e6d5b8]/70 mb-3">
          A / Architecture &amp; Form
        </p>
        <h1 className="text-4xl font-semibold tracking-tight mb-4">
          Design Works
        </h1>
        <p className="max-w-2xl text-base text-white/70 mb-12">
          A curated space for architectural, jewelry, and computational design
          explorations.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          {DESIGN_CATEGORIES.map((item) => (
            <section
              key={item.title}
              className="editorial-card rounded-xl p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <p className="text-xs uppercase tracking-widest text-white/50 mb-2">
                  {item.tools}
                </p>
                <h2 className="text-lg font-medium mb-2">{item.title}</h2>
                <p className="text-sm text-white/70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
