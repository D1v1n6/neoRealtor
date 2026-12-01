import { useState } from "react";

const testimonials = [
  {
    quote:
      "Your testimonial will appear here once we have a verified client review.",
    name: "Client Name",
    role: "Neo Realty Client",
  },
  {
    quote:
      "A second client testimonial can be added here when one is available.",
    name: "Client Name",
    role: "Neo Realty Client",
  },
  {
    quote: "Additional client experiences can be displayed in this space.",
    name: "Client Name",
    role: "Neo Realty Client",
  },
];

function WhyNeo() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonial = testimonials[currentTestimonial];
  return (
    <section className="bg-neo-cream px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        {/* Why Neo */}
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neo-gold sm:text-xs">
            Why Choose Neo
          </p>

          <h2 className="mt-2 text-xl font-bold text-neo-navy sm:text-2xl lg:text-3xl">
            A Better Way to Navigate Real Estate
          </h2>

          <div className="mt-6 grid grid-cols-3 gap-2">
            <div className="px-1 py-3 text-center">
              <div className="mb-2 text-2xl">🏡</div>

              <h3 className="text-xs font-bold text-neo-navy sm:text-sm">
                Property Guidance
              </h3>
            </div>

            <div className="px-1 py-3 text-center">
              <div className="mb-2 text-2xl">📈</div>

              <h3 className="text-xs font-bold text-neo-navy sm:text-sm">
                Investment Opportunities
              </h3>
            </div>

            <div className="px-1 py-3 text-center">
              <div className="mb-2 text-2xl">🤝</div>

              <h3 className="text-xs font-bold text-neo-navy sm:text-sm">
                Personalised Support
              </h3>
            </div>
          </div>
        </div>

        {/* Testimonial */}
        <div className="relative rounded-2xl bg-neo-white p-6 shadow-sm sm:p-7">
          <div className="text-xl font-semibold uppercase text-neo-gold lg:text-2xl">What Our Clients Say</div>

          <p className="mt-2 text-sm leading-6 text-neo-text-muted">
            {testimonial.quote}
          </p>

          <div className="mt-5">
            <p className="text-sm font-bold text-neo-navy">
              {testimonial.name}
            </p>

            <p className="text-xs text-neo-text-muted">{testimonial.role}</p>
          </div>

          {/* Carousel controls */}
          <div className="mt-5 flex items-center justify-between">
            <div className="flex gap-1.5">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    index === currentTestimonial
                      ? "w-5 bg-neo-gold"
                      : "w-1.5 bg-neo-border"
                  }`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() =>
                  setCurrentTestimonial(
                    (currentTestimonial - 1 + testimonials.length) %
                      testimonials.length,
                  )
                }
                className="flex h-8 w-8 items-center justify-center rounded-full border border-neo-border text-sm text-neo-navy transition hover:bg-neo-card"
                aria-label="Previous testimonial"
              >
                ←
              </button>

              <button
                onClick={() =>
                  setCurrentTestimonial(
                    (currentTestimonial + 1) % testimonials.length,
                  )
                }
                className="flex h-8 w-8 items-center justify-center rounded-full border border-neo-border text-sm text-neo-navy transition hover:bg-neo-card"
                aria-label="Next testimonial"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyNeo;
