import { BsArrowDown, BsArrowUpRight } from "react-icons/bs";
import { FaGithub, FaLinkedin, FaCodepen } from "react-icons/fa6";
import LINKS from "../constants/links";

function Hero() {
  return (
    <section id="hero" className="relative pt-36 pb-24 lg:pt-44 lg:pb-32 portfolio-enter">
      <div aria-hidden="true" className="pointer-events-none absolute top-24 right-0 h-72 w-72 rounded-full border border-white/10 lg:h-[480px] lg:w-[480px]" />
      <div aria-hidden="true" className="pointer-events-none absolute top-36 right-12 h-48 w-48 rounded-full border border-white/5 lg:h-[380px] lg:w-[380px]" />

      <div className="relative z-10 max-w-5xl">
        <div className="mb-8 flex items-center gap-3 text-xs font-mono uppercase tracking-[0.25em] text-lightGray">
          <span className="h-2 w-2 rounded-full bg-white" />
          Portfolio / Frontend & UI Development
        </div>

        <h1 className="font-mono font-semibold leading-[1.03] tracking-tight text-[clamp(3.2rem,9vw,7.5rem)]">
          Building digital
          <span className="block text-lightGray">experiences</span>
          <span className="block">that work<span className="text-lightGray">.</span></span>
        </h1>

        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-xl">
            <p className="text-lg leading-relaxed text-lightGray md:text-xl">
              I'm <span className="text-white font-semibold">Reshma Lihe</span>, a frontend developer with 5+ years of experience crafting responsive websites, intuitive interfaces, and performance-focused web experiences.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-semibold text-black transition-colors duration-300 hover:bg-gray-200">
                Explore my work <BsArrowUpRight aria-hidden="true" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-3 rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition-colors duration-300 hover:border-white hover:bg-white/10">
                Get in touch <BsArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="flex gap-3 md:justify-end">
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hero-social"><FaGithub /></a>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hero-social"><FaLinkedin /></a>
            <a href={LINKS.codepen} target="_blank" rel="noopener noreferrer" aria-label="CodePen" className="hero-social"><FaCodepen /></a>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-20 flex items-center justify-between border-t border-white/15 pt-6 text-xs font-mono uppercase tracking-[0.18em] text-lightGray">
        <span>Design-minded. Development-driven.</span>
        <a href="#about" className="inline-flex items-center gap-2 transition-colors hover:text-white">Scroll to discover <BsArrowDown aria-hidden="true" /></a>
      </div>
    </section>
  );
}

export default Hero;
