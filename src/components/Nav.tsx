import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useHideOnScroll } from "../hooks/useHideOnScroll";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Path", href: "#path" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const resumeHref = `${import.meta.env.BASE_URL}Quido_Huba_CV.pdf`;

// Shared by the desktop nav and the mobile menu, so both look the same.
const linkStyle =
  "text-base font-medium text-muted hover:text-heading transition-all border-b-2 border-transparent hover:border-accent border-dotted inline-block hover:scale-125 duration-300 ease-out delay-100";
const resumeStyle =
  "rounded-lg bg-accent px-5 py-2 text-base font-semibold text-on-accent transition duration-300 ease-out hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const isHidden = useHideOnScroll();

  // While the menu is open, pressing anywhere except a nav link or button closes it.
  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      const target = event.target;
      if (target instanceof Element && target.closest("header a, header button")) {
        return;
      }
      setIsOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header
      className={`sticky top-0 z-20 bg-bg transition-transform duration-300 has-[:focus-visible]:translate-y-0 motion-reduce:transition-none ${
        isHidden && !isOpen ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <nav className="h-16 max-w-7xl mx-auto px-10 flex justify-between items-center">
        <a
          href="#"
          onClick={closeMenu}
          className="font-display text-xl tracking-tight font-black text-heading"
        >
          <span className="text-accent">Q</span>uido{" "}
          <span className="text-accent">H</span>uba
        </a>
        <ul className="hidden md:flex gap-8">
          {navItems.map((navItem) => (
            <li key={navItem.label}>
              <a
                className={linkStyle}
                href={navItem.href}
              >
                {navItem.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={resumeHref}
          target="_blank"
          rel="noreferrer"
          className={`hidden md:block ${resumeStyle}`}
        >
          My Resume
        </a>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen(!isOpen)}
          className="flex size-11 cursor-pointer items-center justify-center rounded-xl bg-chip text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
        >
          {isOpen ? <FaTimes className="size-5" /> : <FaBars className="size-5" />}
        </button>
      </nav>

      <ul
        id="mobile-menu"
        className={`absolute inset-x-0 top-full flex-col items-start gap-5 border-b border-line bg-bg px-10 pt-4 pb-8 md:hidden ${
          isOpen ? "flex" : "hidden"
        }`}
      >
        {navItems.map((navItem) => (
          <li key={navItem.label}>
            <a
              href={navItem.href}
              onClick={closeMenu}
              className={linkStyle}
            >
              {navItem.label}
            </a>
          </li>
        ))}
        <li>
          <a
            href={resumeHref}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
            className={`inline-block ${resumeStyle}`}
          >
            My Resume
          </a>
        </li>
      </ul>
    </header>
  );
}

export default Nav;
