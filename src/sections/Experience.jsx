// Sample timeline content — replace these entries with your actual experience later.
const experiences = [
  {
    period: "2024 — Present",
    role: "Independent Software Engineer",
    company: "Freelance & Personal Projects",
    description:
      "Building practical web and mobile products from idea to deployment, with a focus on clear user experiences, maintainable code, and reliable performance.",
    technologies: ["React", "Next.js", "TypeScript", "Flutter"],
    current: true,
  },
  {
    period: "2023 — 2024",
    role: "Web Application Developer",
    company: "Selected Product Projects",
    description:
      "Designed and developed responsive platforms such as campus housing and online auction experiences, connecting real user needs with intuitive digital products.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Vercel"],
    current: false,
  },
  {
    period: "2022 — 2023",
    role: "Mobile Application Developer",
    company: "Flutter & Dart Projects",
    description:
      "Created cross-platform mobile application experiences with Flutter and Dart, exploring reusable interfaces, smooth interactions, and practical app architecture.",
    technologies: ["Flutter", "Dart", "Firebase", "Supabase"],
    current: false,
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      {/* background glows */}
      <div className="absolute top-1/4  right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase aminate-fade-in">
            Career Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Experience that
            <span className="font-serif italic font-normal text-white">
              {" "}
              speaks volumes.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A timeline of my professional growth, from curious beginner to
            expert building projects at scale.
          </p>
        </div>

        {/* timeline */}
        <div className="relative">
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-linear-to-b from-primary/70 via primary/30 to-transparent md:translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]" />

          {/* xperience items */}
          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <div
                key={index}
                className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
                style={{ animationDelay: `${(index + 1) * 150}ms` }}
              >
                {/* timeline dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                  {experience.current && (
                    <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                  )}
                </div>

                {/* content */}
                <div
                  className={`pl-8 md:pl-0 ${index % 2 === 0 ? "md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"}`}
                >
                  <div
                    className={`glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500`}
                  >
                    <span className="text-sm text-primary font-medium">
                      {experience.period}
                    </span>
                    <h3 className="text-xl font-semibold mt-2">
                      {experience.role}
                    </h3>
                    <p className="text-muted-foreground">
                      {experience.company}
                    </p>
                    <p className="text-sm text-muted-foreground mt-4">
                      {experience.description}
                    </p>

                    <div
                      className={`flex flex-wrap gap-2 mt-4 ${index % 2 === 0 ? "md:justify-end" : ""}`}
                    >
                      {experience.technologies.map(
                        (technology, technologyIndex) => (
                          <span
                            key={technologyIndex}
                            className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground"
                          >
                            {technology}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
