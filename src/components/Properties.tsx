// Keep the property information separate from the JSX.
// This makes it easier to update listings without changing the card layout.
type Property = {
  name: string;
  location?: string;
  price: string;
  category: "Property" | "Investment";
  description?: string;
};

const properties: Property[] = [
  {
    name: "LA Court",
    location: "Lokogoma, Abuja",
    price: "₦150,000,000",
    category: "Property",
  },
  {
    name: "Brooks Haven",
    location: "Port Harcourt",
    price: "₦185,000,000",
    category: "Property",
  },
  {
    name: "Project Vest 4.0",
    price: "₦2M – ₦10M",
    category: "Investment",
    description: "15% for 6 months | 35% for 12 months",
  },
  {
    name: "Vera Apartments",
    price: "₦8,500,000",
    category: "Property",
    description: "10 units of 1-bedroom apartments",
  },
  {
    name: "Prime City",
    location: "Obirikwere, Port Harcourt",
    price: "₦10,000,000",
    category: "Property",
  },
  {
    name: "Ikemba City",
    price: "See available options",
    category: "Property",
  },
];

// Temporary representative photos for the concept.
// We'll replace these with the actual catalog photos before launch.
const propertyImages: Record<string, string> = {
  "LA Court":
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85",
  "Brooks Haven":
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
  "Project Vest 4.0":
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
  "Vera Apartments":
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
  "Prime City":
    "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=85",
  "Ikemba City":
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=85",
};

function Properties() {
  return (
    <section id="properties" className="bg-neo-cream px-4 pt-6 pb-12 sm:px-6 lg:px-8 lg:pt-7 lg:pb-14">
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neo-gold">
            Featured Properties
          </p>

          <h2 className="mt-2 text-2xl font-bold text-neo-navy sm:text-3xl">
            Find Your Next Property
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-neo-text-muted">
            Explore selected properties and real estate opportunities from Neo
            Realty and Consults Ltd.
          </p>
        </div>

        {/* Property cards will go here */}
        {/* Property cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property, index) => (
            <article
              key={property.name}
              className={`overflow-hidden rounded-xl border border-neo-border bg-white transition hover:shadow-lg ${
                index >= 3 ? "hidden sm:block" : ""
              }`}
            >
              {/* Property image */}
              <div className="relative">
                <img
                  src={propertyImages[property.name]}
                  alt={`Illustrative image for ${property.name}`}
                  className="h-48 w-full object-cover"
                />

                <span className="absolute left-3 top-3 rounded-full bg-neo-gold px-3 py-1 text-xs font-semibold text-neo-navy">
                  {property.category}
                </span>
              </div>

              {/* Property details */}
              <div className="p-5">
                <p className="text-xs text-neo-text-muted">
                  {property.location ||
                    (property.category === "Investment"
                      ? "Investment Opportunity"
                      : "Location details on request")}
                </p>

                <h3 className="mt-1 text-lg font-bold text-neo-navy">
                  {property.name}
                </h3>

                {property.description && (
                  <p className="mt-2 text-xs leading-5 text-neo-text-muted">
                    {property.description}
                  </p>
                )}

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-neo-border pt-4">
                  <div>
                    <p className="text-xs text-neo-text-muted">
                      {property.category === "Investment"
                        ? "Investment range"
                        : "Price"}
                    </p>
                    <p className="font-bold text-neo-navy">{property.price}</p>
                  </div>

                  <a
                    href={`https://wa.me/2349129247254?text=${encodeURIComponent(
                      `Hello, I'm interested in ${property.name}. Please share more details.`,
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-neo-navy px-4 py-2 text-xs font-semibold text-white transition hover:bg-neo-navy-light"
                  >
                    Enquire →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Properties;
