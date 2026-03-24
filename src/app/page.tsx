export default function Home() {
  const journey = [
    {
      role: "Flutter Developer (Contract)",
      company: "Polaris Digital Bank",
      period: "Oct 2024 - Nov 2024",
      detail:
        "Built Vulte 3.0 beneficiary workflows across profile and payments, including add/search/select flows and account/biller validation.",
    },
    {
      role: "Flutter Developer",
      company: "CraftyTech",
      period: "Jun 2024 - Aug 2024",
      detail:
        "Delivered MoneySwap from scratch with auth, wallet funding/swap/withdraw flows, Paystack integration, and beneficiary transfers.",
    },
    {
      role: "Frontend Engineer Flutter (Contract)",
      company: "Calm Global Information Technologies Ltd",
      period: "Dec 2023 - Apr 2024",
      detail:
        "Shipped package upgrades using Stripe, ads integration, profile management, and performance optimization for production stability.",
    },
    {
      role: "Flutter Engineer (Contract)",
      company: "Reelcruit Inc. (Montreal)",
      period: "Nov 2023 - Mar 2024",
      detail:
        "Led delivery of the ADDAD media app, managed timeline/resources, and enforced code quality through reviews and standards.",
    },
    {
      role: "Software Engineer (Contract)",
      company: "BuzyDev Technologies Ltd",
      period: "Oct 2021 - Aug 2024",
      detail:
        "Led teams building Mr. Empowerment and Hostengines, and delivered apps like LearnIt and Bell Global Express with scalable architecture.",
    },
  ];

  const stack = [
    "Flutter & Dart",
    "BLoC State Management",
    "REST API Integration",
    "Payment Integrations (Paystack, Stripe)",
    "Performance Optimization",
    "Agile Team Delivery",
  ];

  const liveApps = [
    {
      name: "African Proverbs",
      focus: "Culture & Language",
      playStore:
        "https://play.google.com/store/apps/details?id=com.app.african_proverbs_flutter",
      appStore: "https://apps.apple.com/us/app/african-proverbs/id6476089897",
    },
    {
      name: "Vulte",
      focus: "Fintech Banking",
      playStore: "https://play.google.com/store/apps/details?id=com.vulte.app",
      appStore: "https://apps.apple.com/us/app/vulte/id1541640258",
    },
    {
      name: "MoneySwap",
      focus: "Wallet & Currency Swap",
      playStore:
        "https://play.google.com/store/apps/details?id=com.africa.money_swap",
      appStore: "https://apps.apple.com/us/search?term=MoneySwap",
    },
    {
      name: "Reachme Socials",
      focus: "Social Platform",
      playStore:
        "https://play.google.com/store/search?q=Reachme%20Socials&c=apps",
      appStore: "https://apps.apple.com/us/search?term=Reachme%20Socials",
    },
    {
      name: "LearnIt",
      focus: "EdTech",
      playStore:
        "https://play.google.com/store/search?q=LearnIt%20app&c=apps",
      appStore: "https://apps.apple.com/us/search?term=LearnIt",
    },
  ];

  return (
    <div className="app-bg flex-1">
      <div className="noise-layer" />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-10 md:px-10 md:py-12">
        <section className="section-fade relative overflow-hidden rounded-3xl border border-[var(--stroke)] bg-[var(--surface)] p-7 backdrop-blur-xl md:p-10">
          <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-[var(--brand-red)]/25 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-[var(--brand-cyan)]/20 blur-3xl" />
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
            Flutter Software Engineer
          </p>
          <h1 className="mt-4 max-w-3xl font-mono text-4xl font-semibold leading-tight text-white md:text-6xl">
            Elvis Aisosa Igiebor
          </h1>
          <p className="mt-6 max-w-3xl text-sm leading-7 text-[var(--text-muted)] md:text-base">
            Dynamic mobile engineer focused on shipping polished Flutter
            products at startup speed with enterprise reliability. I build
            scalable app architecture, optimize performance across devices, and
            deliver user experiences that move real business metrics.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="mailto:igieborelvis@gmail.com"
              className="rounded-full border border-[var(--surface-strong)] bg-white/95 px-5 py-2 text-sm font-semibold text-black transition hover:bg-[var(--brand-gold)]"
            >
              igieborelvis@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/elvis-igiebor-software-engineer/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[var(--surface-strong)] px-5 py-2 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/10"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/Elvis-1?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[var(--surface-strong)] px-5 py-2 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/10"
            >
              GitHub
            </a>
            <span className="rounded-full border border-[var(--surface-strong)] px-5 py-2 text-sm text-[var(--text-muted)]">
              Ajah, Lekki, Nigeria
            </span>
          </div>
        </section>

        <section className="section-fade grid gap-6 md:grid-cols-[1.3fr_0.7fr]">
          <article className="rounded-3xl border border-[var(--stroke)] bg-[var(--surface)] p-7 backdrop-blur-xl md:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--text-muted)]">
              About Me
            </p>
            <h2 className="mt-4 font-mono text-2xl text-white md:text-3xl">
              Enterprise execution, product mindset, delivery focus.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[var(--text-muted)] md:text-base">
              I specialize in cross-platform app delivery with Flutter, from
              first architecture decisions to production release and iteration.
              My work spans fintech, media, education, and utility products,
              with a strong emphasis on reliable integrations and measurable
              user outcomes.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--surface-strong)] px-3 py-1 text-xs text-[#d6dff0]"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
          <article className="rounded-3xl border border-[var(--stroke)] bg-[var(--surface)] p-7 backdrop-blur-xl md:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--text-muted)]">
              Education
            </p>
            <h3 className="mt-4 font-mono text-xl text-white">
              University of Benin
            </h3>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Bachelor in Science and Engineering
            </p>
            <p className="mt-1 text-sm text-[#d6dff0]">2013 - 2018</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.26em] text-[var(--text-muted)]">
              Certification Highlights
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
              Flutter & Dart (Udemy, Acedemind), Python by Meta, Coursera OKR,
              and University of Michigan PHP/SQL specializations.
            </p>
          </article>
        </section>

        <section className="section-fade rounded-3xl border border-[var(--stroke)] bg-[var(--surface)] p-7 backdrop-blur-xl md:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--text-muted)]">
            Career Journey
          </p>
          <h2 className="mt-4 font-mono text-2xl text-white md:text-3xl">
            Recent roles and delivery timeline
          </h2>
          <div className="mt-8 grid gap-4">
            {journey.map((item) => (
              <article
                key={`${item.role}-${item.company}`}
                className="timeline-item rounded-2xl border border-[var(--surface-strong)] bg-[#091422]/80 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-mono text-lg text-white">{item.role}</h3>
                    <p className="text-sm text-[#d8e1f2]">{item.company}</p>
                  </div>
                  <span className="rounded-full border border-white/25 px-3 py-1 font-mono text-xs text-[var(--brand-gold)]">
                    {item.period}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-fade grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-[var(--stroke)] bg-[var(--surface)] p-7 backdrop-blur-xl md:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--text-muted)]">
              Portfolio
            </p>
            <h2 className="mt-4 font-mono text-2xl text-white md:text-3xl">
              Live products on Play Store and App Store.
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">
              Direct links to published apps. Click either badge to open each
              store listing.
            </p>
            <div className="mt-6 grid gap-3">
              {liveApps.map((app) => (
                <article
                  key={app.name}
                  className="rounded-2xl border border-[var(--surface-strong)] bg-[#0b1828]/80 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-base text-white">{app.name}</p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {app.focus}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={app.playStore}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-[#38e4c6]/40 bg-[#38e4c6]/20 px-3 py-1 text-xs font-semibold text-[#c8fff4] transition hover:bg-[#38e4c6]/30"
                      >
                        Play Store
                      </a>
                      <a
                        href={app.appStore}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-[#ffbf5f]/40 bg-[#ffbf5f]/20 px-3 py-1 text-xs font-semibold text-[#ffe5bb] transition hover:bg-[#ffbf5f]/30"
                      >
                        App Store
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </article>

          <article className="rounded-3xl border border-[var(--stroke)] bg-[var(--surface)] p-7 backdrop-blur-xl md:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--text-muted)]">
              Signature
            </p>
            <p className="mt-4 font-mono text-2xl text-white md:text-3xl">
              Build clean. Ship fast. Scale safely.
            </p>
            <p className="mt-5 text-sm leading-7 text-[var(--text-muted)]">
              Open to Flutter engineering opportunities, contract delivery, and
              high-impact product teams where reliability and speed both matter.
            </p>
            <a
              href="tel:+2348061464092"
              className="mt-6 inline-block rounded-full border border-[var(--surface-strong)] bg-white px-5 py-2 text-sm font-semibold text-black transition hover:bg-[var(--brand-cyan)]"
            >
              Call: +234 806 146 4092
            </a>
          </article>
        </section>
      </main>
    </div>
  );
}
