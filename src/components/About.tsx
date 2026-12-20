import { BsArrowUpRight } from "react-icons/bs";
import { useInView } from "../hooks/useInView";
import LINKS from "../constants/links";
import profilePic from "../assets/reshma-photo.jpg";

const expertise = [
  { number: "01", title: "Frontend development", detail: "HTML5, CSS3, JavaScript, React, TypeScript, responsive UI" },
  { number: "02", title: "WordPress & CMS", detail: "Custom themes, Elementor, ACF, custom post types, PHP" },
  { number: "03", title: "Performance & integrations", detail: "Web performance, SEO, accessibility, REST APIs, GA4" },
  { number: "04", title: "Tools & collaboration", detail: "Figma, Git, GitHub, Tailwind CSS, Bootstrap, AI-assisted workflows" },
];

function About() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`relative py-20 lg:py-28 transition-all duration-700 ease-out ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
    >
      <div className="mb-12 flex items-center gap-4">
        <span className="font-mono text-xs tracking-[0.25em] text-lightGray">01 / THE PERSON BEHIND THE PIXELS</span>
        <span className="h-px flex-1 bg-white/15" />
      </div>

      <div className="grid items-start gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-white/15 bg-darkGray">
            <img src={profilePic} alt="Reshma Lihe" className="block h-[400px] w-full object-cover sm:h-[520px] lg:h-[560px]" />
          </div>
          <div className="absolute -bottom-5 right-5 rounded-2xl border border-white/20 bg-black px-5 py-4 shadow-xl">
            <span className="block font-mono text-3xl font-semibold">5+</span>
            <span className="block text-xs uppercase tracking-widest text-lightGray">Years of experience</span>
          </div>
        </div>

        <div className="lg:pt-4">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-lightGray">About me</p>
          <h2 className="font-mono text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Code with purpose.<span className="block text-lightGray">Design with care.</span>
          </h2>
          <div className="mt-8 max-w-2xl space-y-5 text-base leading-8 text-lightGray">
            <p>
              Hi, I'm <span className="font-semibold text-white">Reshma</span> — a frontend developer with 5+ years of experience turning ideas and designs into fast, responsive, user-friendly digital experiences.
            </p>
            <p>
              My work spans custom WordPress websites, landing pages, and React-based interfaces. I enjoy the details that make a website feel right: clean layouts, thoughtful interactions, accessibility, and performance.
            </p>
          </div>

          <div className="mt-10 border-t border-white/15">
            {expertise.map((item) => (
              <div key={item.number} className="grid grid-cols-[2rem_1fr] gap-4 border-b border-white/15 py-5 sm:grid-cols-[2rem_1fr]">
                <span className="pt-1 font-mono text-xs text-lightGray">{item.number}</span>
                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-lightGray">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 border-b border-white pb-2 font-semibold transition-colors hover:text-lightGray">
            Connect with me on LinkedIn <BsArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
