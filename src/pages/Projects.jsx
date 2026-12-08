
import { ArrowUpRight, Database, Workflow, Smartphone, ExternalLink } from "lucide-react";

const projects = [
  {
    id: "oracle-dba",
    number: "01",
    title: "Oracle Database Administration",
    category: "INTERNSHIP EXPERIENCE",
    organisation: "Catalyst Commerce Systems Sdn. Bhd.",
    period: "September – December 2025",
    description:
      "During my internship in the Database Administration department, I gained hands-on exposure to Oracle database administration, maintenance and monitoring. I worked with database environments and learned procedures involved in keeping databases reliable and properly maintained.",
    responsibilities: [
      {
        title: "Database Installation & Configuration",
        details: [
          "Oracle Database 19c installation and configuration",
          "Database creation using Database Configuration Assistant (DBCA)",
        ],
      },
      {
        title: "Database Administration & Management",
        details: [
          "Created and managed database users, roles and privileges",
          "Managed tablespaces and datafiles",
        ],
      },
      {
        title: "Database Patching & Maintenance",
        details: [
          "Performed database patching using OPatch",
        ],
      },
      {
        title: "Database Monitoring",
        details: [
          "Monitored database health",
          "Reviewed database logs and monitored database activities",
        ],
      },
    ],
    tools: ["Oracle Database", "SQL", "Linux", "RMAN", "OPatch", "SQL Developer"],
    images: [
      {
        src: "/project-imgs/oracle-installation.png",
        alt: "Oracle database installation",
        caption: "Installation & Configuration",
      },
      {
        src: "/project-imgs/oracle-patching.png",
        alt: "Oracle database patching",
        caption: "Database Patching",
      },
      {
        src: "/project-imgs/oracle-monitoring.png",
        alt: "Oracle database monitoring",
        caption: "Database Monitoring",
      },
      {
        src: "/project-imgs/oracle-creation.png",
        alt: "Oracle RMAN backup and recovery",
        caption: "Database Creation",
      },
    ],
  },
  {
    id: "mro-erp",
    number: "02",
    title: "MRO ERP System",
    category: "ENTERPRISE SYSTEM PROJECT",
    organisation: "Global Component Asia Sdn. Bhd.",
    period: "June 2026 – Present",
    description:
      "As an IT Protégé, I am involved in an ERP initiative to digitalise maintenance, repair and overhaul (MRO) operations. My involvement focuses on understanding existing business processes, identifying user requirements and preparing system analysis and design documentation.",
    responsibilities: [
      "Analysing existing business processes and workflows",
      "Gathering requirements from potential system users",
      "Preparing workflow and use case diagrams",
      "Documenting business and functional requirements",
      "Designing Entity Relationship Diagrams (ERD)",
      "Participating in User Acceptance Testing (UAT)",
    ],
    tools: [
      "Requirements Gathering",
      "Workflow Diagrams",
      "Use Case Diagrams",
      "ERD",
      "UAT",
    ],
    images: [
      {
        src: "/project-imgs/erp-workflow.png",
        alt: "MRO ERP workflow diagram",
        caption: "Business Process Workflow",
      },
      {
        src: "/project-imgs/erp-usecase.png",
        alt: "MRO ERP use case diagram",
        caption: "Use Case Diagram",
      },
      {
        src: "/project-imgs/erp-erd.png",
        alt: "MRO ERP entity relationship diagram",
        caption: "Entity Relationship Diagram",
      },
      {
        src: "/project-imgs/erp-system.png",
        alt: "MRO ERP system interface",
        caption: "System Interface",
      },
    ],
  },
  {
    id: "coride",
    number: "03",
    title: "CoRide : The Ultimate Platform for Shared Commutes",
    category: "FINAL YEAR PROJECT",
    organisation: "Carpooling Mobile Application",
    period: "University Project",
    description:
      "CoRide is a carpooling platform developed to help commuters of UiTM Machang, Kelantan find and share rides. The project combines an Android mobile application with an administrative web dashboard to support ride publishing, ride requests and ride management.",
    responsibilities: [
      "Planned project and analysed requirements",
      "Designed application workflows and user interfaces",
      "Developed application features using Java",
      "Integrated Firebase Realtime Database and Firebase Authentication",
      "Integrated Google Maps APIs for location-related features",
      "Worked on the administrative web dashboard",
    ],
    tools: [
      "Java",
      "HTML / CSS",
      "Android Studio",
      "Firebase Realtime Database",
      "Firebase Authentication",
      "Google Maps API",
    ],
    images: [
      {
        src: "/project-imgs/coride-home.png",
        alt: "CoRide mobile application home screen",
        caption: "Mobile Application",
      },
      {
        src: "/project-imgs/coride-rides.png",
        alt: "CoRide ride listing interface",
        caption: "Ride Listing & Requests",
      },
      {
        src: "/project-imgs/coride-map.png",
        alt: "CoRide map interface",
        caption: "Map Integration",
      },
      {
        src: "/project-imgs/coride-admin.PNG",
        alt: "CoRide administrative dashboard",
        caption: "Admin Dashboard",
      },
    ],
    github: "https://github.com/aAininD/CoRide_Carpool_App",
  },
];

