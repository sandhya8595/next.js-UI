const values = [
  {
    title: "Clarity",
    description: "We turn complex ideas into simple, understandable experiences.",
  },
  {
    title: "Craft",
    description: "Every layout and interaction is shaped with care and consistency.",
  },
  {
    title: "Momentum",
    description: "We help teams move quickly from concept to a polished launch.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
            About Us
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
            We build modern digital experiences that feel clear, warm, and useful.
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-gray-600">
            Flowbite Studio helps founders and growing teams present their products with confidence.
            Our work blends thoughtful design, strong messaging, and fast-moving execution.
          </p>
        </section>

        <section className="mt-8 grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <article key={value.title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900">{value.title}</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">{value.description}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
