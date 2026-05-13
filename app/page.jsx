import SignalCanvas from "../components/SignalCanvas";

const focusItems = [
  {
    title: "Full-stack products",
    text: "Turning rough ideas into usable apps with sensible data flows and clear interfaces."
  },
  {
    title: "Automation",
    text: "Reducing repeated work with scripts, dashboards, and systems that remember the details."
  },
  {
    title: "Database Management",
    text: "Designing data models, improving queries, and keeping information organized, reliable, and useful."
  },
  {
    title: "Geospatial Data and Maps",
    text: "Working with spatial data, custom maps, and location-based analysis to make patterns easier to see."
  }
];

const experiences = [
  {
    company: "Arup",
    location: "Toronto",
    role: "Geospatial Data Analyst",
    dates: "Aug 2024 - Present",
    summary: "Improving geospatial data workflows through better database design, automation, spatial analysis, and custom mapping.",
    highlights: [
      "Designed efficient Microsoft SQL Server data models and query improvements to support stronger database performance.",
      "Automated spreadsheet-to-document text comparison with Power Automate, reducing manual review work and improving productivity by 75%.",
      "Used FME to transform, integrate, and generate spatial data from non-spatial sources for maps and analysis."
    ],
    tags: ["SQL Server", "Power Automate", "FME", "Spatial analysis"],
    variant: "data"
  },
  {
    company: "OpenText",
    location: "Waterloo",
    role: "Software Developer",
    dates: "May 2022 - Aug 2022",
    summary: "Built and improved reusable React components, API documentation, and automated test coverage for frontend features.",
    highlights: [
      "Updated components in the OpenText React Components Library to make them more customizable and reusable.",
      "Built UI features such as delete flows, filtering, and validations using React and Redux.",
      "Refactored public API endpoints, added Confluence examples, and supported QA with Selenium, JBehave, JavaScript, and Jest tests."
    ],
    tags: ["React", "Redux", "Jest", "Selenium"],
    variant: "interface"
  },
  {
    company: "Dept. of National Defence, MCE",
    location: "Ottawa",
    role: "GIS Data Analyst",
    dates: "Sep 2021 - Dec 2021",
    summary: "Produced and reviewed spatial datasets from satellite imagery with a focus on accuracy, documentation, and data quality.",
    highlights: [
      "Extracted High Resolution Vector Data from satellite imagery for developing countries.",
      "Used GeoMedia to digitize spatial features while following GIS documentation guidelines.",
      "Analyzed large spatial datasets with GAIT software to maintain data quality and accuracy."
    ],
    tags: ["GIS", "GeoMedia", "GAIT", "HRVD"],
    variant: "game"
  }
];

const skills = [
  ["Product engineering", "Interfaces, state, APIs, data modeling, debugging, testing, and shipping the useful slice first."],
  ["Frontend craft", "Responsive layouts, design systems, accessibility, motion restraint, and UI that supports repeated work."],
  ["Backend thinking", "Clear boundaries, database shape, integrations, service contracts, and maintenance-minded architecture."],
  ["Creative systems", "Personal tooling, learning projects, generative visuals, and experiments that turn curiosity into practice."]
];

const interests = [
  ["Running things out", "A good run helps me reset, think clearly, and come back to problems with better energy.", "border-lake"],
  ["Pickleball rallies", "I like the mix of quick reactions, strategy, and laughing off the shots that absolutely did not go where planned.", "border-coral"],
  ["Time with people", "Some of my favorite hours are spent catching up with friends and family, sharing food, stories, and the occasional very competitive game.", "border-amber"],
  ["Getting outside", "Hiking gives me a good excuse to slow down, find a view, and spend a few hours away from screens.", "border-moss"]
];

