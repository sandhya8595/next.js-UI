const products = [
  {
    name: "Launchpad",
    price: "$49/mo",
    description: "A polished starter experience for new ideas, services, and product announcements.",
    features: ["Responsive sections", "Simple navigation", "Fast onboarding"],
  },
  {
    name: "Growth Suite",
    price: "$89/mo",
    description: "A flexible package for teams that need stronger storytelling and conversion-focused pages.",
    features: ["Content blocks", "Call-to-action flows", "Scalable layout"],
  },
  {
    name: "Studio Pro",
    price: "$149/mo",
    description: "A premium setup with advanced structure, rich content, and a refined brand presentation.",
    features: ["Custom sections", "Premium visuals", "Dedicated support"],
  },
];

export default function ProductPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
            Products
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
            Flexible product packages for modern brands.
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-gray-600">
            Choose the package that matches your current stage and upgrade as your audience grows.
          </p>
        </section>

        <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <article key={product.name} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">{product.name}</h2>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                  {product.price}
                </span>
              </div>
              <p className="mt-4 text-sm leading-6 text-gray-600">{product.description}</p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
