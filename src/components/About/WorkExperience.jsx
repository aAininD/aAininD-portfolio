
import React from "react";

export default function WorkExperience() {
  return (
    <section id="experience" className="py-16">
      <div className="max-w-4xl mx-auto px-6">

        {/* Section Title */}
        <h2 className="text-2xl font-semibold mb-6">
          Professional Experience
        </h2>

        {/* Experience Card */}
        <div className="bg-card rounded-2xl border border-foreground/10 divide-y divide-foreground/10">

          <ExperienceItem
            date="June 2026 - Present"
            title="IT Protégé"
            company="Global Component Asia Sdn. Bhd."
            description="Involved in an ERP initiative to digitalise aviation MRO operations. Analyse existing business processes, engage with potential users to understand operational requirements, and prepare system documentation including workflow diagrams, use case diagrams, business requirements, activity diagrams and ERDs."
          />

          <ExperienceItem
            date="September - December 2025"
            title="Oracle Database Administrator Intern"
            company="Catalyst Commerce Systems Sdn. Bhd."
            description="Gained hands-on exposure to Oracle Database Administration, including database installation and configuration, user and privilege management, tablespace administration, RMAN backup and recovery, Data Guard monitoring, archive log checks and database maintenance activities."
          />

          <ExperienceItem
            date="2021"
            title="Temporary Sales Promoter"
            company="Retail Industry"
            description="Supported retail sales activities through customer engagement, product communication and day-to-day assistance. Developed interpersonal, communication and customer service skills through direct interaction with customers."
          />

        </div>
      </div>
    </section>
  );
}

/* ---------- Reusable Experience Item ---------- */
function ExperienceItem({ date, title, company, description }) {
  return (
    <div className="flex flex-col md:flex-row gap-6 px-6 py-6">

      {/* Date */}
      <div className="md:w-1/4 text-sm text-foreground/50">
        {date}
      </div>

      {/* Content */}
      <div className="md:w-3/4">
        <h3 className="font-medium text-foreground">
          {title}
          <span className="text-foreground/50 font-normal">
            {" "}· {company}
          </span>
        </h3>

        <p className="mt-2 text-foreground/50 leading-relaxed">
          {description}
        </p>
      </div>

    </div>
  );
}
