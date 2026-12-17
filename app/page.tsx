"use client";

import dynamic from "next/dynamic";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Globe2,
  Layers3,
  Menu,
  MoveUpRight,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import GeoVisual from "@/components/GeoVisual";
import LabVisual from "@/components/LabVisual";

const EarthExperience = dynamic(() => import("@/components/EarthExperience"), {
  ssr: false,
  loading: () => <div className="earth-fallback" aria-hidden="true" />,
});

const investigations = [
  {
    number: "01",
    title: "Urban Heat Intelligence",
    category: "Earth observation / urban climate",
    status: "Research concept",
    copy: "Reading the thermal patterns of cities alongside built form and vegetation cover.",
    type: "heat",
  },
  {
    number: "02",
    title: "Nigeria's Geological Architecture",
    category: "Geology / subsurface",
    status: "Research concept",
    copy: "A spatial investigation of geological structures and the forms hidden beneath the surface.",
    type: "geology",
  },
  {
    number: "03",
    title: "Flood Susceptibility",
    category: "Terrain / hydrology",
    status: "Research concept",
    copy: "Exploring the relationships between relief, flow paths and flood-prone landscapes.",
    type: "flood",
  },
  {
    number: "04",
    title: "Mining & Land Change",
    category: "Earth observation / environment",
    status: "Research concept",
    copy: "Comparing land-cover patterns to understand landscape change around mining areas.",
    type: "mining",
  },
  {
    number: "05",
    title: "River Migration",
    category: "Remote sensing / geomorphology",
    status: "Research concept",
    copy: "Tracing channel movement, erosion and accretion through observations of river corridors.",
    type: "river",
  },
] as const;

