
import { useState } from "react";
import { Database, Code2, ClipboardCheck } from "lucide-react";

const skillGroups = [
  {
    id: "database",
    name: "Database & Systems",
    icon: Database,
    description:
      "Hands-on experience with database administration, SQL operations and supporting enterprise database environments.",
    skills: [
      "Oracle Database",
      "SQL",
      "Linux",
      "PuTTY",
      "MobaXterm",
      "WinSCP",
    ],
  },
  {
    id: "development",
    name: "Software Development",
    icon: Code2,
    description:
      "Experience developing application features and working with backend services and database integration.",
    skills: [
      "Java",
      "Javascript",
      "HTML",
      "CSS",
      "Python",
      "Firebase",
    ],
  },
  {
    id: "analysis",
    name: "Business Analysis & Testing",
    icon: ClipboardCheck,
    description:
      "Experience understanding business processes, documenting system requirements and participating in user acceptance testing.",
    skills: [
      "Requirements Gathering",
      "Workflow Diagrams",
      "Use Case Diagrams",
      "UI / UX Design",
      "Entity Relationship Diagrams (ERD)",
      "User Acceptance Testing (UAT)",
    ],
  },
];

export default function StackTabs() {
  const [active, setActive] = useState(skillGroups[0]);

  const ActiveIcon = active.icon;

  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-6">

        {/* Section Title */}
        <h2 className="text-2xl font-semibold mb-6">
          Technical Skills
        </h2>

        <div className="bg-card rounded-2xl p-6 border border-foreground/10">

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-3 mb-6">
            {skillGroups.map((group) => {
              const isActive = active.id === group.id;
              const Icon = group.icon;

              return (
                <button
                  key={group.id}
                  onClick={() => setActive(group)}
                  aria-pressed={isActive}
                  className={`
                    flex items-center gap-2 px-4 py-3 rounded-xl
                    border transition-all duration-200
                    ${
                      isActive
                        ? "bg-foreground text-background border-foreground"
                        : "bg-foreground/5 text-foreground border-transparent hover:bg-foreground/10"
                    }
                  `}
                >
                  <Icon size={18} />
                  <span className="text-sm font-medium">
                    {group.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Category Content */}
          <div className="bg-background rounded-xl p-6">

            <div className="flex items-center gap-3 mb-3">
              <ActiveIcon size={22} className="text-foreground/70" />

              <h3 className="font-semibold text-foreground">
                {active.name}
              </h3>
            </div>

            <p className="text-sm text-foreground/60 leading-relaxed mb-6">
              {active.description}
            </p>

            {/* Skills */}
            <div className="flex flex-wrap gap-2">
              {active.skills.map((skill) => (
                <span
                  key={skill}
                  className="
                    px-3 py-2 rounded-lg
                    bg-foreground/5
                    border border-foreground/10
                    text-sm text-foreground
                  "
                >
                  {skill}
                </span>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
