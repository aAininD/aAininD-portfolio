
import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Linkedin, Github, Youtube } from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const containerRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  const images = [
    "/project-imgs/oracle-installation.png",
    "/project-imgs/erp-system.png",
    "/project-imgs/coride-home.png",
  ];

  useGSAP(
    () => {
      gsap.from(".cta-animate", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.15,
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="px-6 py-20 max-w-4xl mx-auto bg-card
      border border-foreground/10
      rounded-3xl text-center"
    >
      {/* Header */}
      <div className="mb-16 space-y-6">
        <h2 className="cta-animate text-4xl font-bold text-foreground">
          Let's Connect!
        </h2>

        <p className="cta-animate text-foreground/50 text-base">
          Interested in my work or looking to connect?
          <br />
          Feel free to explore my projects and get in touch.
        </p>

        {/* CTA + Socials */}
        <div className="cta-animate flex flex-col items-center gap-6">
          <Link
            to="/projects"
            className="
              group inline-flex items-center gap-2
              px-6 py-3
              bg-foreground text-background
              rounded-full font-semibold
              hover:scale-105 transition-transform
            "
          >
            Explore My Projects
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          {/* Social Icons */}
          <div className="flex items-center gap-6 mt-2">
            <a
              href="https://www.linkedin.com/in/nur-ainin-damia-muhammad-azharan-52516b377"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-foreground/40 hover:text-foreground transition"
            >
              <Linkedin size={25} />
            </a>

            <a
              href="https://github.com/aAininD"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-foreground/40 hover:text-foreground transition"
            >
              <Github size={25} />
            </a>

            <a
              href="https://youtu.be/bmHSe9-VJY0"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="text-foreground/40 hover:text-foreground transition"
            >
              <Youtube size={25} />
            </a>
          </div>
        </div>
      </div>

      {/* Carousel */}
      <div
        className="cta-animate relative overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className={`flex gap-6 animate-scroll ${
            isPaused ? "paused" : ""
          }`}
        >
          {[...images, ...images].map((img, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 w-80 h-96 rounded-3xl overflow-hidden shadow-sm"
            >
              <img
                src={img}
                alt={`Project ${((idx % 3) + 1)}`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
            </div>
          ))}
        </div>

        <p className="text-base text-foreground/50 mt-15">
          Designed & Developed by Ainin Damia
        </p>
      </div>

      {/* Carousel Animation */}
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 20s linear infinite;
        }

        .paused {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
