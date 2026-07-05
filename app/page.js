import BannerSection from "./component/home-component/BannerSection";

const highlights = [
  {
    title: "Modern UI",
    description: "Thoughtful layouts and responsive design that feel polished on every screen size.",
  },
  {
    title: "Fast Delivery",
    description: "Launch pages and product experiences quickly with a clean component structure.",
  },
  {
    title: "Flexible Growth",
    description: "Scale your content and product story as your business expands with simple updates.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <BannerSection />

        <section className="mt-12 grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                ✦
              </div>
              <h2 className="text-lg font-semibold text-gray-900">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">{item.description}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
