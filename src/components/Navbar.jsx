import { useState, useEffect } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import navLinks from "../data/NavLinks";



const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);


  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map((link) =>
        document.getElementById(link.id)
      );

      sections.forEach((section) => {
        if (!section) return;

        const top = section.offsetTop - 120;
        const bottom = top + section.offsetHeight;

        if (window.scrollY >= top && window.scrollY < bottom) {
          setActive(section.id);
        }
      });
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (id) => {
    setIsOpen(false);

    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-white/80 shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <button
            onClick={() => handleClick("home")}
            className="text-2xl font-bold text-blue-600"
          />
           <span className="text-slate-900">
Arul<span className="text-blue-600">.</span>
</span>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={`font-medium transition-all duration-300 ${
                  active === item.id
                    ? "text-blue-600"
                    : "text-slate-700 hover:text-blue-600"
                }`}
              >
                {item.label}
              </button>
            ))}

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl transition duration-300"
            >
              Resume
            </a>
          </nav>

          {/* Mobile Button */}
          <button
            className="md:hidden text-3xl text-slate-700"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation"
          >
            {isOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
     <div className={`md:hidden bg-white shadow-xl border-t transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>

          <div className="flex flex-col py-4">

            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={`px-6 py-4 text-left transition ${
                  active === item.id
                    ? "text-blue-600 font-semibold"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="px-6 pt-4">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition"
              >
                Download Resume
              </a>
            </div>

          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;