import WavyNavHeader from "@/components/WavyNavHeader";

const PROJECTS = [
  {
    title: "Interactive 3D Portal Portfolio",
    stack: "Next.js 15 · React 19 · Three.js · GLSL · GSAP",
    description:
      "Custom WebGL landing experience featuring procedural spiral shaders, digital rain, and bilingual English/Farsi 3D typography.",
  },
  {
    title: "Parametric Design Automation",
    stack: "Python · Grasshopper3D · RhinoCommon",
    description:
      "Custom scripting tools for automating complex 3D geometry generation and fabrication-ready exports.",
  },
  {
    title: "Full-Stack Web & ML Prototypes",
    stack: "TypeScript · Next.js · Python",
    description:
      "Experiments bridging creative coding, interactive UI, and applied machine learning.",
  },
];

export default function DevelopmentPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 pb-20">
      <WavyNavHeader />
      <div className="max-w-4xl mx-auto pt-32">
        <h1 className="text-4xl font-semibold tracking-tight mb-4">
          Development
        </h1>
        <p className="max-w-2xl text-base text-white/70 mb-12">
          Engineering experiments, creative coding, and full-stack builds.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          {PROJECTS.map((project) => (
            <section
              key={project.title}
              className="rounded-xl border border-white/10 bg-white/5 p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <p className="text-xs uppercase tracking-widest text-white/50 mb-2">
                  {project.stack}
                </p>
                <h2 className="text-lg font-medium mb-2">{project.title}</h2>
                <p className="text-sm text-white/70 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
