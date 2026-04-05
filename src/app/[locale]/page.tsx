import Image from "next/image";
import type { ElementType } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  ArrowDown,
  BarChart3,
  Check,
  MapPin,
  Shield,
  Zap,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LandingNav } from "@/components/landing/landing-nav";

export default async function LandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("landing");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingNav />

      <section className="relative overflow-hidden bg-background bg-[radial-gradient(ellipse_at_center,_rgba(34,197,94,0.08)_0%,_transparent_70%)] px-4 pb-24 pt-28 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row lg:items-center">
          <div className="flex-1 space-y-6">
            <span className="inline-flex rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
              {t("eyebrow")}
            </span>
            <h1 className="text-4xl font-black tracking-tighter text-[var(--foreground)] md:text-6xl lg:text-7xl">
              {t("hero")}
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-[var(--text-secondary)]">
              {t("heroSub")}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/register">{t("ctaPrimary")} →</Link>
              </Button>
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Link href="/login">{t("ctaDemo")}</Link>
              </Button>
            </div>
            <p className="text-xs text-[#52525b]">
              Trusted by savings groups across Nairobi, Kisumu, and Mombasa.
            </p>
          </div>
          <div className="relative flex-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#2a2a2a]">
              <Image
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&q=80"
                alt="African women in a community meeting"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-black/20 to-green-500/20" />
              <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-[#2a2a2a] bg-[#111]/90 p-4 backdrop-blur">
                <p className="text-xs text-[#a1a1aa]">Mchango wa Mwezi</p>
                <p className="font-mono text-lg font-bold text-white">
                  Ksh 5,000{" "}
                  <span className="text-green-400">
                    <Check className="inline h-4 w-4" /> Received
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-16 flex max-w-6xl justify-center">
          <ArrowDown className="h-6 w-6 animate-bounce text-green-500/60" />
        </div>
      </section>

      <section className="border-t border-[#1a1a1a] px-4 py-20 md:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight md:text-4xl">
            {t("howTitle")}
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Create or Join a Group",
                body: "Onboard members, roles, and contribution rules in minutes.",
              },
              {
                step: "02",
                title: "Manage Finances",
                body: "Track contributions, loans, penalties, and meetings in one ledger.",
              },
              {
                step: "03",
                title: "Grow Together",
                body: "Use analytics and reports to strengthen trust and outcomes.",
              },
            ].map((s) => (
              <Card key={s.step} className="relative">
                <CardContent className="space-y-3 pt-6">
                  <span className="text-5xl font-black text-[#1a1a1a]">
                    {s.step}
                  </span>
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <p className="text-sm text-[#a1a1aa]">{s.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#1a1a1a] px-4 py-20 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {[
            {
              title: "Table Banking",
              body: "Structured rotations with clear ledgers and accountability.",
            },
            {
              title: "Sacco Groups",
              body: "Governance-ready workflows for larger member bases.",
            },
            {
              title: "Merry-Go-Round",
              body: "Simple rounds with automated reminders and payouts.",
            },
          ].map((c) => (
            <Card
              key={c.title}
              className="hover:border-green-500/50 hover:shadow-green-900/10"
            >
              <CardContent className="space-y-2 pt-6">
                <h3 className="text-lg font-bold">{c.title}</h3>
                <p className="text-sm text-[#a1a1aa]">{c.body}</p>
                <Button variant="ghost" className="mt-2 px-0" asChild>
                  <Link href="/register">Learn more →</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-t border-[#1a1a1a] px-4 py-20 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-12">
          <FeatureRow
            icon={Shield}
            title="Blockchain-ready security"
            body="Hash-anchored records and audit trails designed for future on-chain verification—without slowing day-to-day operations."
            align="left"
          />
          <FeatureRow
            icon={Zap}
            title="Smart automation"
            body="Reminders for contributions, loan schedules, and meeting cadence—so treasurers spend less time chasing paperwork."
            align="right"
          />
          <FeatureRow
            icon={BarChart3}
            title="Real-time analytics"
            body="See group performance, defaults, and liquidity at a glance with dashboards built for Kenyan chamas."
            align="left"
          />
          <FeatureRow
            icon={MapPin}
            title="Kenyan focus"
            body="M-Pesa first workflows, KES formatting, and language support for English and Kiswahili."
            align="right"
          />
        </div>
      </section>

      <section className="border-t border-[#1a1a1a] px-4 py-20 md:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-center text-3xl font-bold">
            What members say
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
                quote:
                  "Our table banking group finally has one source of truth for contributions.",
                name: "David Otieno",
                group: "Kisumu Unity",
              },
              {
                img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
                quote:
                  "Loan tracking used to be spreadsheets—now everyone sees the same numbers.",
                name: "Grace Muthoni",
                group: "Nairobi Women Chama",
              },
              {
                img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
                quote:
                  "The Kiswahili interface helps our members who prefer Swahili day-to-day.",
                name: "Hassan Ali",
                group: "Coast Merchants",
              },
            ].map((x) => (
              <Card key={x.name}>
                <CardContent className="space-y-4 pt-6">
                  <div className="relative h-14 w-14 overflow-hidden rounded-full">
                    <Image
                      src={x.img}
                      alt=""
                      width={56}
                      height={56}
                      className="object-cover"
                    />
                  </div>
                  <p className="text-sm text-[#a1a1aa]">“{x.quote}”</p>
                  <div>
                    <p className="font-semibold">{x.name}</p>
                    <p className="text-xs text-[#52525b]">{x.group}</p>
                    <p className="mt-1 text-xs text-green-400">★★★★★</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#1a1a1a] px-4 py-20 md:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-center text-3xl font-bold">
            {t("pricingTitle")}
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Starter",
                price: "Free",
                blurb: "Up to 15 members",
                cta: "Start Free",
                highlight: false,
              },
              {
                name: "Pro",
                price: "Ksh 999/mo",
                blurb: "Advanced analytics and exports",
                cta: "Try Free 14 days",
                highlight: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                blurb: "Dedicated support and training",
                cta: "Contact Us",
                highlight: false,
              },
            ].map((p) => (
              <Card
                key={p.name}
                className={
                  p.highlight ? "border-green-500/50 ring-1 ring-green-500/30" : ""
                }
              >
                <CardContent className="space-y-4 pt-6">
                  {p.highlight && (
                    <span className="inline-block rounded-full bg-green-500/15 px-2 py-0.5 text-xs font-medium text-green-400">
                      Popular
                    </span>
                  )}
                  <h3 className="text-xl font-bold">{p.name}</h3>
                  <p className="font-mono text-2xl">{p.price}</p>
                  <p className="text-sm text-[#a1a1aa]">{p.blurb}</p>
                  <Button className="w-full" variant={p.highlight ? "default" : "secondary"}>
                    {p.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#1a1a1a] px-4 py-16 md:px-8">
        <div className="mx-auto max-w-3xl rounded-2xl border border-[#2a2a2a] bg-[#111] p-8 text-center">
          <h2 className="text-2xl font-bold">{t("newsletter")}</h2>
          <div className="mx-auto mt-6 flex max-w-lg flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="you@example.com"
              className="flex-1 rounded-xl border border-[#2a2a2a] bg-[#0f0f0f] px-4 py-3 text-sm text-white outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20"
            />
            <Button>{t("subscribe")}</Button>
          </div>
          <p className="mt-3 text-xs text-[#52525b]">
            By subscribing you agree to our Privacy Policy.
          </p>
        </div>
      </section>

      <footer className="border-t border-[#1a1a1a] bg-[#050505] px-4 py-12 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-bold">ChamaConnect</div>
            <p className="text-sm text-[#52525b]">
              Modern savings group infrastructure for Kenya and beyond.
            </p>
            <div className="flex gap-3 text-sm text-[#a1a1aa]">
              <span>TW</span>
              <span>IN</span>
              <span>FB</span>
              <span>WA</span>
            </div>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase text-[#52525b]">
              Quick Links
            </p>
            <ul className="space-y-2 text-sm text-[#a1a1aa]">
              <li>About</li>
              <li>Features</li>
              <li>Pricing</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase text-[#52525b]">
              Resources
            </p>
            <ul className="space-y-2 text-sm text-[#a1a1aa]">
              <li>Blog</li>
              <li>FAQ</li>
              <li>Community</li>
              <li>Events</li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase text-[#52525b]">
              Contact
            </p>
            <ul className="space-y-2 text-sm text-[#a1a1aa]">
              <li>hello@chamaconnect.ke</li>
              <li>+254-718-540-760</li>
              <li>Nairobi, Kenya</li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-[#1a1a1a] pt-8 text-xs text-[#52525b] md:flex-row">
          <p>© 2025 MUIAA Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureRow({
  icon: Icon,
  title,
  body,
  align,
}: {
  icon: ElementType;
  title: string;
  body: string;
  align: "left" | "right";
}) {
  const text = (
    <div className="flex-1 space-y-3">
      <div className="inline-flex rounded-xl bg-green-500/10 p-3 text-green-400">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="text-[#a1a1aa] leading-relaxed">{body}</p>
    </div>
  );
  const visual = (
    <div className="flex-1 rounded-2xl border border-[#2a2a2a] bg-[#111] p-8">
      <div className="aspect-video rounded-xl bg-gradient-to-br from-green-500/10 to-transparent" />
    </div>
  );
  return (
    <div
      className={`flex flex-col gap-8 md:flex-row md:items-center ${align === "right" ? "md:flex-row-reverse" : ""}`}
    >
      {text}
      {visual}
    </div>
  );
}
