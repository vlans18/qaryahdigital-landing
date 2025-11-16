"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import i18n from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";

/* ------------------------------------------------------------------ */
/* i18n SETUP                                                          */
/* ------------------------------------------------------------------ */

const resources = {
  en: {
    translation: {
      nav: {
        vision: "Vision",
        ai: "AI",
        chain: "Blockchain",
        sunnahmall: "SunnahMall",
        ibadah: "Ibadah",
        roadmap: "Roadmap",
        investor: "★ Investor",
        contact: "Contact",
      },
      hero: {
        badge: "Bismillah • Built in Singapore",
        title: "AI × Blockchain for the Ummah",
        body:
          "Qaryah is a super-app ecosystem and Kodana.ai is the AI workspace powering it. Together, we bring halal commerce (SunnahMall), Ibadah, and gold-pegged digital finance (QGT) into one trusted experience.",
        launch: "Launch Pilot",
        learn: "Learn More",
        chips: [
          "Shariah-minded Design",
          "Gold-pegged Utility (QGT)",
          "AI Agents & Prompt Compiler",
          "SG • MY • ID First",
        ],
      },
      sections: {
        vision: {
          title: "Vision",
          sub: "A resilient, ethical digital economy anchored on faith, value, and real assets.",
          f1t: "Trust by Design",
          f1d: "Privacy-first, halal monetization, transparent flows. Built for families, merchants, and communities.",
          f2t: "Real-World Value",
          f2d: "QGT transitions from KWD benchmark to fractional gold, enabling savings, spending, and redemption.",
          f3t: "AI That Serves",
          f3d: "Kodana’s Prompt Compiler and Risk & ROI Analyzer assist users to build, automate, and learn—safely.",
        },
        ai: {
          title: "Artificial Intelligence",
          sub: "From code generation to daily assistance—ethical, explainable, and multilingual.",
          f1t: "Kodana Prompt Compiler",
          f1s: "KPC",
          f1d: "Monaco-based IDE + multi-agent orchestration generates shadcn/Tailwind components, APIs, and tests on demand.",
          f2t: "Prompt Risk & ROI Analyzer",
          f2s: "PRA",
          f2d: "Pre-execution advisory estimates feasibility, cost, and compute—then suggests simpler, safer paths.",
          f3t: "Assistants: Nur & Aqid",
          f3d: "Two personas for guidance—respectful, tuned for Qaryah’s ecosystem tasks.",
          f4t: "Integrations",
          f4d: "Supabase Auth & DB, Vercel deploy, serverless functions, and optional on-prem containers for enterprises.",
        },
        chain: {
          title: "Blockchain",
          sub: "Transparent value with real-asset logic and pragmatic compliance.",
          f1t: "QGT Token",
          f1d: "Utility token initially benchmarked to KWD, migrating to fractional gold (≈0.0263 g/QGT) with minting fee.",
          f2t: "Wallet & Vault",
          f2d: "User wallet, merchant settlement, and Khizana (vault) for balances, points, and redemption workflow.",
          f3t: "Standards & Audits",
          f3d: "Clear mint/burn events, reserve attestations, and Shariah review—designed to meet ASEAN expectations.",
        },
        sunnahmall: {
          title: "SunnahMall (Commerce)",
          sub: "Halal marketplace with AI curation, loyalty (PVS), and merchant dashboards.",
          f1t: "Merchant Onboarding",
          f1d: "QR redemption, SKU sync, fees & commissions, settlement in SGD/KWD/QGT.",
          f2t: "Loyalty PVS",
          f2d: "Point Value System toward Dinar tiers; spend in-app or redeem via partners.",
          f3t: "Buyer Trust",
          f3d: "Reviews with verification, dispute resolution, and transparent policies.",
        },
        ibadah: {
          title: "Ibadah (Worship)",
          sub: "Daily Quran, Qiblah, Du'a, Dhikr, and Prayer Tracker—simple, reliable, offline-friendly.",
          f1t: "Prayer Timings",
          f1d: "SG/MY/ID regions with Hijri dates and notifications.",
          f2t: "Quran & Du'a",
          f2d: "Transliteration/translation, bookmarks, and reading goals with streaks.",
          f3t: "Family Mode",
          f3d: "Shared goals, kids’ badges, and privacy-minded analytics.",
        },
        token: {
          title: "Tokenomics Snapshot",
          sub: "High-level parameters for early readers (subject to change).",
          f1t: "Benchmark → Peg",
          f1d: "Phase 1: KWD benchmark. Phase 2: fractional gold (4.25 g = 1 Dinar).",
          f2t: "Mint Fee",
          f2d: "Progressive minting fee, transparent for ops and reserves.",
          f3t: "Utility",
          f3d: "Spend in SunnahMall, travel partners, and loyalty conversions.",
          f4t: "Compliance",
          f4d: "Shariah board oversight + regional legal review.",
        },
        roadmap: {
          title: "Roadmap",
          sub: "Lean sprints with measurable releases and revenue milestones.",
          p0: "P0 — 14 days",
          p0i: [
            "Landing + waitlist",
            "Auth (Supabase) + basic wallet UI",
            "SunnahMall placeholder, Ibadah basics",
          ],
          p1: "P1 — 30–60 days",
          p1i: [
            "Kodana KPC + PRA beta",
            "Merchant onboarding MVP + QR redemption",
            "QGT benchmarked issuance + ledger events",
          ],
          p2: "P2 — 90+ days",
          p2i: [
            "Gold-fraction peg migration",
            "Travel partners (Halalcation Phase 2)",
            "Mobile apps + audits + scale infra",
          ],
        },
        cta: {
          title: "Start the Pilot",
          subtitle: "Join the first 1,000 users and merchants",
          placeholder: "Your email",
          join: "Join Waitlist",
        },
        footer: {
          brand: "Qaryah • Kodana.ai",
          regions: "Singapore • Malaysia • Indonesia",
          contact: "Contact",
          legal: "Legal & Faith",
          legalItems: [
            "Shariah-minded design",
            "Transparent fees",
            "Community-first governance",
          ],
          rights: "© {{year}} Qaryah Digital • All rights reserved",
        },
        ui: { language: "Language" },
      },
    },
  },
  ms: {
    translation: {
      nav: {
        vision: "Visi",
        ai: "AI",
        chain: "Rantaian Blok",
        sunnahmall: "SunnahMall",
        ibadah: "Ibadah",
        roadmap: "Pelan Jalan",
        investor: "★ Pelabur",
        contact: "Hubungi",
      },
      hero: {
        badge: "Bismillah • Dibina di Singapura",
        title: "AI × Rantaian Blok untuk Ummah",
        body:
          "Qaryah ialah ekosistem super-app dan Kodana.ai ialah ruang kerja AI yang memacukannya. Bersama, kami menghimpunkan perdagangan halal (SunnahMall), Ibadah, dan kewangan digital bersandarkan emas (QGT) dalam satu pengalaman yang dipercayai.",
        launch: "Lancarkan Perintis",
        learn: "Ketahui Lagi",
        chips: [
          "Reka Bentuk Berasaskan Syariah",
          "Utiliti Bersandarkan Emas (QGT)",
          "Ejen AI & Prompt Compiler",
          "SG • MY • ID Dahulu",
        ],
      },
      sections: {
        vision: {
          title: "Visi",
          sub: "Ekonomi digital beretika yang berdaya tahan, berpaksikan iman, nilai dan aset sebenar.",
          f1t: "Kepercayaan Secara Reka Bentuk",
          f1d: "Privasi diutamakan, pengewangan halal, aliran yang telus. Dibina untuk keluarga, peniaga dan komuniti.",
          f2t: "Nilai Dunia Sebenar",
          f2d: "QGT beralih daripada penanda aras KWD kepada emas pecahan, membolehkan simpanan, perbelanjaan dan penebusan.",
          f3t: "AI yang Membantu",
          f3d: "Prompt Compiler dan Risk & ROI Analyzer Kodana membantu bina, automasi dan belajar—dengan selamat.",
        },
        ai: {
          title: "Kecerdasan Buatan",
          sub: "Daripada jana kod ke pembantu harian—beretika, boleh diterangkan, berbilang bahasa.",
          f1t: "Kodana Prompt Compiler",
          f1s: "KPC",
          f1d: "IDE berasaskan Monaco + orkestrasi multi-agent menjana komponen shadcn/Tailwind, API dan ujian on-demand.",
          f2t: "Prompt Risk & ROI Analyzer",
          f2s: "PRA",
          f2d: "Nasihat pra-pelaksanaan anggar kebolehlaksanaan, kos dan komput—kemudian cadang laluan yang lebih mudah, selamat.",
          f3t: "Pembantu: Nur & Aqid",
          f3d: "Dua persona untuk panduan—beradab, ditala untuk tugas ekosistem Qaryah.",
          f4t: "Integrasi",
          f4d: "Supabase Auth & DB, deploy Vercel, fungsi serverless, dan kontena on-prem untuk perusahaan.",
        },
        chain: {
          title: "Rantaian Blok",
          sub: "Nilai telus dengan logik aset nyata dan pematuhan pragmatik.",
          f1t: "Token QGT",
          f1d: "Token utiliti dibenchmark kepada KWD, beralih kepada emas pecahan (≈0.0263 g/QGT) dengan yuran minting.",
          f2t: "Dompet & Khizana",
          f2d: "Dompet pengguna, penyelesaian peniaga, dan Khizana (peti simpanan) untuk baki, mata dan aliran penebusan.",
          f3t: "Piawaian & Audit",
          f3d: "Peristiwa mint/burn jelas, pengesahan rizab dan semakan Syariah—sasar piawaian ASEAN.",
        },
        sunnahmall: {
          title: "SunnahMall (Perdagangan)",
          sub: "Pasaran halal dengan kurasi AI, kesetiaan (PVS) dan papan pemuka peniaga.",
          f1t: "Onboarding Peniaga",
          f1d: "Penebusan QR, penyelarasan SKU, yuran & komisen, penyelesaian SGD/KWD/QGT.",
          f2t: "Kesetiaan PVS",
          f2d: "Sistem Nilai Mata menuju tier Dinar; belanja dalam aplikasi atau tebus melalui rakan kongsi.",
          f3t: "Kepercayaan Pembeli",
          f3d: "Ulasan dengan pengesahan, penyelesaian pertikaian dan dasar yang telus.",
        },
        ibadah: {
          title: "Ibadah (Ibadat)",
          sub: "Quran harian, Qiblah, Doa, Zikir dan Penjejak Solat—ringkas, boleh diharap, mesra luar talian.",
          f1t: "Waktu Solat",
          f1d: "Wilayah SG/MY/ID dengan tarikh Hijri dan pemberitahuan.",
          f2t: "Quran & Doa",
          f2d: "Transliterasi/terjemahan, penanda buku dan matlamat bacaan dengan streaks.",
          f3t: "Mod Keluarga",
          f3d: "Matlamat bersama, lencana anak dan analitik berorientasi privasi.",
        },
        token: {
          title: "Ringkasan Tokenomik",
          sub: "Parameter aras tinggi untuk pembaca awal (tertakluk perubahan).",
          f1t: "Penanda Aras → Peg",
          f1d: "Fasa 1: penanda aras KWD. Fasa 2: emas pecahan (4.25 g = 1 Dinar).",
          f2t: "Yuran Minting",
          f2d: "Yuran minting progresif yang telus, untuk operasi dan rizab.",
          f3t: "Utiliti",
          f3d: "Belanja di SunnahMall, rakan kembara, dan penukaran kesetiaan.",
          f4t: "Pematuhan",
          f4d: "Penyeliaan lembaga Syariah + kajian perundangan serantau.",
        },
        roadmap: {
          title: "Pelan Jalan",
          sub: "Sprint lean dengan keluaran boleh diukur dan tonggak hasil.",
          p0: "P0 — 14 hari",
          p0i: [
            "Halaman pendaratan + senarai tunggu",
            "Auth (Supabase) + UI dompet asas",
            "Placeholder SunnahMall, asas Ibadah",
          ],
          p1: "P1 — 30–60 hari",
          p1i: [
            "Kodana KPC + PRA beta",
            "Onboarding peniaga MVP + penebusan QR",
            "Terbitan QGT dibenchmark + peristiwa lejar",
          ],
          p2: "P2 — 90+ hari",
          p2i: [
            "Migrasi peg emas pecahan",
            "Rakan kembara (Halalcation Fasa 2)",
            "Apl mudah alih + audit + skala infra",
          ],
        },
        cta: {
          title: "Mulakan Perintis",
          subtitle: "Sertai 1,000 pengguna dan peniaga pertama",
          placeholder: "E-mel anda",
          join: "Sertai Senarai Tunggu",
        },
        footer: {
          brand: "Qaryah • Kodana.ai",
          regions: "Singapura • Malaysia • Indonesia",
          contact: "Hubungi",
          legal: "Undang-undang & Agama",
          legalItems: [
            "Reka bentuk berlandaskan Syariah",
            "Yuran & dasar telus",
            "Tadbir urus mengutamakan komuniti",
          ],
          rights: "© {{year}} Qaryah Digital • Hak cipta terpelihara",
        },
        ui: { language: "Bahasa" },
      },
    },
  },
} as const;

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: typeof window !== "undefined" ? localStorage.getItem("lang") || "en" : "en",
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });
}

