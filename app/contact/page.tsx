import type { Metadata } from "next";
import { Reveal } from "@/components/Motion";
import { Label, PageHero, Title } from "@/components/ui";
import EnquiryForm from "@/components/EnquiryForm";
import { AwardIcon, BoltIcon, MailIcon, PeopleIcon, PhoneIcon, PinIcon, TruckIcon, WhatsAppGlyph } from "@/components/Icons";
import { site, whatsappLink } from "@/lib/site";
import { btnPrimary, btnWhatsApp, card } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Contact Us & Partner With Ifé Energy",
  description:
    "Talk to an Ifé Energy engineer by phone, WhatsApp or email, or partner with us on mini-grids, campus solar and training programmes.",
  alternates: { canonical: "/contact" },
};

const partnerTypes = [
  { icon: BoltIcon, title: "Funders & investors", text: "Back mini-grids and solar programmes with measurable impact." },
  { icon: PeopleIcon, title: "NGOs & development partners", text: "Co-deliver energy access and women-in-energy training." },
  { icon: AwardIcon, title: "Schools & universities", text: "Bring Solar Café and campus power to your students." },
  { icon: TruckIcon, title: "Distributors & installers", text: "Stock Ifé products or join our installer network." },
];

export default function ContactPage() {
  const channels = [
    { icon: WhatsAppGlyph, label: "WhatsApp", value: site.phone, href: whatsappLink(), tone: "bg-[#25D366] text-white", external: true },
    { icon: PhoneIcon, label: "Call us", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}`, tone: "bg-sun text-ink" },
    { icon: MailIcon, label: "General enquiries", value: site.email, href: `mailto:${site.email}`, tone: "bg-sky text-white" },
    { icon: PinIcon, label: "Visit", value: "[OFFICE ADDRESS]", tone: "bg-navy text-sun-yellow" },
  ];

  return (
    <>
      <PageHero
        compact
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Contact"
        title={<>Talk to a real <span className="text-sun">engineer.</span></>}
        sub="Questions about a product, a quote for a full system, or an idea for a partnership: we'd love to hear from you."
      />

      {/* Channels */}
      <section className="container-x -mt-px pt-14 md:pt-20">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map(({ icon: Icon, label, value, href, tone, external }, i) => {
            const inner = (
              <>
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${tone}`}>
                  <Icon width={24} height={24} strokeWidth={1.9} />
                </span>
                <span className="mt-5 block text-[13px] font-bold uppercase tracking-[0.1em] text-muted">{label}</span>
                <span className="mt-1 block break-words text-[17px] font-bold">{value}</span>
              </>
            );
            return (
              <Reveal as="li" key={label} delay={i * 0.06}>
                {href ? (
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`${card} block h-full p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift`}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={`${card} h-full p-6`}>{inner}</div>
                )}
              </Reveal>
            );
          })}
        </ul>
      </section>

      {/* Form */}
      <section className="container-x py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <Label>Send a message</Label>
            <h2 className="mt-3 text-[34px] font-bold leading-[1.04] md:text-[46px]">How can we help?</h2>
            <p className="mt-5 text-[17px] font-medium leading-relaxed text-muted">
              Fill in the form and it opens WhatsApp with your message ready to send. Prefer email? Write to us at {site.email}.
            </p>
            <dl className="mt-8 space-y-4 border-t border-line pt-8">
              <div>
                <dt className="text-[13px] font-bold uppercase tracking-[0.1em] text-muted">Opening hours</dt>
                <dd className="mt-1 text-[16px] font-bold">{site.hours}</dd>
              </div>
              <div>
                <dt className="text-[13px] font-bold uppercase tracking-[0.1em] text-muted">Installation coverage</dt>
                <dd className="mt-1 text-[16px] font-bold">[INSTALLATION AREAS] · Delivery nationwide</dd>
              </div>
            </dl>
          </Reveal>
          <Reveal delay={0.08} className={`${card} p-6 md:p-10`}>
            <EnquiryForm
              id="contact"
              subject="Hello Ifé Energy,"
              fields={[
                { name: "name", label: "Full name", required: true, autoComplete: "name", half: true },
                { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel", half: true },
                { name: "email", label: "Email", type: "email", autoComplete: "email", half: true },
                { name: "topic", label: "Topic", type: "select", required: true, options: ["Buying a product", "A full solar system", "Order or delivery", "Maintenance & support", "Something else"], half: true },
                { name: "message", label: "Message", type: "textarea", required: true },
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* Partner */}
      <section id="partner" className="relative scroll-mt-32 overflow-hidden bg-navy-deep text-white">
        <div aria-hidden className="absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgb(255_106_0/0.24),transparent_62%)]" />
        <div aria-hidden className="absolute -bottom-56 -left-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgb(92_184_46/0.18),transparent_62%)]" />
        <div className="container-x relative py-20 md:py-28">
          <Title light eyebrow="Partner with us" sub="We work with funders, development partners, schools and distributors to bring clean power further, faster.">
            Let&apos;s light up the next community together.
          </Title>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {partnerTypes.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 0.06} className="rounded-[20px] border border-white/10 bg-white/[0.04] p-6 transition hover:border-sun/50 hover:bg-white/[0.07]">
                <Icon width={30} height={30} strokeWidth={1.7} className="text-sun" />
                <h3 className="mt-5 font-sans text-[18px] font-bold">{title}</h3>
                <p className="mt-2 text-[15px] font-medium leading-relaxed text-white/70">{text}</p>
              </Reveal>
            ))}
          </ul>

          <div className="mt-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <h3 className="text-[28px] font-bold leading-tight md:text-[36px]">Tell us about your organisation.</h3>
              <p className="mt-4 text-[16.5px] font-medium leading-relaxed text-white/70">
                Our founder or partnerships lead will reply personally.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={whatsappLink("Hello Ifé Energy, I'd like to discuss a partnership.")} target="_blank" rel="noopener noreferrer" className={btnWhatsApp}>
                  <WhatsAppGlyph width={20} height={20} /> WhatsApp us
                </a>
                <a href={`mailto:${site.email}?subject=Partnership`} className={btnPrimary}>Email us</a>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="rounded-[24px] border border-white/10 bg-white/[0.04] p-6 md:p-10">
              <EnquiryForm
                dark
                id="partner"
                subject="Hello Ifé Energy, I'd like to discuss a partnership."
                fields={[
                  { name: "name", label: "Full name", required: true, autoComplete: "name", half: true },
                  { name: "org", label: "Organisation", required: true, autoComplete: "organization", half: true },
                  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
                  { name: "type", label: "Partnership type", type: "select", required: true, options: partnerTypes.map((p) => p.title), half: true },
                  { name: "message", label: "What would you like to do together?", type: "textarea", required: true },
                ]}
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
