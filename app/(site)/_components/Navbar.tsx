import Link from "next/link";

const links = [
  { href: "/stars", label: "Chart" },
  { href: "/tonight", label: "Tonight" },
  { href: "/about", label: "Notes" },
];

function Navbar() {
  return (
    <header id="Nav" className="fixed top-0 left-0 z-50 w-full mix-blend-difference text-white">
      <nav className="flex items-center justify-between px-4 sm:px-8 py-4">
        <Link href="/" className="flex items-baseline gap-3">
          <span className="arabic text-2xl leading-none">أسماء</span>
          <span className="label hidden sm:inline opacity-70">Asma / Atlas</span>
        </Link>
        <div className="flex gap-5 sm:gap-8 label">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:opacity-60 transition-opacity">
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
