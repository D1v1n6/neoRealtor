function Investment() {
  return (
    <section
      id="investment-opportunities"
      className="bg-neo-white px-3 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10"
    >
      <div className="mx-auto max-w-7xl rounded-2xl bg-neo-navy px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
          {/* Investment introduction */}
          <div className="max-w-lg">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neo-gold sm:text-xs">
              Investment Opportunities
            </p>

            <h2 className="mt-2 text-xl font-bold leading-tight text-white sm:text-2xl lg:text-3xl">
              Smart Investment. Greater Returns.
            </h2>

            <p className="mt-3 text-xs leading-5 text-white/70 sm:text-sm">
              Explore real estate investment opportunities with Neo Realty and
              Consults Ltd.
            </p>
          </div>

          {/* Featured investment */}
          {/* Featured investment */}
          <div
            className="relative min-h-[190px] overflow-hidden rounded-xl bg-cover bg-center sm:min-h-[220px]"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85')",
            }}
          >
            {/* Dark overlay keeps the text readable */}
            <div className="absolute inset-0 bg-gradient-to-r from-neo-navy/90 via-neo-navy/60 to-neo-navy/20" />

            <div className="relative z-10 flex min-h-[190px] flex-col items-start justify-center p-5 sm:min-h-[220px] sm:p-6">
              <h3 className="mt-2 text-xl font-bold text-white sm:text-4xl">
                Project Vest 4.0
              </h3>

              <a
                href="https://wa.me/2349129247254?text=Hello%2C%20I%27m%20interested%20in%20Project%20Vest%204.0."
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex rounded-full bg-neo-gold px-5 py-2.5 text-xs font-semibold text-neo-navy transition hover:bg-neo-gold-dark"
              >
                Learn More →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Investment;
