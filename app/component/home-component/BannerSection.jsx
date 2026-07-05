import Link from "next/link";

export default function BannerSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-sky-600 to-cyan-500 px-8 py-16 text-white shadow-xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.2),_transparent_35%)]" />
      <div className="relative max-w-2xl">
        <span className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium text-white">
          Flowbite-inspired landing page
        </span>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Create a polished online presence for your next big idea.
        </h1>
        <p className="mt-5 text-lg leading-8 text-blue-50">
          Showcase your story, feature your products, and guide visitors with a clear and modern experience.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/product"
            className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
          >
            Explore products
          </Link>
          <Link
            href="/about-us"
            className="rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Learn more
          </Link>
        </div>
      </div>
    </section>
  );
}
