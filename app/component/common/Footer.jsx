import Link from "next/link";

const footerLinks = [
  {
    title: "Explore",
    links: [
      { href: "/", label: "Home" },
      { href: "/about-us", label: "About" },
      { href: "/product", label: "Products" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "mailto:hello@flowbitestudio.com", label: "Contact" },
      { href: "/about-us", label: "Our story" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 lg:grid-cols-[1.3fr_0.7fr_0.7fr] lg:px-8">
        <div>
          <p className="text-xl font-semibold text-white">Flowbite Studio</p>
          <p className="mt-3 max-w-md text-sm leading-7 text-gray-400">
            Helping modern teams present their ideas with a polished, Flowbite-inspired digital experience.
          </p>
        </div>

        {footerLinks.map((group) => (
          <div key={group.title}>
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
              {group.title}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-800">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-4 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© 2026 Flowbite Studio. All rights reserved.</p>
          <p>Built with Next.js, Tailwind CSS, and Flowbite.</p>
        </div>
      </div>
    </footer>
  );
}
