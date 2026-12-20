import { BsArrowUpRight } from "react-icons/bs";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();


  const handleNavClick = (targetId: string) => {
    setOpen(false);

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document
          .getElementById(targetId)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 200);
    } else {
      document
        .getElementById(targetId)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };


  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-black/60 backdrop-blur">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 lg:px-8 py-6">
        <button
          type="button"
          onClick={() => handleNavClick("hero")}
          className="text-2xl font-medium text-white"
          aria-label="Go to top"
        >
          Reshma&nbsp;Lihe
        </button>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          <button
            type="button"
            onClick={() => handleNavClick("about")}
            className="text-lightGray hover:text-white transition duration-300"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("work")}
            className="text-lightGray hover:text-white transition duration-300"
          >
            Work
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("projects")}
            className="text-lightGray hover:text-white transition duration-300"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("contact")}
            className="text-lightGray hover:text-white transition duration-300"
          >
            Contacts
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="md:hidden relative flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition-colors duration-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          <span className="relative block h-5 w-5" aria-hidden="true">
            <span className={`absolute left-0 top-[4px] h-[2px] w-5 rounded-full bg-white transition-transform duration-300 ease-in-out ${open ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`absolute left-0 top-[9px] h-[2px] w-5 rounded-full bg-white transition-all duration-200 ease-in-out ${open ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"}`} />
            <span className={`absolute left-0 top-[14px] h-[2px] w-5 rounded-full bg-white transition-transform duration-300 ease-in-out ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <div
        id="mobile-navigation"
        aria-hidden={!open}
        className={`md:hidden absolute left-0 right-0 top-full overflow-hidden border-b border-white/15 bg-transparent shadow-2xl transition-all duration-300 ease-out ${open ? "max-h-[420px] opacity-100 visible" : "max-h-0 opacity-0 invisible"}`}
      >
        <nav aria-label="Mobile navigation" className="mx-auto max-w-6xl px-6 pb-7 pt-4">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-lightGray">Navigate</p>
          {[
            { label: "About", target: "about" },
            { label: "Work", target: "work" },
            { label: "Projects", target: "projects" },
            { label: "Contact", target: "contact" },
          ].map((item) => (
            <button
              key={item.target}
              type="button"
              tabIndex={open ? 0 : -1}
              onClick={() => handleNavClick(item.target)}
              className="group flex w-full items-center gap-4 border-b border-white/10 py-4 text-left text-white transition-colors duration-200 hover:text-lightGray focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <span className="flex-1 text-2xl font-medium tracking-tight">{item.label}</span>
              <BsArrowUpRight aria-hidden="true" className="h-10 w-10 rounded-full border border-white/30 bg-transparent p-3 text-white transition-all duration-300 group-hover:translate-x-1 group-hover:rotate-45 group-hover:bg-white group-hover:text-black" />
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
