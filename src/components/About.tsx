function About() {
  return (
    <section id="about" className="bg-neo-white px-4 pt-12 pb-6 sm:px-6 lg:px-8 lg:pt-14 lg:pb-7">
      <div className="mx-auto max-w-6xl">
        {/* About */}
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Image */}
          <div className="overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85"
              alt="Modern luxury interior"
              className="h-[300px] w-full object-cover sm:h-[380px]"
            />
          </div>

          {/* Content */}
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-neo-gold">
              About Neo Realty
            </p>

            <h2 className="text-2xl font-bold leading-tight text-neo-navy sm:text-3xl">
              Your Trusted Real Estate Partner
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-6 text-neo-text-muted">
              At Neo Realty and Consults Ltd, we help clients find the right
              property while providing trusted guidance for real estate
              investment.
            </p>

            <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neo-gold-light text-xs font-bold text-neo-gold-dark">
                  ✓
                </span>
                <span className="text-sm font-medium text-neo-text">
                  Expert Guidance
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neo-gold-light text-xs font-bold text-neo-gold-dark">
                  ✓
                </span>
                <span className="text-sm font-medium text-neo-text">
                  Secure Investments
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neo-gold-light text-xs font-bold text-neo-gold-dark">
                  ✓
                </span>
                <span className="text-sm font-medium text-neo-text">
                  Long-Term Value
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="mt-12">
          <div className="mb-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neo-gold">
              What We Do
            </p>

            <h2 className="mt-2 text-2xl font-bold text-neo-navy">
              Our Services
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="rounded-xl bg-neo-card p-4 sm:p-5">
              <div className="mb-3 text-2xl">⌂</div>

              <h3 className="text-sm font-bold text-neo-navy sm:text-base">
                Property Sales
              </h3>

              <p className="mt-1 text-xs leading-5 text-neo-text-muted sm:text-sm">
                Find and purchase the right property.
              </p>
            </div>

            <div className="rounded-xl bg-neo-card p-4 sm:p-5">
              <div className="mb-3 text-2xl">🤝</div>

              <h3 className="text-sm font-bold text-neo-navy sm:text-base">
                Consultation
              </h3>

              <p className="mt-1 text-xs leading-5 text-neo-text-muted sm:text-sm">
                Get guidance for your real estate decisions.
              </p>
            </div>

            <div className="rounded-xl bg-neo-card p-4 sm:p-5">
              <div className="mb-3 text-2xl">📈</div>

              <h3 className="text-sm font-bold text-neo-navy sm:text-base">
                Investments
              </h3>

              <p className="mt-1 text-xs leading-5 text-neo-text-muted sm:text-sm">
                Explore opportunities for long-term value.
              </p>
            </div>

            <div className="rounded-xl bg-neo-card p-4 sm:p-5">
              <div className="mb-3 text-2xl">🏢</div>

              <h3 className="text-sm font-bold text-neo-navy sm:text-base">
                Management
              </h3>

              <p className="mt-1 text-xs leading-5 text-neo-text-muted sm:text-sm">
                Professional support for your property.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
