function Footer() {
  return (
    <footer className="bg-neo-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Main footer */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <div className="flex items-center">
            <img
              src="/neo-logo.png"
              alt="Neo Realty and Consults Ltd"
              className="-ml-2 h-9 w-9 object-contain"
            />

            <h1 className="-ml-1 text-xl font-bold text-white">
              neo
            </h1>
          </div>

            <p className="-mt-2 text-[10px] text-white/50">
              Realty and Consults Ltd
            </p>

            <p className="mt-4 max-w-xs text-xs leading-5 text-white/60">
              Guiding you home, safe-guarding and multiplying your investments.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neo-gold">
              Quick Links
            </h3>

            <div className="mt-4 flex flex-col gap-2">
              <a href="#" className="text-xs text-white/60 hover:text-white">
                Home
              </a>

              <a href="#properties" className="text-xs text-white/60 hover:text-white">
                Properties
              </a>

              <a
                href="#investment-opportunities"
                className="text-xs text-white/60 hover:text-white"
              >
                Investment Opportunities
              </a>

              <a href="#" className="text-xs text-white/60 hover:text-white">
                About
              </a>
            </div>
          </div>

          {/* Contact */}
          <div id="contact">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neo-gold">
              Contact
            </h3>

            <div className="mt-4 flex flex-col gap-2">
              <a
                href="tel:+2349129247254"
                className="text-xs text-white/60 hover:text-white"
              >
                +234 912 924 7254
              </a>

              <a
                href="https://wa.me/2349129247254"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-white/60 hover:text-white"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* CTA */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neo-gold">
              Ready to Get Started?
            </h3>

            <p className="mt-3 text-xs leading-5 text-white/60">
              Talk to Neo Realty about your next property or investment.
            </p>

            <a
              href="https://wa.me/2349129247254"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex rounded-full bg-neo-gold px-5 py-2.5 text-xs font-semibold text-neo-navy transition hover:bg-neo-gold-dark"
            >
              Talk to Us →
            </a>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-8 border-t border-white/10 pt-5">
          <p className="text-[10px] text-white/40">
            © {new Date().getFullYear()} Neo Realty and Consults Ltd. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;