/* ------------------------------------------------------------------ */
/* SHARED UI HELPERS                                                  */
/* ------------------------------------------------------------------ */

const useDir = () => {
  const { i18n } = useTranslation();
  useEffect(() => {
    const rtl = i18n.language?.startsWith("ar");
    if (typeof document !== "undefined") {
      document.documentElement.dir = rtl ? "rtl" : "ltr";
    }
  }, [i18n.language]);
};

const Feature = ({
  title,
  subtitle,
  desc,
}: {
  title: string;
  subtitle?: string;
  desc: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="rounded-2xl border border-emerald-700/20 bg-white/5 p-5 backdrop-blur-sm shadow-lg"
  >
    <h3 className="text-lg font-semibold text-emerald-300">
      {title} {subtitle && <span className="text-emerald-500/70">· {subtitle}</span>}
    </h3>
    <p className="mt-2 text-sm text-emerald-50/90 leading-relaxed">{desc}</p>
  </motion.div>
);

const SectionTitle = ({ title, sub }: { title: string; sub?: string }) => (
  <div className="mx-auto mb-8 max-w-3xl text-center">
    <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">{title}</h2>
    {sub && <p className="mt-3 text-emerald-50/80">{sub}</p>}
  </div>
);

/* ------------------------------------------------------------------ */
/* MAIN PAGE                                                          */
/* ------------------------------------------------------------------ */

export default function LandingPage() {
  const { t, i18n } = useTranslation();
  useDir();

  const [email, setEmail] = useState("");

  const nav = useMemo(
    () => [
      { label: t("nav.vision"), href: "#vision" },
      { label: t("nav.ai"), href: "#ai" },
      { label: t("nav.chain"), href: "#chain" },
      { label: t("nav.sunnahmall"), href: "#tijara" },
      { label: t("nav.ibadah"), href: "#ibadah" },
      { label: t("nav.roadmap"), href: "#roadmap" },
      { label: t("nav.investor"), href: "https://qaryahdigital.asia", external: true, highlight: true },
      { label: t("nav.contact"), href: "#contact" },
    ],
    [i18n.language, t]
  );

  const onChangeLang = (lng: string) => {
    i18n.changeLanguage(lng);
    if (typeof window !== "undefined") localStorage.setItem("lang", lng);
  };

  const handleWaitlist = () => {
    const to = "enquiry@qaryahdigital.com";
    const subject = "Qaryah Pilot Waitlist";
    const body =
      `Assalamu'alaikum,\n\nI would like to join the Qaryah pilot waitlist.\n\n` +
      `My email: ${email}\n\nJazakAllah khair.`;

    const mailtoUrl = `mailto:${to}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    if (typeof window !== "undefined") {
      window.location.href = mailtoUrl;
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-black via-zinc-950 to-emerald-950 text-white">
      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-black/50 backdrop-blur">
        <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
          <a href="#" className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-500/20 ring-1 ring-emerald-500/40">
              <span className="font-black text-emerald-400">Q</span>
            </div>
            <div className="leading-tight">
              <div className="font-semibold">Qaryah</div>
              <div className="-mt-1 text-[10px] text-emerald-400/80">Kodana.ai</div>
            </div>
          </a>
          <div className="hidden items-center gap-6 text-sm md:flex">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                target={n.external ? "_blank" : undefined}
                rel={n.external ? "noopener noreferrer" : undefined}
                className={
                  (n as any).highlight
                    ? "border-b-2 border-yellow-400 pb-1 font-semibold text-yellow-400 transition-colors duration-200 hover:text-yellow-300"
                    : "text-white/80 transition-colors duration-200 hover:text-emerald-300"
                }
              >
                {n.label}
              </a>
            ))}
            <div className="flex items-center gap-2">
              <label htmlFor="lang" className="sr-only">
                {t("ui.language")}
              </label>
              <select
                id="lang"
                value={i18n.language}
                onChange={(e) => onChangeLang(e.target.value)}
                className="rounded-lg border border-white/10 bg-black/60 px-3 py-2 text-xs text-white/80 hover:border-emerald-400/50"
              >
                <option value="en">English</option>
                <option value="ms">Malay</option>
              </select>
              <a
                href="#cta"
                className="rounded-xl bg-emerald-500/90 px-4 py-2 font-medium text-black hover:bg-emerald-400"
              >
                Get Started
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(16,185,129,0.08),transparent_40%),radial-gradient(circle_at_80%_20%,rgba(16,185,129,0.06),transparent_35%)]" />
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs uppercase tracking-widest text-emerald-300/80">
              {t("hero.badge")}
            </p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl md:text-6xl">
              {t("hero.title")}
            </h1>
            <p className="mt-4 max-w-2xl text-emerald-50/90">{t("hero.body")}</p>
            <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <a
                href="#cta"
                className="rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-black hover:bg-emerald-400"
              >
                {t("hero.launch")}
              </a>
              <a
                href="#vision"
                className="rounded-xl border border-white/10 px-5 py-3 font-semibold hover:border-emerald-400/50"
              >
                {t("hero.learn")}
              </a>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 text-xs text-white/70 sm:grid-cols-4">
              {(t("hero.chips", { returnObjects: true }) as string[]).map((chip) => (
                <div
                  key={chip}
                  className="rounded-lg border border-white/5 bg-white/5 px-3 py-2 text-center"
                >
                  {chip}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* VISION */}
      <section id="vision" className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        <SectionTitle
          title={t("sections.vision.title")}
          sub={t("sections.vision.sub")}
        />
        <div className="grid gap-5 md:grid-cols-3">
          <Feature
            title={t("sections.vision.f1t")}
            desc={t("sections.vision.f1d")}
          />
          <Feature
            title={t("sections.vision.f2t")}
            desc={t("sections.vision.f2d")}
          />
          <Feature
            title={t("sections.vision.f3t")}
            desc={t("sections.vision.f3d")}
          />
        </div>
      </section>

      {/* AI */}
      <section id="ai" className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        <SectionTitle title={t("sections.ai.title")} sub={t("sections.ai.sub")} />
        <div className="grid gap-6 md:grid-cols-2">
          <Feature
            title={t("sections.ai.f1t")}
            subtitle={t("sections.ai.f1s")}
            desc={t("sections.ai.f1d")}
          />
          <Feature
            title={t("sections.ai.f2t")}
            subtitle={t("sections.ai.f2s")}
            desc={t("sections.ai.f2d")}
          />
          <Feature
            title={t("sections.ai.f3t")}
            desc={t("sections.ai.f3d")}
          />
          <Feature
            title={t("sections.ai.f4t")}
            desc={t("sections.ai.f4d")}
          />
        </div>
      </section>

      {/* BLOCKCHAIN */}
      <section id="chain" className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        <SectionTitle
          title={t("sections.chain.title")}
          sub={t("sections.chain.sub")}
        />
        <div className="grid gap-5 md:grid-cols-3">
          <Feature
            title={t("sections.chain.f1t")}
            desc={t("sections.chain.f1d")}
          />
          <Feature
            title={t("sections.chain.f2t")}
            desc={t("sections.chain.f2d")}
          />
          <Feature
            title={t("sections.chain.f3t")}
            desc={t("sections.chain.f3d")}
          />
        </div>
      </section>

      {/* SUNNAHMALL */}
      <section id="tijara" className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        <SectionTitle
          title={t("sections.sunnahmall.title")}
          sub={t("sections.sunnahmall.sub")}
        />
        <div className="grid gap-5 md:grid-cols-3">
          <Feature
            title={t("sections.sunnahmall.f1t")}
            desc={t("sections.sunnahmall.f1d")}
          />
          <Feature
            title={t("sections.sunnahmall.f2t")}
            desc={t("sections.sunnahmall.f2d")}
          />
          <Feature
            title={t("sections.sunnahmall.f3t")}
            desc={t("sections.sunnahmall.f3d")}
          />
        </div>
      </section>

      {/* IBADAH */}
      <section id="ibadah" className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        <SectionTitle
          title={t("sections.ibadah.title")}
          sub={t("sections.ibadah.sub")}
        />
        <div className="grid gap-5 md:grid-cols-3">
          <Feature
            title={t("sections.ibadah.f1t")}
            desc={t("sections.ibadah.f1d")}
          />
          <Feature
            title={t("sections.ibadah.f2t")}
            desc={t("sections.ibadah.f2d")}
          />
          <Feature
            title={t("sections.ibadah.f3t")}
            desc={t("sections.ibadah.f3d")}
          />
        </div>
      </section>

      {/* TOKENOMICS SNAPSHOT */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        <SectionTitle
          title={t("sections.token.title")}
          sub={t("sections.token.sub")}
        />
        <div className="grid gap-5 md:grid-cols-4">
          <Feature
            title={t("sections.token.f1t")}
            desc={t("sections.token.f1d")}
          />
          <Feature
            title={t("sections.token.f2t")}
            desc={t("sections.token.f2d")}
          />
          <Feature
            title={t("sections.token.f3t")}
            desc={t("sections.token.f3d")}
          />
          <Feature
            title={t("sections.token.f4t")}
            desc={t("sections.token.f4d")}
          />
        </div>
      </section>

      {/* ROADMAP */}
      <section id="roadmap" className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        <SectionTitle
          title={t("sections.roadmap.title")}
          sub={t("sections.roadmap.sub")}
        />
        <div className="space-y-4">
          {[
            {
              phase: t("sections.roadmap.p0"),
              items: t("sections.roadmap.p0i", { returnObjects: true }) as string[],
            },
            {
              phase: t("sections.roadmap.p1"),
              items: t("sections.roadmap.p1i", { returnObjects: true }) as string[],
            },
            {
              phase: t("sections.roadmap.p2"),
              items: t("sections.roadmap.p2i", { returnObjects: true }) as string[],
            },
          ].map((r) => (
            <div
              key={r.phase}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <div className="font-semibold text-emerald-300">{r.phase}</div>
              <ul className="mt-2 list-disc pl-5 text-sm text-emerald-50/90">
                {r.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="mx-auto max-w-7xl px-4 pb-16">
        <div className="overflow-hidden rounded-2xl border border-emerald-700/30 bg-gradient-to-r from-emerald-900/60 to-black p-6 shadow-xl md:p-10">
          <h3 className="text-2xl font-bold md:text-3xl">
            {t("sections.cta.title")}
            <span className="mt-2 block text-sm text-emerald-300 md:text-base">
              {t("sections.cta.subtitle")}
            </span>
          </h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleWaitlist();
            }}
            className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/60 px-4 py-3 text-white outline-none focus:border-emerald-400"
              placeholder={t("sections.cta.placeholder") as string}
            />
            <button
              type="submit"
              className="rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-black hover:bg-emerald-400"
            >
              {t("sections.cta.join")}
            </button>
          </form>
          <p className="mt-3 text-xs text-white/70">Privacy-first. No spam.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="border-t border-white/5 bg-black/50">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 text-sm md:grid-cols-3">
          <div>
            <div className="font-semibold">{t("sections.footer.brand")}</div>
            <p className="mt-2 text-white/70">{t("sections.footer.regions")}</p>
          </div>
          <div>
            <div className="font-semibold">{t("sections.footer.contact")}</div>
            <p className="mt-2">
              <a
                className="hover:text-emerald-300"
                href="mailto:enquiry@qaryahdigital.com"
              >
                enquiry@qaryahdigital.com
              </a>
            </p>
          </div>
          <div>
            <div className="font-semibold">{t("sections.footer.legal")}</div>
            <ul className="mt-2 space-y-1 text-white/70">
              {(t("sections.footer.legalItems", {
                returnObjects: true,
              }) as string[]).map((li) => (
                <li key={li}>{li}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="pb-8 text-center text-xs text-white/50">
          {t("sections.footer.rights", { year: new Date().getFullYear() })}
        </div>
      </footer>
    </div>
  );
}
