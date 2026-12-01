import { useState } from "react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <nav className="bg-neo-white border-b border-neo-border">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
        {/* Logo / Brand */}
        <div>
          <h1 className="text-3xl font-bold text-neo-navy">neo</h1>
          <p className="text-[10px] text-neo-text-muted">
            Realty and Consults Ltd
          </p>
        </div>

        {/* Navigation */}
        <div className="hidden flex items-center gap-8 lg:flex">
          <a href="#" className="font-medium text-neo-navy hover:text-neo-gold">
            Home
          </a>

          <a href="#" className="font-medium text-neo-navy hover:text-neo-gold">
            Properties
          </a>

          <a href="#" className="font-medium text-neo-navy hover:text-neo-gold">
            Investment Opportunities
          </a>

          <a href="#" className="font-medium text-neo-navy hover:text-neo-gold">
            About
          </a>

          <a href="#" className="font-medium text-neo-navy hover:text-neo-gold">
            Contact
          </a>
        </div>
        <div>
          <button className="hidden rounded-full bg-neo-gold px-6 py-3 font-semibold text-neo-navy transition hover:bg-neo-gold-dark lg:block">
            Get in Touch
          </button>
        </div>
        {/* CTA */}

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-2xl text-neo-navy lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? "✕" : "☰"}
        </button>
      </div>
      {isMenuOpen && (
        <div className="border-t border-neo-border bg-neo-white px-6 py-5 lg:hidden">
          <div className="flex flex-col gap-5">
            <a href="#" className="font-medium text-neo-navy">
              Home
            </a>

            <a href="#" className="font-medium text-neo-navy">
              Properties
            </a>

            <a href="#" className="font-medium text-neo-navy">
              Investment Opportunities
            </a>

            <a href="#" className="font-medium text-neo-navy">
              About
            </a>

            <a href="#" className="font-medium text-neo-navy">
              Contact
            </a>

            <button className="w-full rounded-full bg-neo-gold px-6 py-3 font-semibold text-neo-navy">
              Get in Touch
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
