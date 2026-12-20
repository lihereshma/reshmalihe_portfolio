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
        className={`
          md:hidden overflow-hidden bg-black/90 backdrop-blur border-t border-white/10
          transition-all duration-300 ease-out
          ${open ? "max-h-72 opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <nav className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1 text-base">
          <button
            type="button"
            onClick={() => handleNavClick("about")}
            className="rounded-lg px-3 py-3 text-left text-lightGray transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("projects")}
            className="rounded-lg px-3 py-3 text-left text-lightGray transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("work")}
            className="rounded-lg px-3 py-3 text-left text-lightGray transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            Work
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("contact")}
            className="rounded-lg px-3 py-3 text-left text-lightGray transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            Contacts
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
