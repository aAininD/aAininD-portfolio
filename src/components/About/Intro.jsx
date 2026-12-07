
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Intro() {
  return (
    <section className="px-4 py-20 max-w-4xl mx-auto mt-15">

      {/* Greeting */}
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
          <span className="text-3xl">👋</span> Hi, I'm Nur Ainin Damia
        </h1>
      </div>

      {/* Bio Content */}
      <div className="bg-card rounded-3xl p-8 border border-foreground/10">
        <div className="space-y-8">

          {/* Who I Am */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <h2 className="text-xs uppercase tracking-wider text-foreground/50 whitespace-nowrap">
                WHO I AM
              </h2>
              <div className="flex-1 h-px bg-foreground/10"></div>
            </div>

            <p className="text-foreground leading-relaxed text-base">
              I'm a Bachelor of Information Technology (Hons.) graduate
              from Universiti Teknologi MARA (UiTM), with an interest
              in database administration, enterprise IT and business
              analysis. My academic journey also includes recognition
              on the Dean's List for three out of six semesters.
              I enjoy exploring how technology can support business
              operations and solve practical problems.
            </p>
          </div>

          {/* What I Do */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <h2 className="text-xs uppercase tracking-wider text-foreground/50 whitespace-nowrap">
                WHAT I DO
              </h2>
              <div className="flex-1 h-px bg-foreground/10"></div>
            </div>

            <p className="text-foreground leading-relaxed text-base">
              I currently work as an IT Protégé in the aviation
              Maintenance, Repair and Overhaul (MRO) industry, where
              I am involved in an ERP initiative to digitalise
              operational processes. My work includes understanding
              business workflows, gathering requirements and
              preparing system documentation. I also have internship
              experience in Oracle Database Administration, gaining
              exposure to database configuration, monitoring,
              backup and recovery, and maintenance activities.
            </p>
          </div>

          {/* Areas of Interest */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <h2 className="text-xs uppercase tracking-wider text-foreground/50 whitespace-nowrap">
                AREAS OF INTEREST
              </h2>
              <div className="flex-1 h-px bg-foreground/10"></div>
            </div>

            <p className="text-foreground leading-relaxed text-base">
              My technical interests span Database Administration
              and Management, SQL, Enterprise Application Systems,
              Software Development, and Business Analysis &
              Requirements Engineering. I'm particularly interested
              in roles that combine technical knowledge with
              analytical thinking, system understanding and
              problem-solving.
            </p>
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
      </div>
    </section>
  );
}
