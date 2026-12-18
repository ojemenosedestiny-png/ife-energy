import Image from "next/image";
import Link from "next/link";
import { categories, site } from "@/lib/site";
import NewsletterForm from "./Newsletter";
import { MailIcon, PhoneIcon, SocialIcon } from "./Icons";

const quick = [
  { label: "Shop", href: "/shop" },
  { label: "Solutions", href: "/solutions" },
  { label: "Our Impact", href: "/impact" },
  { label: "Solar Café", href: "/solar-cafe" },
  { label: "About us", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Partner with us", href: "/contact#partner" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-9 py-10 md:gap-12 md:py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.6fr] lg:py-20">
        <div className="col-span-2 md:col-span-1">
          <Image src="/images/logo-white.png" alt="Ifé Energy" width={600} height={295} className="h-10 w-auto md:h-12" />
          <p className="mt-4 max-w-xs text-sm md:mt-5 leading-relaxed text-white/60">
            Woman-led, youth-led solar engineering from Nigeria. {site.tagline}
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/70 md:mt-6 md:block md:space-y-2">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-white">
              <PhoneIcon width={16} height={16} /> {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-white">
              <MailIcon width={16} height={16} /> {site.email}
            </a>
          </div>
        </div>

        <FooterList title="Quick links" items={quick} />
        <FooterList title="Categories" items={categories.map((c) => ({ label: c.name, href: `/shop?category=${c.slug}` }))} />

        <div className="col-span-2 md:col-span-1">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/45">Newsletter</h2>
          <p className="mt-3 text-sm text-white/60 md:mt-5">Product drops, impact stories and solar tips. No spam.</p>
          <div className="mt-4 md:mt-5">
            <NewsletterForm dark id="footer-newsletter" />
          </div>
          <ul className="mt-6 flex gap-2 md:mt-8" aria-label="Social media">
            {Object.entries(site.socials).map(([name, href]) => (
              <li key={name}>
                <a
                  href={href}
                  aria-label={name === "x" ? "X (Twitter)" : name[0].toUpperCase() + name.slice(1)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-leaf hover:text-leaf"
                >
                  <SocialIcon name={name} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 pb-24 pt-5 text-[13px] text-white/50 sm:flex-row sm:items-center sm:justify-between sm:py-6">
          <p>© 2026 Ifé Energy. Energy Always &amp; Everywhere.</p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
            <span>Payments secured by Paystack</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/45">{title}</h2>
      <ul className="mt-3 space-y-2 text-[14px] text-white/80 md:mt-5 md:space-y-3 md:text-[15px]">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="transition hover:text-leaf">{i.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