function ProjectVisual({ variant }) {
  if (variant === "data") {
    return (
      <div className="grid min-h-[180px] grid-cols-4 items-end gap-3 bg-charcoal p-8">
        <span className="h-[42%] rounded-t-md bg-amber" />
        <span className="h-[78%] rounded-t-md bg-moss" />
        <span className="h-[58%] rounded-t-md bg-lake" />
        <span className="h-[88%] rounded-t-md bg-coral" />
      </div>
    );
  }

  if (variant === "interface") {
    return (
      <div className="relative grid min-h-[230px] place-items-center overflow-hidden bg-charcoal">
        <div className="h-[62%] w-[72%] rounded-lg border border-[#fffaf0]/35 bg-[#fffaf0]/10 [background:linear-gradient(#d79a21_0_0)_18px_22px/42%_10px_no-repeat,linear-gradient(#0d7c66_0_0)_18px_52px/68%_10px_no-repeat,linear-gradient(#276caa_0_0)_18px_82px/52%_10px_no-repeat,rgba(255,250,240,0.08)]" />
        <span className="absolute right-9 top-8 h-4 w-4 rounded bg-amber" />
        <span className="absolute bottom-9 right-16 h-4 w-4 rounded bg-moss" />
        <span className="absolute bottom-14 left-12 h-4 w-4 rounded bg-lake" />
      </div>
    );
  }

  return (
    <div className="grid min-h-[230px] grid-cols-5 place-content-center gap-2 bg-charcoal p-5">
      {["bg-lake", "bg-amber", "bg-moss", "bg-coral", "bg-[#fffaf0]"].map((color) => (
        <span key={color} className={`aspect-square w-11 rounded ${color}`} />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SignalCanvas />

      <header className="sticky top-0 z-10 mx-auto mt-4 flex w-[min(1160px,calc(100%-32px))] items-center justify-between gap-6 rounded-lg border border-ink/15 bg-[#fffaf0]/80 px-3.5 py-3 shadow-[0_12px_40px_rgba(32,36,43,0.08)] backdrop-blur-lg max-sm:flex-col max-sm:items-start">
        <a className="flex items-center gap-2.5 font-extrabold" href="#top" aria-label="Joseph home">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-charcoal text-[#fffaf0]">J</span>
          <span>Joseph Nicolas</span>
        </a>
        <nav className="flex flex-wrap justify-end gap-1 max-sm:justify-start" aria-label="Primary navigation">
          {["Work", "Skills", "Interests", "Contact"].map((item) => (
            <a key={item} className="rounded-md px-3 py-2 text-sm font-bold text-muted transition hover:bg-ink/10 hover:text-ink" href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </nav>
      </header>

      <main id="top" className="section-wrap">
        <section className="grid min-h-[calc(100vh-74px)] grid-cols-[minmax(0,1.08fr)_minmax(310px,0.68fr)] items-center gap-9 py-16 max-lg:min-h-0 max-lg:grid-cols-1">
          <div>
            <p className="eyebrow">Aspiring Software Developer</p>
            <h1 className="mb-6 max-w-[780px] text-[clamp(2.55rem,5.2vw,4.8rem)] font-extrabold leading-[0.98]">
              I enjoy turning data, ideas, and everyday problems into tools people can actually use.
            </h1>
            <p className="max-w-2xl text-lg text-muted">
              This portfolio is a living map of my work: practical projects, technical strengths, and the interests that keep the ideas moving.
            </p>
            <p className="mt-4 max-w-2xl text-sm font-semibold text-muted">
              University of Waterloo - BES Geomatics candidate, double minor in Computing and Economics.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 max-sm:[&>*]:w-full">
              <a className="inline-flex min-h-11 items-center justify-center rounded-md border border-ink bg-ink px-5 font-extrabold text-[#fffaf0]" href="#work">View Work</a>
              <a className="inline-flex min-h-11 items-center justify-center rounded-md border border-ink bg-[#fffaf0]/60 px-5 font-extrabold" href="#contact">Start a Conversation</a>
            </div>
          </div>

          <aside className="glass-panel self-stretch p-4" aria-label="Current focus summary">
            <div className="mb-4 flex items-center justify-between gap-3 text-xs font-extrabold uppercase text-muted">
              <span>Current Focus</span>
              <span className="rounded-full bg-moss px-2 py-1 text-[#fffaf0]">Available</span>
            </div>
            <div className="grid gap-3">
              {focusItems.map((item, index) => (
                <article key={item.title} className="min-h-[150px] rounded-md bg-[#fffaf0]/75 p-5">
                  <span className="text-xs font-extrabold uppercase text-coral">{String(index + 1).padStart(2, "0")}</span>
                  <h2 className="mb-2 mt-1 text-xl font-extrabold leading-tight">{item.title}</h2>
                  <p className="text-muted">{item.text}</p>
                </article>
              ))}
            </div>
          </aside>
        </section>

        <section className="grid grid-cols-3 overflow-hidden rounded-lg border border-ink/15 bg-ink/15 max-sm:grid-cols-1" aria-label="Portfolio highlights">
          {[
            ["10+", "projects explored"],
            ["4", "core build modes"],
            ["∞", "curiosity backlog"]
          ].map(([value, label]) => (
            <div key={label} className="bg-[#fffaf0]/75 p-5">
              <strong className="mb-1 block text-[clamp(2.2rem,5vw,4.6rem)] font-extrabold leading-none">{value}</strong>
              <span className="font-bold text-muted">{label}</span>
            </div>
          ))}
        </section>

        <section id="work" className="pt-24">
          <div className="mb-7 max-w-3xl">
            <p className="eyebrow">Work experience</p>
            <h2 className="mb-3 text-[clamp(2rem,4vw,3.8rem)] font-extrabold leading-none">Where I have built, analyzed, and improved real systems</h2>
          </div>

          <div className="grid grid-cols-3 gap-5 max-xl:grid-cols-2 max-lg:grid-cols-1">
            {experiences.map((experience, index) => (
              <article key={experience.company} className="glass-panel overflow-hidden bg-[#fffaf0]">
                <ProjectVisual variant={experience.variant} />
                <div className="border-t border-ink/15 p-5">
                  <p className="mb-2 text-xs font-extrabold uppercase text-coral">{experience.dates}</p>
                  <div className="mb-3">
                    <h3 className="text-2xl font-extrabold leading-tight">{experience.role}</h3>
                    <span className="mt-1 block font-bold text-muted">{experience.company}, {experience.location}</span>
                  </div>
                  <p className="text-muted">{experience.summary}</p>
                  <ul className="mt-4 space-y-2.5 text-sm leading-6 text-ink/80">
                    {experience.highlights.map((highlight) => (
                      <li key={highlight} className="border-l-4 border-moss/40 pl-3">{highlight}</li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {experience.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="grid grid-cols-[0.74fr_1.26fr] gap-10 pt-24 max-lg:grid-cols-1">
          <div className="sticky top-28 self-start max-lg:static">
            <p className="eyebrow">Skill stack</p>
            <h2 className="mb-3 text-[clamp(2rem,4vw,3.8rem)] font-extrabold leading-none">How I like to build</h2>
            <p className="text-muted">Structured enough to scale, flexible enough to keep discovery alive.</p>
          </div>

          <div className="grid gap-3.5">
            {skills.map(([title, text], index) => (
              <article key={title} className={`glass-panel bg-[#fffaf0]/80 p-6 ${index % 2 === 1 ? "translate-x-6 max-lg:translate-x-0" : ""}`}>
                <span className="text-xs font-extrabold uppercase text-coral">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mb-2 mt-1 text-xl font-extrabold leading-tight">{title}</h3>
                <p className="text-muted">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="interests" className="pt-24">
          <div className="mb-7 max-w-3xl">
            <p className="eyebrow">Personal interests</p>
            <h2 className="mb-3 text-[clamp(2rem,4vw,3.8rem)] font-extrabold leading-none">A few things that keep me moving</h2>
          </div>

          <div className="grid grid-cols-4 gap-3.5 max-lg:grid-cols-1">
            {interests.map(([title, text, border]) => (
              <article key={title} className={`glass-panel min-h-64 border-t-[6px] ${border} bg-[#fffaf0]/85 p-6`}>
                <h3 className="mb-2 text-xl font-extrabold leading-tight">{title}</h3>
                <p className="text-muted">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="grid grid-cols-[minmax(0,1.08fr)_minmax(310px,0.68fr)] items-start gap-9 py-24 max-lg:grid-cols-1">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 className="mb-3 text-[clamp(2rem,4vw,3.8rem)] font-extrabold leading-none">Interested in learning more about me?</h2>
            <p className="max-w-2xl text-lg text-muted">
              I am open to software development, data, and geospatial roles where I can combine analytical thinking with hands-on product building.
            </p>
          </div>
          <div className="glass-panel bg-charcoal p-7 text-[#fffaf0]">
            <p className="text-[#fffaf0]/75">
              If my experience looks like a fit, I would be happy to connect. I am especially interested in roles where I can use SQL, automation, GIS, Next.js, and React to build practical tools and keep growing as a software developer.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {[
                ["Email Me", "mailto:josephnicolas10@gmail.com"],
                ["GitHub", "https://github.com/Sudowuko"],
                ["LinkedIn", "https://www.linkedin.com/in/josephnicolas/"]
              ].map(([label, href]) => (
                <a key={label} className="rounded-md border border-[#fffaf0]/25 px-3 py-2.5 font-extrabold" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>
                  {label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="section-wrap flex items-center justify-between gap-5 border-t border-ink/15 py-7 text-sm text-muted max-sm:flex-col max-sm:items-start">
        <a className="font-extrabold text-ink" href="#top">Back to top</a>
      </footer>
    </>
  );
}
