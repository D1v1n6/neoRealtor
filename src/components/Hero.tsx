function Hero() {
  return (
    <section className="relative min-h-[650px] overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85')",
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-neo-navy/80" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto flex min-h-[650px] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-neo-gold">
            Neo Realty and Consults Ltd
          </p>

          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Guiding You Home.
            <span className="block text-neo-gold">
              Growing Your Investments.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Discover carefully selected properties and real estate investment
            opportunities with Neo Realty and Consults Ltd.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button className="rounded-full bg-neo-gold px-7 py-3.5 font-semibold text-neo-navy transition hover:bg-neo-gold-dark">
              Explore Properties →
            </button>

            <button className="rounded-full border border-white px-7 py-3.5 font-semibold text-white transition hover:bg-white hover:text-neo-navy">
              Talk to Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
