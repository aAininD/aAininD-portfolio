
import {
  Database,
  Workflow,
  MonitorCog,
  TestTube,
} from "lucide-react";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const expertise = [
  {
    number: "01",
    icon: Database,
    title: "Database Administration",
    description:
      "Hands-on exposure to Oracle Database administration, including installation, configuration, patching, monitoring, user management, RMAN backup and recovery, and SQL operations.",
    tags: ["Oracle Database", "SQL", "RMAN", "Linux"],
  },
  {
    number: "02",
    icon: Workflow,
    title: "Business Analysis & Requirements",
    description:
      "Analysing operational workflows, engaging with users to understand business needs, and translating requirements into structured documentation, process flows and system diagrams.",
    tags: ["Requirements Gathering", "Process Analysis", "Documentation"],
  },
  {
    number: "03",
    icon: MonitorCog,
    title: "Enterprise Systems & ERP",
    description:
      "Contributing to the analysis and design of a customised MRO ERP system, with a focus on understanding business operations, defining system requirements and supporting digital transformation.",
    tags: ["ERP", "System Analysis", "Workflow Design"],
  },
  {
    number: "04",
    icon: TestTube,
    title: "Software Development & Testing",
    description:
      "Experience in Java-based application development, Firebase integration and software testing, including User Acceptance Testing (UAT) and manual test execution.",
    tags: ["Java", "Firebase", "UAT", "Manual Testing"],
  },
];

export default function Services() {
  const sectionRef = useRef(null);

  useGSAP(() => {
  gsap.fromTo(
    ".expertise-card",
    {
      y: 35,
      opacity: 0,
    },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.15,
      ease: "power2.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        once: true,
      },
    }
  );
}, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="px-6 py-24 max-w-6xl mx-auto"
    >
      {/* Section Header */}
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#A91834] mb-3">
          What I Work With
        </p>

        <h2 className="text-3xl md:text-4xl font-semibold text-foreground">
          Areas of Expertise
        </h2>

        <p className="text-sm md:text-base text-foreground/60 mt-4 leading-relaxed">
          A combination of technical knowledge, analytical thinking and
          practical experience across databases, enterprise systems and
          software projects.
        </p>
      </div>

      {/* Expertise Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {expertise.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.number}
              className="expertise-card group relative overflow-hidden p-7 md:p-8 bg-card border border-foreground/10 rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:border-[#A91834]/30 hover:shadow-xl"
            >
              {/* Number */}
              <div className="absolute top-7 right-8 text-4xl font-light text-foreground/10 transition-colors duration-300 group-hover:text-[#A91834]/25">
                {item.number}
              </div>

              {/* Icon */}
              <div className="w-12 h-12 rounded-2xl bg-[#A91834]/10 flex items-center justify-center mb-7 transition-colors duration-300 group-hover:bg-[#A91834]">
                <Icon className="w-6 h-6 text-[#A91834] transition-colors duration-300 group-hover:text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {item.title}
              </h3>

              <p className="text-sm text-foreground/65 leading-relaxed">
                {item.description}
              </p>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-2 mt-6">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-[#EDAE49]/15 text-foreground/75 border border-[#EDAE49]/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