const capabilityAreas = [
  {
    key: "geospatial",
    title: "Geospatial",
    detail: "GIS · Remote sensing · Spatial analysis · Cartography · Terrain analysis",
    icon: Globe2,
  },
  {
    key: "programming",
    title: "Programming",
    detail: "Python · TypeScript · JavaScript · React · Next.js · FastAPI",
    icon: Layers3,
  },
  {
    key: "computational",
    title: "Computational",
    detail: "Geospatial automation · Spatial modelling · Data processing · Geospatial AI",
    icon: MoveUpRight,
  },
  {
    key: "visualisation",
    title: "Visualisation",
    detail: "Blender · Three.js · 3D terrain · Interactive maps",
    icon: ArrowUpRight,
  },
] as const;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCapability, setActiveCapability] = useState<string>("geospatial");
  const progressRef = useRef(0);
  const journeyRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let revert: (() => void) | undefined;
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (disposed || !journeyRef.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
          gsap
            .timeline({
              scrollTrigger: {
                trigger: journeyRef.current,
                start: "top top",
                end: "bottom bottom",
                scrub: 1.15,
              },
            })
            .to(progressRef, { current: 1, ease: "none", duration: 1 }, 0)
            .to(".hero-copy", { yPercent: -34, opacity: 0, ease: "power1.in" }, 0.1)
            .fromTo(
              ".journey-copy",
              { y: 65, opacity: 0, clipPath: "inset(18% 0 18% 0)" },
              { y: 0, opacity: 1, clipPath: "inset(0% 0 0% 0)", ease: "power2.out", duration: 0.22 },
              0.36,
            )
            .to(".journey-copy", { y: -35, opacity: 0, ease: "power1.in", duration: 0.12 }, 0.86);

          gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
            gsap.fromTo(
              element,
              { y: 36, opacity: 0, clipPath: "inset(0 0 14% 0)" },
              {
                y: 0,
                opacity: 1,
                clipPath: "inset(0 0 0% 0)",
                duration: 1,
                ease: "power3.out",
                scrollTrigger: { trigger: element, start: "top 84%", once: true },
              },
            );
          });

          gsap.utils.toArray<HTMLElement>(".project-visual").forEach((element) => {
            gsap.fromTo(
              element,
              { clipPath: "inset(9% 7% 9% 7%)", y: 32 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                y: 0,
                duration: 1.25,
                ease: "power3.out",
                scrollTrigger: { trigger: element, start: "top 84%", once: true },
              },
            );
          });

          gsap.utils.toArray<HTMLElement>(".lab-visual").forEach((element, index) => {
            gsap.fromTo(
              element,
              { y: 30, opacity: 0, rotateX: 8 },
              {
                y: 0,
                opacity: 1,
                rotateX: 0,
                duration: 1,
                delay: index * 0.08,
                ease: "power3.out",
                scrollTrigger: { trigger: element, start: "top 88%", once: true },
              },
            );
          });

          gsap.to(".contact-title span", {
            yPercent: -100,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: ".contact",
              start: "top 75%",
              end: "top 25%",
              scrub: 0.8,
            },
          });
        });

        revert = () => context.revert();
      },
    );

    return () => {
      disposed = true;
      revert?.();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Spatial Fazza home">
          <span>SPATIAL</span>
          <span>FAZZA</span>
        </a>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Primary navigation">
          <a href="#investigations" onClick={closeMenu}>Investigations</a>
          <a href="#laboratory" onClick={closeMenu}>Laboratory</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <button
          className="menu-button"
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Menu size={19} />
        </button>
      </header>

      <section className="journey-track" id="top" ref={journeyRef}>
        <div className="journey-stage">
          <EarthExperience progressRef={progressRef} />
          <div className="stage-vignette" aria-hidden="true" />
          <div className="stage-grid" aria-hidden="true" />
          <div className="stage-data stage-data-top mono">
            <span>EARTH OBSERVATORY / 001</span>
            <span>ILORIN · NIGERIA / 08.48° N 04.67° E</span>
          </div>
          <div className="hero-copy">
            <p className="eyebrow mono">Geospatial engineering / Earth observation / Spatial research</p>
            <h1>SPATIAL<br />FAZZA</h1>
            <p className="hero-tagline">BEYOND THE MAP.</p>
            <a className="primary-link" href="#investigations">
              Enter the observatory <ArrowDown size={16} />
            </a>
          </div>
          <div className="journey-copy">
            <p className="eyebrow mono">Surface approach / 08.48° N · 04.67° E</p>
            <h2>The planet is<br />the beginning.</h2>
            <p>Every pixel is a place. Every pattern, a question waiting to be investigated.</p>
          </div>
          <div className="stage-data stage-data-bottom mono">
            <span>CONTINUOUS OBSERVATION</span>
            <span className="scroll-progress">SCROLL TO APPROACH <span>↓</span></span>
            <span>SPATIAL FIELD NOTES / 01</span>
          </div>
        </div>
      </section>

      <section className="philosophy" id="philosophy">
        <div className="section-index mono" data-reveal><span>01</span><span>Point of view</span></div>
        <div className="philosophy-grid">
          <div className="philosophy-copy" data-reveal>
            <p className="eyebrow mono">Observe / interpret / reveal</p>
            <h2>The Earth is full of <em>stories.</em></h2>
            <p className="philosophy-body">
              Some are written across landscapes. Others are hidden beneath the surface,
              encoded in satellite imagery, geological structures and spatial patterns.
            </p>
            <p className="philosophy-end">I investigate them through geospatial science and technology.</p>
          </div>
          <div className="philosophy-plate" data-reveal>
            <div className="plate-heading mono"><span>FIELD PLATE / A</span><span>CONCEPT RELIEF</span></div>
            <LabVisual type="terrain" />
            <div className="plate-footer mono"><span>LANDSCAPE AS DATA</span><span>ILLUSTRATIVE</span></div>
          </div>
        </div>
        <div className="philosophy-edge mono"><span>THE MAP IS NOT THE TERRITORY</span><span>01 — 06</span></div>
      </section>

      <section className="investigations" id="investigations">
        <div className="investigations-heading" data-reveal>
          <div className="section-index mono"><span>02</span><span>Selected investigations</span></div>
          <p className="eyebrow mono">Five questions / many ways of seeing</p>
          <h2>Read the<br />living surface.</h2>
          <p className="investigation-note">Early-stage research concepts. The visuals are illustrative and do not represent measured results.</p>
        </div>
        <div className="project-list">
          {investigations.map((project, index) => (
            <article className={`project project-${project.type}`} key={project.number} data-reveal>
              <div className="project-visual">
                <GeoVisual type={project.type} />
                <div className="project-visual-index mono">{project.number}<span> / 05</span></div>
              </div>
              <div className="project-info">
                <div className="project-meta mono">
                  <span>{project.category}</span>
                  <span>{project.status}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.copy}</p>
                <a href="#contact" aria-label={`Discuss ${project.title}`}>
                  Discuss this investigation <ArrowUpRight size={17} />
                </a>
                <span className="project-index-large">{String(index + 1).padStart(2, "0")}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="laboratory" id="laboratory">
        <div className="lab-heading" data-reveal>
          <div className="section-index mono"><span>03</span><span>Spatial laboratory</span></div>
          <p className="eyebrow mono">Methods in motion / Experiments in progress</p>
          <h2>Make the<br />invisible legible.</h2>
          <p>Terrain, pixels and spatial models become material to think with—not just outputs to look at.</p>
        </div>
        <div className="lab-grid">
          {([
            ["01", "Terrain surfaces", "Elevation / form", "terrain"],
            ["02", "Point-cloud thinking", "Sampling / structure", "points"],
            ["03", "Land-cover patterns", "Classification / texture", "landcover"],
            ["04", "Spatial modelling", "Relationships / process", "model"],
          ] as const).map(([number, title, mode, type]) => (
            <article className="lab-card" data-reveal key={number}>
              <LabVisual type={type} />
              <div className="lab-card-meta mono"><span>{number} / LAB</span><span>{mode}</span></div>
              <h3>{title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="capabilities" id="capabilities">
        <div className="capability-heading" data-reveal>
          <div className="section-index mono"><span>04</span><span>Ways of working</span></div>
          <h2>One spatial<br />practice.</h2>
          <p>Explore the connections between the tools, methods and ways of seeing that shape my work.</p>
        </div>
        <div className="capability-system" data-reveal>
          <div className={`capability-map active-${activeCapability}`}>
            <svg viewBox="0 0 680 400" aria-hidden="true">
              <path className="network-link" d="M108 104 334 198 563 92M108 104l30 219 196-125M563 92l-25 231-204-125M138 323l400 0" />
              <path className="network-orbit" d="M60 196c0-90 124-160 276-160s276 70 276 160-124 160-276 160S60 286 60 196Z" />
              <path className="network-orbit orbit-two" d="M334 36v324M60 196h552" />
            </svg>
            {capabilityAreas.map(({ key, title, icon: Icon }) => (
              <button
                type="button"
                key={key}
                className={`capability-node node-${key}${activeCapability === key ? " selected" : ""}`}
                onMouseEnter={() => setActiveCapability(key)}
                onFocus={() => setActiveCapability(key)}
                onClick={() => setActiveCapability(key)}
                aria-pressed={activeCapability === key}
              >
                <Icon size={17} /><span>{title}</span>
              </button>
            ))}
            <div className="capability-center"><span>SPATIAL<br />PRACTICE</span></div>
          </div>
          <div className="capability-detail" aria-live="polite">
            <span className="eyebrow mono">Active discipline</span>
            <h3>{capabilityAreas.find(({ key }) => key === activeCapability)?.title}</h3>
            <p>{capabilityAreas.find(({ key }) => key === activeCapability)?.detail}</p>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-backdrop" aria-hidden="true"><LabVisual type="terrain" /></div>
        <div className="about-content">
          <div className="section-index mono" data-reveal><span>05</span><span>About the observer</span></div>
          <div className="about-grid">
            <h2 data-reveal>Grounded in<br />geology.<br /><em>Looking outward.</em></h2>
            <div className="about-copy" data-reveal>
              <p>
                I am a geology student at the University of Ilorin, Nigeria, drawn to
                the places where geology, spatial science and computation meet.
              </p>
              <p>
                I am learning to turn observations of the Earth into thoughtful
                questions, reproducible workflows and visual experiences that make
                complex processes easier to explore.
              </p>
              <span className="about-signoff mono">ILORIN, NIGERIA / FIELD NOTES CONTINUE</span>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-orbit" aria-hidden="true">
          <div className="contact-map-grid" />
          <span className="contact-coordinate mono">08° 29′ N<br />04° 40′ E</span>
        </div>
        <div className="contact-content">
          <div className="section-index mono" data-reveal><span>06</span><span>Open channel</span></div>
          <p className="eyebrow mono" data-reveal>Research / collaboration / conversation</p>
          <h2 className="contact-title" data-reveal><span>Have a spatial</span><span>problem?</span></h2>
          <a className="contact-link" href="mailto:hello@spatialfazza.space">
            Let&apos;s investigate it <ArrowRight size={22} />
          </a>
          <footer>
            <a className="brand footer-brand" href="#top"><span>SPATIAL</span><span>FAZZA</span></a>
            <span className="mono">© 2026 / BEYOND THE MAP</span>
            <a className="mono footer-email" href="mailto:hello@spatialfazza.space">HELLO@SPATIALFAZZA.SPACE</a>
          </footer>
        </div>
      </section>
    </main>
  );
}