function ToolList({ tools, dark = false }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tools.map((tool) => (
        <span
          key={tool}
          className={`rounded-full px-3 py-2 text-xs font-medium ${
            dark
              ? "border border-white/15 bg-white/10 text-white/80"
              : "border border-[#35233F]/10 bg-white/60 text-[#35233F]/75"
          }`}
        >
          {tool}
        </span>
      ))}
    </div>
  );
}

function ProjectImages({ images, dark = false }) {
  return (
    <div className="flex flex-col items-center gap-8">
      {images.map((image) => (
        <div
          key={image.src}
          className="group w-full max-w-3xl px-4 md:px-8"
        >
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-black/10 p-2">
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="w-full h-auto object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.01]"
            />
          </div>

          <p
            className={`mt-3 text-xs ${
              dark ? "text-white/70" : "text-[#35233F]/70"
            }`}
          >
            {image.caption}
          </p>
        </div>
      ))}
    </div>
  );
}



function Responsibilities({ items, dark = false }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
      {items.map((item, index) => (
        <li
          key={typeof item === "string" ? item : item.title}
          className="flex items-start gap-3 text-base leading-7"
        >
          <span className={dark ? "text-[#F4E784]" : "text-[#F24389]"}>
            ↗
          </span>

          <div className={dark ? "text-white/75" : "text-[#35233F]/75"}>
            {typeof item === "string" ? (
              item
            ) : (
              <>
                <p className="font-semibold text-base mb-2">
                  {item.title}
                </p>

                <ul className="ml-4 list-disc space-y-1">
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}


// 01 - Oracle DBA
function OracleProject({ project }) {
  return (
    <section
      id={project.id}
      className="scroll-mt-28 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#A91834] via-[#E0457B] to-[#EDAE49] text-white shadow-xl"
    >
      <div className="p-7 md:p-12">
        <div className="flex items-center justify-between gap-4 mb-10">
          <span className="text-xs tracking-[0.2em] text-[#EDAE49]">
            {project.category}
          </span>
          <span className="text-4xl font-light text-white/30">
            {project.number}
          </span>
        </div>

        {/* Project introduction */}
        <div>
          <Database size={32} className="text-[#EDAE49] mb-5" />

          <h2 className="text-3xl md:text-4xl font-semibold leading-tight">
            {project.title}
          </h2>

          <p className="mt-3 text-sm text-white/75">
            {project.organisation} · {project.period}
          </p>

          <p className="mt-6 max-w-4xl text-sm md:text-base leading-relaxed text-white/90">
            {project.description}
          </p>
        </div>

        {/* Areas of experience */}
        <div className="mt-10 rounded-3xl bg-white/75 p-6 md:p-8">
          <h3 className="mb-6 text-lg font-semibold text-[#A91834]">
            Areas of Experience
          </h3>

          <Responsibilities items={project.responsibilities} />
        </div>

        {/* Project screenshots */}
        <div className="mt-10">
          <h3 className="mb-5 text-xs tracking-widest text-white/90">
            DATABASE ADMINISTRATION SHOWCASE
          </h3>

          <ProjectImages images={project.images} dark featured />
        </div>

        {/* Technologies and tools */}
        <div className="mt-10 border-t border-white/20 pt-8">
          <p className="mb-4 text-xs tracking-widest text-white/75">
            TECHNOLOGIES & TOOLS
          </p>

          <ToolList tools={project.tools} dark />
        </div>
      </div>
    </section>
  );
}

// 02 - MRO ERP
function ErpProject({ project }) {
  return (
    <section
      id={project.id}
      className="scroll-mt-28 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#F3EBC3] via-[#EDAE49] to-[#E0457B] text-[#6F1830] shadow-xl"
    >
      <div className="p-7 md:p-12">
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs tracking-[0.2em] text-[#7A1730]">
            {project.category}
          </span>
          <span className="text-4xl font-light text-[#7A1730]/30">
            {project.number}
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-8 items-end">
          <div>
            <Workflow size={34} className="text-[#7A1730] mb-5" />
            <h2 className="text-3xl md:text-5xl font-semibold leading-tight">
              {project.title}
            </h2>
          </div>

          <p className="text-sm leading-relaxed text-[#40202B]/90">
            {project.description}
          </p>
        </div>

        <div className="mt-5 text-sm text-[#40202B]/75">
          {project.organisation} · {project.period}
        </div>

        <div className="mt-10 rounded-3xl bg-white/75 p-6 md:p-8">
          <p className="mb-6 text-xs tracking-widest text-[#7A1730]">
            TASKS
          </p>
          <Responsibilities items={project.responsibilities} />
        </div>

        <div className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
            <div>
              <p className="text-xs tracking-widest text-[#7A1730]">
                ANALYSIS & DESIGN
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-[#40202B]">
                Project Documentation
              </h3>
            </div>
            <span className="text-sm text-[#40202B]/75">
              Selected work samples
            </span>
          </div>

          <ProjectImages images={project.images} />
        </div>

        <div className="mt-10 border-t border-[#40202B]/20 pt-8">
          <p className="mb-4 text-xs tracking-widest text-[#7A1730]">
            TOOLS & SKILLS
          </p>
          <ToolList tools={project.tools} />
        </div>
      </div>
    </section>
  );
}


function CoRideImages() {
  const mobileImages = [
    {
      src: "/project-imgs/coride-home.png",
      alt: "CoRide mobile application home screen",
    },
    {
      src: "/project-imgs/coride-rides.png",
      alt: "CoRide ride listing interface",
    },
    {
      src: "/project-imgs/coride-map.png",
      alt: "CoRide map interface",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Mobile application screenshots */}
      <div className="flex flex-wrap justify-center items-start gap-5">
        {mobileImages.map((image) => (
          <div
            key={image.src}
            className="w-full max-w-[170px] rounded-2xl border border-white/20 bg-white/10 p-2 shadow-lg"
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="w-full h-auto max-h-[340px] object-contain rounded-xl"
            />
          </div>
        ))}
      </div>

      {/* Desktop admin dashboard */}
      <div className="mx-auto w-full max-w-2xl rounded-2xl border border-white/20 bg-white/10 p-2 shadow-lg">
        <img
          src="/project-imgs/coride-admin.PNG"
          alt="CoRide administrative dashboard"
          loading="lazy"
          className="w-full h-auto object-contain rounded-xl"
        />
      </div>
    </div>
  );
}

// 03 - CoRide

function CoRideProject({ project }) {
  return (
    <section
      id={project.id}
      className="scroll-mt-28 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#E0457B] via-[#A91834] to-[#F3EBC3] text-white shadow-xl"
    >
      <div className="p-7 md:p-12">
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs tracking-[0.2em] text-white/90">
            {project.category}
          </span>
          <span className="text-4xl font-light text-white/30">
            {project.number}
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-end">
          <div>
            <Smartphone size={34} className="text-white mb-5" />
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
              {project.title}
              <span className="text-white">.</span>
            </h2>
            <p className="mt-3 text-sm text-white/80">
              {project.organisation} · {project.period}
            </p>
          </div>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-[#A91834] transition hover:bg-[#F3EBC3]"
            >
              View GitHub <ArrowUpRight size={17} />
            </a>
          )}
        </div>

        <p className="mt-7 max-w-3xl text-sm md:text-base leading-relaxed text-white/90">
          {project.description}
        </p>
        
        {/* Tasks */}
        <div className="mt-10 rounded-3xl bg-white/75 p-6 md:p-8">
          <h3 className="mb-5 text-lg font-semibold text-[#7A1730]">
            Tasks
          </h3>

          <div className="text-[#40202B] [&_*]:!text-[#40202B]">
            <Responsibilities items={project.responsibilities} />
          </div>
        </div>

        {/* Technologies Used */}
        <div className="mt-10">
          <h3 className="mb-5 text-lg font-semibold text-white">
            Technologies Used
          </h3>

          <ToolList tools={project.tools} />
        </div>

        <div className="mt-10">
          <p className="mb-5 text-xs tracking-widest text-white/90">
            APPLICATION SHOWCASE
          </p>
          <CoRideImages />
        </div>
      </div>
    </section>
  );
}


export default function Projects() {
  return (
    <main className="px-5 md:px-8 py-16 md:py-24 mt-10">
      <div className="max-w-6xl mx-auto">

        {/* Page Introduction */}
        <header className="mb-16 md:mb-20 max-w-2xl">
          <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-accent">
            MY WORK & EXPERIENCE
          </p>

          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-foreground">
            Projects &
            <span className="block text-accent">Experience.</span>
          </h1>

          <p className="mt-6 text-base leading-relaxed text-foreground/55">
            A collection of my technical experience, enterprise system
            involvement and software development projects.
          </p>
        </header>

        {/* Project 01 */}
        <div className="mb-10">
          <OracleProject project={projects[0]} />
        </div>

        {/* Project 02 */}
        <div className="mb-10">
          <ErpProject project={projects[1]} />
        </div>

        {/* Project 03 */}
        <div className="mb-10">
          <CoRideProject project={projects[2]} />
        </div>

      </div>
    </main>
  );
}
