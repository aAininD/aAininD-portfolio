
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Intro() {
  return (
    <section className="px-4 py-20 max-w-4xl mx-auto mt-15">

      {/* Greeting */}
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-foreground">
          Greetings, I'm Nur Ainin Damia
        </h1>
      </div>

      
{/* Bio Content */}
<div className="bg-card rounded-3xl p-6 md:p-8 border border-foreground/10">
  <div className="space-y-10 md:space-y-12">

    {/* Who I Am */}
    <div>
      <div className="flex items-center gap-4 mb-4">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/50 whitespace-nowrap">
          WHO I AM
        </h2>
        <div className="flex-1 h-px bg-foreground/10"></div>
      </div>

      <p className="max-w-4xl text-foreground/85 text-base leading-7">
        I am a Bachelor of Information Technology (Hons.) graduate from
        Universiti Teknologi MARA (UiTM), with a foundation in database
        administration, software development and enterprise IT. During
        my academic journey, I developed a carpooling application as my
        Final Year Project and completed an internship in Oracle Database
        Administration. I consider myself an analytical and adaptable
        individual with a strong willingness to learn, the ability to work
        independently and an interest in solving technical problems,
        managing databases and improving business processes.
      </p>
    </div>

    {/* What I Do */}
    <div>
      <div className="flex items-center gap-4 mb-4">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/50 whitespace-nowrap">
          WHAT I DO
        </h2>
        <div className="flex-1 h-px bg-foreground/10"></div>
      </div>

      <div className="max-w-4xl space-y-4 text-foreground/85 text-base leading-7">
        <p>
          I currently work as an IT Protégé in the aviation Maintenance,
          Repair and Overhaul (MRO) industry, where I contribute to the
          development of an ERP system aimed at digitalising operational
          processes. My involvement spans the project lifecycle, from
          planning and requirements gathering to system analysis and
          design. This includes understanding business workflows,
          identifying user requirements, designing Entity Relationship
          Diagrams (ERD), preparing workflow and use case diagrams,
          and documenting functional requirements.
        </p>

        <p>
          Previously, I completed an internship in Oracle Database
          Administration, where I gained practical experience in Oracle
          Database installation and configuration, database user, role
          and privilege management, and database monitoring. I also
          obtained the Oracle Cloud Infrastructure (OCI) Foundations
          certification, broadening my understanding of cloud
          infrastructure.
        </p>
      </div>
    </div>

    {/* Areas of Interest */}
    <div>
      <div className="flex items-center gap-4 mb-4">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/50 whitespace-nowrap">
          AREAS OF INTEREST
        </h2>
        <div className="flex-1 h-px bg-foreground/10"></div>
      </div>

      <p className="max-w-4xl text-foreground/85 text-base leading-7">
        My areas of interest include Database Administration and
        Management, Business Analysis and Requirements Engineering,
        and Software Development. I am particularly interested in
        database technologies, enterprise application systems, SQL,
        cloud infrastructure and system design. I aim to continuously
        strengthen my technical capabilities while developing my
        analytical and problem-solving skills, with the goal of
        contributing to reliable database environments, effective
        business systems and practical technology solutions.
      </p>
    </div>

  </div>
</div>


        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-12">
          <Link
            to="/contact"
            className="
              group flex items-center justify-center gap-3
              px-6 py-4
              bg-foreground text-background
              rounded-full font-semibold text-lg
              hover:scale-[1.02] transition-transform duration-300
              shadow-md hover:shadow-lg
              w-full sm:w-auto flex-1
            "
          >
            Let's Connect
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
          </Link>

          <a
            href="mailto:nurainindamia24@gmail.com"
            className="
              flex items-center justify-center
              px-6 py-4
              bg-foreground/5 text-foreground
              rounded-full font-semibold text-lg
              hover:scale-[1.02] transition-transform duration-300
              border border-foreground/10 hover:border-foreground/20
              w-full sm:w-auto flex-1
            "
          >
            Email Me
          </a>
        </div>
    </section>
  );
}
