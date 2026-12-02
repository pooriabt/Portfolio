import WavyNavHeader from "@/components/WavyNavHeader";

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col justify-center gap-6 bg-black text-white px-6">
      <WavyNavHeader />
      <div className="mt-20 ml-27 text-justify">
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#e6d5b8]/70 mb-3">
          01 / Story
        </p>
        <h1 className="text-4xl font-semibold mb-6">Personal Life</h1>
        <div className="max-w-3xl space-y-4 text-sm text-white/70 leading-relaxed">
          <p>
            Losing my father at 15 led me to dedicate more time to my family
            than most people my age. Since then, supporting my family as the
            only son has been a central pillar of my life—one I proudly embraced
            while never letting it hold back my ambitions.
          </p>
          <p>
            My family&apos;s business was antique appraisal, buying, and selling,
            so I joined them part-time during college. Having spare time at the
            shop gave me the opportunity to pursue what I was truly passionate
            about. I began teaching myself Grasshopper3D (a plugin for Rhino3D
            used for algorithmic 3D design), which became my gateway into
            software development through Python.
          </p>
          <p>
            From the early days of college, I realized that genuine learning
            comes from curiosity and self-directed exploration rather than
            traditional classrooms. Over the years, chasing new knowledge and
            skills every day—questioning established assumptions rather than
            accepting them blindly—has become one of my defining traits and
            keeps me constantly innovating.
          </p>
        </div>
      </div>
    </main>
  );
}
