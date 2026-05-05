import {
  Activity,
  BadgeCheck,
  BarChart3,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Dumbbell,
  Flame,
  Gauge,
  HeartPulse,
  Instagram,
  Laptop,
  Mail,
  Menu as MenuIcon,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Trophy,
  UserCheck,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";

const whatsappMessage = `Halo Coach Raka, saya tertarik untuk konsultasi program fitness.
Nama:
Tujuan latihan:
Level saat ini:
Prefer online/offline:
Jadwal yang diinginkan:`;

const whatsappLink = `https://wa.me/6281234567890?text=${encodeURIComponent(
  whatsappMessage,
)}`;

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Tentang", href: "#tentang" },
  { label: "Program", href: "#program" },
  { label: "Paket", href: "#paket" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "FAQ", href: "#faq" },
];

const trustBadges = [
  "100+ sesi training",
  "Program personal",
  "Online & offline coaching",
  "Cocok untuk pemula",
];

const coachHighlights = [
  "Certified fitness coach",
  "Fokus pada pemula & body transformation",
  "Pendekatan realistis dan sustainable",
  "Progress tracking rutin",
];

const problemCards = [
  {
    icon: Target,
    title: "Bingung mulai dari mana",
    text: "Kamu ingin olahraga, tapi tidak tahu latihan apa yang aman dan efektif untuk tubuhmu.",
  },
  {
    icon: Gauge,
    title: "Tidak konsisten",
    text: "Sudah beberapa kali mulai, tapi motivasi hilang setelah beberapa minggu.",
  },
  {
    icon: BarChart3,
    title: "Hasil tidak terlihat",
    text: "Latihan terasa berat, tapi perubahan tubuh belum sesuai harapan.",
  },
  {
    icon: ShieldCheck,
    title: "Takut salah teknik",
    text: "Gerakan yang kurang tepat bisa membuat latihan tidak efektif bahkan berisiko cedera.",
  },
];

const programs = [
  {
    icon: Flame,
    title: "Fat Loss Program",
    description:
      "Program untuk membantu menurunkan berat badan, mengurangi lemak tubuh, dan membangun kebiasaan latihan yang konsisten.",
    suitable: "Pemula, pekerja sibuk, atau kamu yang ingin mulai hidup sehat.",
    badge: "Best for transformation",
  },
  {
    icon: Dumbbell,
    title: "Muscle Gain Program",
    description:
      "Fokus pada latihan kekuatan, pembentukan otot, dan peningkatan performa tubuh dengan progressive overload.",
    suitable: "Kamu yang ingin badan lebih berisi, kuat, dan atletis.",
    badge: "Strength focused",
  },
  {
    icon: UserCheck,
    title: "Beginner Fitness Program",
    description:
      "Program dasar untuk membangun teknik latihan yang benar, stamina, dan kepercayaan diri saat mulai olahraga.",
    suitable: "Kamu yang baru mulai gym atau masih takut salah gerakan.",
    badge: "Cocok untuk pemula",
  },
  {
    icon: Laptop,
    title: "Online Coaching",
    description:
      "Pendampingan latihan secara online dengan workout plan, check-in rutin, dan arahan progress.",
    suitable: "Kamu yang ingin fleksibel latihan dari rumah atau gym terdekat.",
    badge: "Fleksibel",
  },
];

const packages = [
  {
    name: "Starter Session",
    price: "Rp150.000",
    period: "/ sesi",
    description:
      "Cocok untuk kamu yang ingin mencoba sesi pertama, konsultasi target, dan belajar dasar latihan yang benar.",
    badge: "Cocok untuk pemula",
    cta: "Booking Starter",
    includes: [
      "1x sesi personal training",
      "Konsultasi target fitness",
      "Basic form correction",
      "Rekomendasi latihan awal",
      "Bisa online atau offline",
    ],
  },
  {
    name: "Transformation Plan",
    price: "Rp850.000",
    period: "/ bulan",
    description:
      "Program bulanan untuk kamu yang ingin latihan lebih terarah, membangun konsistensi, dan mulai melihat progress nyata.",
    badge: "Paling Populer",
    cta: "Pilih Paket Ini",
    featured: true,
    includes: [
      "8x sesi personal training",
      "Program latihan personal",
      "Progress tracking mingguan",
      "Panduan habit sehat",
      "Check-in via WhatsApp",
      "Form correction",
    ],
  },
  {
    name: "Premium Coaching",
    price: "Rp1.500.000",
    period: "/ bulan",
    description:
      "Pendampingan intensif untuk transformasi tubuh yang lebih serius dengan monitoring rutin dan strategi latihan lebih detail.",
    badge: "Untuk hasil maksimal",
    cta: "Mulai Premium",
    includes: [
      "12x sesi personal training",
      "Custom workout plan",
      "Progress tracking detail",
      "Konsultasi nutrisi dasar",
      "Priority WhatsApp support",
      "Evaluasi mingguan",
      "Adjustment program berkala",
    ],
  },
];

const benefits = [
  {
    icon: ClipboardCheck,
    title: "Program Personal",
    text: "Latihan disesuaikan dengan target, kondisi tubuh, pengalaman, dan jadwal kamu.",
  },
  {
    icon: UserCheck,
    title: "Cocok untuk Pemula",
    text: "Tidak perlu takut terlihat kaku atau salah. Semua dimulai dari level yang sesuai.",
  },
  {
    icon: ShieldCheck,
    title: "Teknik Lebih Aman",
    text: "Coach membantu memperbaiki form agar latihan lebih efektif dan minim risiko cedera.",
  },
  {
    icon: BarChart3,
    title: "Progress Tracking",
    text: "Perkembangan latihan dipantau agar kamu tahu sejauh mana hasil yang sudah dicapai.",
  },
  {
    icon: HeartPulse,
    title: "Habit Sehat",
    text: "Fokus bukan hanya bentuk tubuh, tapi juga kebiasaan sehat yang bisa dipertahankan.",
  },
  {
    icon: MessageCircle,
    title: "Booking Praktis",
    text: "Tanya jadwal, konsultasi, dan booking sesi langsung lewat WhatsApp.",
  },
];

const resultHighlights = [
  "Berat badan lebih terkontrol",
  "Otot lebih terbentuk",
  "Stamina meningkat",
  "Postur dan teknik latihan membaik",
  "Lebih percaya diri dengan tubuh sendiri",
];

const testimonials = [
  {
    name: "Andi",
    detail: "28 tahun - Karyawan Swasta",
    quote:
      "Awalnya saya bingung harus latihan apa di gym. Setelah ikut program Coach Raka, latihan jadi lebih jelas dan saya lebih percaya diri pakai alat gym.",
  },
  {
    name: "Maya",
    detail: "24 tahun - Mahasiswa",
    quote:
      "Programnya nggak bikin kaget buat pemula. Coach Raka ngajarin teknik pelan-pelan, jadi saya nggak takut salah gerakan lagi.",
  },
  {
    name: "Rizky",
    detail: "31 tahun - Entrepreneur",
    quote:
      "Jadwal saya cukup padat, tapi programnya bisa disesuaikan. Yang paling membantu adalah check-in rutin dan evaluasi progress.",
  },
  {
    name: "Nabila",
    detail: "27 tahun - Content Creator",
    quote:
      "Saya suka karena pendekatannya realistis. Nggak dijanjikan hasil instan, tapi dibantu bangun kebiasaan yang konsisten.",
  },
  {
    name: "Dimas",
    detail: "35 tahun - Pekerja Kantoran",
    quote:
      "Dalam beberapa minggu, stamina saya terasa lebih baik dan badan lebih ringan. Sesi latihannya juga selalu jelas tujuannya.",
  },
];

const faqs = [
  {
    question: "Apakah program ini cocok untuk pemula?",
    answer:
      "Ya. Program FitWithRaka bisa dimulai dari level pemula. Coach akan menyesuaikan latihan dengan kondisi tubuh, pengalaman, dan target kamu.",
  },
  {
    question: "Apakah harus sudah punya membership gym?",
    answer:
      "Tidak selalu. Program bisa disesuaikan untuk latihan di gym, rumah, atau area latihan yang tersedia. Untuk hasil tertentu, gym mungkin lebih direkomendasikan.",
  },
  {
    question: "Apakah bisa training online?",
    answer:
      "Bisa. FitWithRaka menyediakan online coaching dengan workout plan, check-in, dan arahan melalui WhatsApp atau video call sesuai kebutuhan.",
  },
  {
    question: "Berapa kali latihan ideal dalam seminggu?",
    answer:
      "Umumnya 2-4 kali per minggu, tergantung tujuan, jadwal, dan kondisi tubuh kamu. Coach akan bantu menentukan frekuensi yang realistis.",
  },
  {
    question: "Apakah saya akan mendapat panduan makan?",
    answer:
      "Untuk paket tertentu, kamu akan mendapat panduan nutrisi dasar dan habit makan sehat. Namun, program ini tidak menggantikan konsultasi medis atau ahli gizi klinis.",
  },
  {
    question: "Bagaimana cara booking sesi?",
    answer:
      "Klik tombol WhatsApp, kirim tujuan latihanmu, lalu tim atau Coach Raka akan membantu cek jadwal dan rekomendasi paket yang sesuai.",
  },
  {
    question: "Apakah hasilnya dijamin?",
    answer:
      "Hasil setiap orang berbeda tergantung konsistensi, pola makan, istirahat, dan kondisi tubuh. FitWithRaka membantu kamu memiliki sistem latihan yang lebih terarah dan terukur.",
  },
  {
    question: "Apakah bisa konsultasi dulu sebelum bayar?",
    answer:
      "Bisa. Konsultasi awal via WhatsApp gratis untuk memahami target dan kebutuhan kamu.",
  },
];

const visualAssets = {
  hero:
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1800&q=85",
  coach:
    "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1200&q=85",
  training:
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=85",
  workout:
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=85",
  details:
    "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1200&q=85",
  online:
    "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?auto=format&fit=crop&w=1200&q=85",
};

function makePackageLink(packageName) {
  const message = `Halo Coach Raka, saya tertarik untuk konsultasi program fitness.
Nama:
Tujuan latihan:
Level saat ini:
Prefer online/offline:
Paket yang diminati: ${packageName}
Jadwal yang diinginkan:`;

  return `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
}

function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
}) {
  return (
    <div
      className={`mx-auto max-w-3xl ${
        align === "center" ? "text-center" : "text-left"
      }`}
    >
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2 className={`section-title ${dark ? "text-white" : ""}`}>{title}</h2>
      {description && (
        <p className={`section-description ${dark ? "text-slate-300" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
}

function ButtonLink({
  children,
  href = whatsappLink,
  variant = "primary",
  className = "",
  ...props
}) {
  const variantClass =
    variant === "secondary" ? "btn-secondary" : "btn-primary";

  return (
    <a className={`btn ${variantClass} ${className}`} href={href} {...props}>
      {children}
    </a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/88 backdrop-blur-xl">
      <nav className="container-page flex h-16 items-center justify-between gap-4 md:h-20">
        <a
          aria-label="FitWithRaka home"
          className="flex min-w-0 items-center gap-3"
          href="#home"
          onClick={() => setOpen(false)}
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-lime text-ink shadow-lime md:h-11 md:w-11">
            <Dumbbell aria-hidden="true" size={21} />
          </span>
          <span className="min-w-0">
            <span className="block font-display text-lg font-black leading-none text-white md:text-xl">
              FitWithRaka
            </span>
            <span className="mt-1 block truncate text-[11px] font-bold text-slate-400 sm:text-xs">
              Mulai konsultasi gratis via WhatsApp.
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a className="nav-link" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <span className="hidden text-xs font-bold text-slate-400 xl:inline">
            Booking mudah via WhatsApp.
          </span>
          <ButtonLink>
            <MessageCircle aria-hidden="true" size={18} />
            Booking Sesi
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ButtonLink aria-label="Booking sesi FitWithRaka" className="px-3">
            <MessageCircle aria-hidden="true" size={18} />
          </ButtonLink>
          <button
            aria-expanded={open}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="icon-button"
            onClick={() => setOpen((value) => !value)}
            type="button"
          >
            {open ? <X size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </nav>

      <div
        className={`absolute inset-x-0 top-full border-t border-white/10 bg-ink px-5 py-5 shadow-2xl transition-all duration-300 md:hidden ${
          open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <div className="mx-auto grid gap-3">
          {navItems.map((item) => (
            <a
              className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-4 text-center text-sm font-extrabold text-slate-100 transition active:scale-95 active:border-lime/50"
              href={item.href}
              key={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      className="relative isolate min-h-screen overflow-hidden bg-ink pt-16 text-white md:pt-20"
      id="home"
    >
      <img
        alt="Coach fitness melatih klien di gym modern"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[62%_center]"
        src={visualAssets.hero}
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,5,5,0.95)_0%,rgba(15,23,42,0.88)_42%,rgba(15,23,42,0.44)_74%,rgba(5,5,5,0.72)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="container-page flex min-h-[calc(100vh-4rem)] items-center py-12 md:min-h-[calc(100vh-5rem)] lg:py-16">
        <div className="max-w-3xl">
          <p className="inline-flex max-w-full items-center gap-2 rounded-md border border-lime/30 bg-lime/10 px-3 py-2 text-[10px] font-black uppercase tracking-[0.14em] text-lime sm:text-xs">
            <Sparkles aria-hidden="true" size={15} />
            Fitness coach untuk transformasi realistis
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-black leading-[1.08] text-white sm:text-5xl lg:text-7xl">
            Bangun Tubuh Sehat, Kuat, dan Percaya Diri Bersama FitWithRaka
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 md:text-lg">
            Ingin mulai hidup sehat tapi bingung harus latihan dari mana?
            FitWithRaka membantu kamu menyusun latihan yang terarah,
            realistis, dan sesuai tujuan tubuhmu - baik untuk fat loss, muscle
            gain, maupun membangun kebiasaan hidup sehat.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink className="w-full justify-center sm:w-auto">
              <MessageCircle aria-hidden="true" size={20} />
              Booking Sesi via WhatsApp
            </ButtonLink>
            <ButtonLink
              className="w-full justify-center sm:w-auto"
              href="#program"
              variant="secondary"
            >
              <Dumbbell aria-hidden="true" size={20} />
              Lihat Program
            </ButtonLink>
          </div>

          <p className="mt-5 flex items-start gap-2 text-sm font-bold leading-6 text-slate-300">
            <CheckCircle2
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-lime"
              size={18}
            />
            Konsultasi awal gratis. Cocok untuk pemula dan pekerja sibuk.
          </p>

          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {trustBadges.map((badge) => (
              <div className="trust-badge" key={badge}>
                <BadgeCheck aria-hidden="true" size={17} />
                <span>{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="section bg-white" id="tentang">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <div className="relative">
          <img
            alt="Coach Raka berdiri profesional di area gym"
            className="h-[360px] w-full rounded-lg object-cover shadow-card md:h-[520px]"
            loading="lazy"
            src={visualAssets.coach}
          />
          <div className="absolute bottom-5 left-5 right-5 rounded-lg border border-white/20 bg-ink/88 p-5 text-white shadow-card backdrop-blur">
            <p className="text-xs font-black uppercase tracking-[0.14em] text-lime">
              FitWithRaka
            </p>
            <p className="mt-2 text-sm font-bold leading-6 text-slate-200">
              Latihan lebih terarah, progress lebih jelas.
            </p>
          </div>
        </div>

        <div>
          <SectionHeader
            eyebrow="Personal brand"
            title="Kenalan dengan Coach Raka"
            description="Saya Raka, personal trainer yang percaya bahwa transformasi tubuh tidak harus ekstrem. Dengan pendekatan latihan yang aman, bertahap, dan terukur, saya membantu klien membangun tubuh yang lebih fit tanpa harus mengorbankan rutinitas harian mereka."
          />
          <p className="mt-5 text-base leading-8 text-slate-600">
            Setiap orang punya kondisi, target, dan tantangan yang berbeda.
            Karena itu, program FitWithRaka dibuat personal - mulai dari level
            fitness, jadwal, kebiasaan makan, sampai tujuan tubuh yang ingin
            dicapai.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {coachHighlights.map((item) => (
              <div className="highlight-row" key={item}>
                <CheckCircle2 aria-hidden="true" size={19} />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <ButtonLink className="mt-8 w-full justify-center sm:w-auto">
            <MessageCircle aria-hidden="true" size={19} />
            Konsultasi dengan Coach Raka
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

function ProblemSolutionSection() {
  return (
    <section className="section bg-slate-50" id="solusi">
      <div className="container-page">
        <SectionHeader
          align="center"
          eyebrow="Problem & solution"
          title="Sering Mulai Olahraga, Tapi Sulit Konsisten?"
          description="Banyak orang ingin hidup sehat, tapi berhenti di tengah jalan karena tidak tahu program yang tepat, bingung mengatur pola latihan, atau merasa hasilnya tidak terlihat. Di sinilah coaching yang terarah bisa membantu."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {problemCards.map((item) => (
            <IconCard item={item} key={item.title} />
          ))}
        </div>

        <div className="mt-12 overflow-hidden rounded-lg bg-ink text-white shadow-card lg:grid lg:grid-cols-[1fr_0.82fr]">
          <div className="p-7 sm:p-9 lg:p-12">
            <p className="section-eyebrow">Solusi FitWithRaka</p>
            <h3 className="mt-3 font-display text-3xl font-black leading-tight sm:text-4xl">
              FitWithRaka membantumu latihan dengan arah yang jelas.
            </h3>
            <p className="mt-5 text-base leading-8 text-slate-300">
              Dengan program personal, guidance teknik, dan progress tracking,
              kamu tidak hanya olahraga - kamu membangun sistem yang membuat
              hidup sehat lebih mudah dijalani.
            </p>
            <ButtonLink className="mt-7 w-full justify-center sm:w-auto">
              <Zap aria-hidden="true" size={19} />
              Saya Mau Mulai Latihan
            </ButtonLink>
          </div>
          <img
            alt="Coach mengoreksi teknik latihan klien di gym"
            className="h-72 w-full object-cover lg:h-full"
            loading="lazy"
            src={visualAssets.training}
          />
        </div>
      </div>
    </section>
  );
}

function IconCard({ item }) {
  const Icon = item.icon;

  return (
    <article className="card p-6">
      <span className="icon-tile">
        <Icon aria-hidden="true" size={24} />
      </span>
      <h3 className="mt-5 font-display text-xl font-black text-ink">
        {item.title}
      </h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
    </article>
  );
}

function ProgramSection() {
  return (
    <section className="section bg-white" id="program">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Program training"
            title="Program Training yang Bisa Disesuaikan dengan Tujuanmu"
            description="Setiap program dirancang berdasarkan kondisi tubuh, target, dan jadwal kamu. Tidak perlu langsung ekstrem - yang penting konsisten, terarah, dan bisa dijalankan."
          />
          <ButtonLink className="shrink-0 w-full justify-center sm:w-auto">
            <Target aria-hidden="true" size={19} />
            Pilih Program Saya
          </ButtonLink>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {programs.map((program) => (
            <ProgramCard item={program} key={program.title} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgramCard({ item }) {
  const Icon = item.icon;

  return (
    <article className="card group grid gap-6 overflow-hidden p-6 sm:grid-cols-[auto_1fr]">
      <span className="icon-tile bg-ink text-lime">
        <Icon aria-hidden="true" size={27} />
      </span>
      <div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <h3 className="font-display text-2xl font-black text-ink">
            {item.title}
          </h3>
          <span className="self-start rounded-md bg-sky/10 px-3 py-1.5 text-xs font-black uppercase tracking-[0.12em] text-skyDark">
            {item.badge}
          </span>
        </div>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          {item.description}
        </p>
        <p className="mt-4 rounded-lg border border-lime/30 bg-lime/10 p-4 text-sm font-bold leading-6 text-ink">
          Cocok untuk: {item.suitable}
        </p>
      </div>
    </article>
  );
}

function PricingSection() {
  return (
    <section className="section bg-slate-50" id="paket">
      <div className="container-page">
        <SectionHeader
          align="center"
          eyebrow="Paket & pricing"
          title="Pilih Paket Coaching yang Paling Cocok Buat Kamu"
          description="Mulai dari sesi perkenalan hingga program intensif, pilih paket sesuai kebutuhan dan target transformasi tubuhmu."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {packages.map((item) => (
            <PricingCard item={item} key={item.name} />
          ))}
        </div>

        <div className="mx-auto mt-7 grid max-w-4xl gap-3 text-center text-sm font-bold text-slate-600 sm:grid-cols-2">
          <p className="rounded-lg border border-slate-200 bg-white px-4 py-3">
            Harga dapat menyesuaikan lokasi dan kebutuhan program.
          </p>
          <p className="rounded-lg border border-slate-200 bg-white px-4 py-3">
            Konsultasi awal gratis sebelum memilih paket.
          </p>
        </div>
      </div>
    </section>
  );
}

function PricingCard({ item }) {
  return (
    <article
      className={`pricing-card ${
        item.featured ? "pricing-card-featured" : ""
      }`}
    >
      <span
        className={`self-start rounded-md px-3 py-1.5 text-xs font-black uppercase tracking-[0.12em] ${
          item.featured ? "bg-lime text-ink" : "bg-slate-100 text-slate-700"
        }`}
      >
        {item.badge}
      </span>
      <h3 className="mt-6 font-display text-2xl font-black">{item.name}</h3>
      <div className="mt-4 flex items-end gap-1">
        <span className="font-display text-4xl font-black">{item.price}</span>
        <span className="pb-1 text-sm font-bold opacity-70">{item.period}</span>
      </div>
      <p
        className={`mt-5 text-sm leading-7 ${
          item.featured ? "text-slate-300" : "text-slate-600"
        }`}
      >
        {item.description}
      </p>
      <ul className="mt-6 grid gap-3">
        {item.includes.map((include) => (
          <li className="flex gap-3 text-sm font-bold" key={include}>
            <CheckCircle2
              aria-hidden="true"
              className={item.featured ? "text-lime" : "text-emerald-500"}
              size={18}
            />
            <span>{include}</span>
          </li>
        ))}
      </ul>
      <ButtonLink
        className="mt-7 w-full justify-center"
        href={makePackageLink(item.name)}
      >
        <MessageCircle aria-hidden="true" size={19} />
        {item.cta}
      </ButtonLink>
    </article>
  );
}

function WhySection() {
  return (
    <section className="section bg-white" id="kenapa">
      <div className="container-page">
        <SectionHeader
          align="center"
          eyebrow="Kenapa pilih FitWithRaka"
          title="Latihan Lebih Terarah, Progress Lebih Terukur"
          description="FitWithRaka bukan hanya memberikan daftar gerakan. Kamu akan dibantu memahami cara latihan yang benar, membangun konsistensi, dan melihat progress secara bertahap."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <BenefitCard item={benefit} key={benefit.title} />
          ))}
        </div>

        <div className="mt-9 text-center">
          <ButtonLink className="w-full justify-center sm:w-auto">
            <MessageCircle aria-hidden="true" size={19} />
            Mulai Konsultasi Gratis
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

function BenefitCard({ item }) {
  const Icon = item.icon;

  return (
    <article className="card p-6">
      <span className="icon-tile">
        <Icon aria-hidden="true" size={24} />
      </span>
      <h3 className="mt-5 font-display text-xl font-black text-ink">
        {item.title}
      </h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
    </article>
  );
}

function TransformationSection() {
  return (
    <section className="section bg-ink text-white" id="transformasi">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
        <div>
          <SectionHeader
            dark
            eyebrow="Transformation"
            title="Transformasi yang Realistis dan Bisa Dipertahankan"
            description="Target setiap orang berbeda. Ada yang ingin turun berat badan, lebih kuat, lebih bugar, atau sekadar tidak mudah lelah. FitWithRaka membantu kamu membuat progress yang masuk akal dan berkelanjutan."
          />

          <div className="mt-8 grid gap-3">
            {resultHighlights.map((item) => (
              <div className="highlight-row dark" key={item}>
                <CheckCircle2 aria-hidden="true" size={19} />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <ButtonLink className="mt-8 w-full justify-center sm:w-auto">
            <Trophy aria-hidden="true" size={19} />
            Saya Siap Transformasi
          </ButtonLink>
          <p className="mt-5 text-sm font-bold text-slate-400">
            Tidak perlu sempurna. Mulai dulu, lalu kita bangun progress-nya.
          </p>
        </div>

        <div className="grid gap-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatBox value="12" label="minggu program terarah" />
            <StatBox value="3x" label="latihan per minggu" />
            <StatBox value="1" label="tujuan: tubuh lebih sehat" />
          </div>
          <div className="relative overflow-hidden rounded-lg">
            <img
              alt="Klien latihan di gym dengan suasana profesional"
              className="h-[360px] w-full object-cover"
              loading="lazy"
              src={visualAssets.workout}
            />
            <div className="absolute inset-x-5 bottom-5 rounded-lg border border-white/15 bg-ink/86 p-5 backdrop-blur">
              <div className="flex items-center gap-3">
                <Activity aria-hidden="true" className="text-lime" size={24} />
                <p className="text-sm font-bold leading-6 text-slate-200">
                  Progress dibuat terukur, tanpa klaim instan atau target yang
                  tidak realistis.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatBox({ value, label }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.06] p-5">
      <p className="font-display text-4xl font-black text-lime">{value}</p>
      <p className="mt-2 text-sm font-bold leading-6 text-slate-300">{label}</p>
    </div>
  );
}

function TestimonialsSection() {
  return (
    <section className="section bg-slate-50" id="testimoni">
      <div className="container-page">
        <SectionHeader
          align="center"
          eyebrow="Testimoni klien"
          title="Apa Kata Mereka Setelah Latihan dengan Coach Raka?"
          description="Klien datang dengan tujuan berbeda, tapi semuanya memulai dari hal yang sama: berani mengambil langkah pertama."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {testimonials.map((item) => (
            <TestimonialCard item={item} key={item.name} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ item }) {
  return (
    <article className="card p-6">
      <div className="flex items-center gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-ink font-display text-lg font-black text-lime">
          {item.name.charAt(0)}
        </span>
        <div>
          <h3 className="font-display text-lg font-black text-ink">
            {item.name}
          </h3>
          <p className="text-sm font-bold text-slate-500">{item.detail}</p>
        </div>
      </div>
      <div className="mt-5 flex gap-0.5 text-lime" aria-label="Rating 5 dari 5">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star aria-hidden="true" fill="currentColor" key={index} size={17} />
        ))}
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-600">"{item.quote}"</p>
    </article>
  );
}

function FaqSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="section bg-white" id="faq">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeader
            eyebrow="FAQ"
            title="Pertanyaan yang Sering Ditanyakan"
            description="Jawaban singkat sebelum kamu booking sesi pertama bersama Coach Raka."
          />
          <div className="mt-8 overflow-hidden rounded-lg">
            <img
              alt="Detail alat gym seperti dumbbell dan resistance band"
              className="h-72 w-full object-cover"
              loading="lazy"
              src={visualAssets.details}
            />
          </div>
        </div>

        <div className="grid gap-3">
          {faqs.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <article
                className="rounded-lg border border-slate-200 bg-slate-50"
                key={item.question}
              >
                <button
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                  onClick={() =>
                    setActiveIndex((current) =>
                      current === index ? -1 : index,
                    )
                  }
                  type="button"
                >
                  <span className="font-display text-base font-black text-ink">
                    {item.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`shrink-0 text-slate-500 transition ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    size={21}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-7 text-slate-600">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function BookingSection() {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-16 text-white md:py-24">
      <img
        alt="Online coaching fitness melalui perangkat digital"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        loading="lazy"
        src={visualAssets.online}
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,5,5,0.94),rgba(15,23,42,0.86),rgba(15,23,42,0.56))]" />
      <div className="container-page">
        <div className="max-w-3xl">
          <p className="section-eyebrow">Booking WhatsApp</p>
          <h2 className="mt-3 font-display text-3xl font-black leading-tight sm:text-4xl lg:text-6xl">
            Siap Mulai Transformasi Tubuhmu?
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 md:text-lg">
            Tidak perlu menunggu motivasi sempurna. Mulai dari konsultasi
            singkat, tentukan targetmu, lalu bangun progress bersama Coach Raka
            step-by-step.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink className="w-full justify-center sm:w-auto">
              <MessageCircle aria-hidden="true" size={20} />
              Booking Konsultasi Gratis
            </ButtonLink>
            <ButtonLink
              className="w-full justify-center sm:w-auto"
              href={whatsappLink}
              variant="secondary"
            >
              <Phone aria-hidden="true" size={20} />
              Chat Coach Raka
            </ButtonLink>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 text-sm font-bold text-slate-200">
            <span className="rounded-md border border-white/15 bg-white/10 px-3 py-2">
              Respon cepat saat jam operasional.
            </span>
            <span className="rounded-md border border-white/15 bg-white/10 px-3 py-2">
              Konsultasi awal gratis dan tanpa komitmen.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#050505] py-10 text-white">
      <div className="container-page">
        <div className="grid gap-8 md:grid-cols-[1.1fr_0.75fr_1fr]">
          <div>
            <a className="inline-flex items-center gap-3" href="#home">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-lime text-ink">
                <Dumbbell aria-hidden="true" size={23} />
              </span>
              <span className="font-display text-2xl font-black">
                FitWithRaka
              </span>
            </a>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
              FitWithRaka - Personal fitness coaching untuk tubuh yang lebih
              sehat, kuat, dan percaya diri.
            </p>
            <p className="mt-4 text-sm font-bold text-lime">
              Mulai dari langkah kecil. Bangun progress yang konsisten.
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg font-black">Menu</h3>
            <div className="mt-4 grid gap-2">
              {navItems.map((item) => (
                <a
                  className="text-sm font-bold text-slate-400 transition hover:text-lime"
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-black">Contact</h3>
            <div className="mt-4 grid gap-3 text-sm font-bold text-slate-400">
              <a
                className="inline-flex items-center gap-2 transition hover:text-lime"
                href={whatsappLink}
              >
                <MessageCircle aria-hidden="true" size={17} />
                WhatsApp: 0812-3456-7890
              </a>
              <a
                className="inline-flex items-center gap-2 transition hover:text-lime"
                href="https://www.instagram.com/fitwithraka"
                rel="noreferrer"
                target="_blank"
              >
                <Instagram aria-hidden="true" size={17} />
                Instagram: @fitwithraka
              </a>
              <a
                className="inline-flex items-center gap-2 transition hover:text-lime"
                href="mailto:hello@fitwithraka.com"
              >
                <Mail aria-hidden="true" size={17} />
                Email: hello@fitwithraka.com
              </a>
            </div>
            <ButtonLink className="mt-6 w-full justify-center sm:w-auto">
              <CalendarCheck aria-hidden="true" size={18} />
              Booking Sesi
            </ButtonLink>
          </div>
        </div>

        <div className="mt-9 border-t border-white/10 pt-6 text-sm font-bold text-slate-500">
          Copyright 2026 FitWithRaka. Program disesuaikan dengan targetmu.
        </div>
      </div>
    </footer>
  );
}

function StickyWhatsapp() {
  return (
    <a
      aria-label="Booking FitWithRaka via WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-[#25D366] text-white shadow-[0_16px_42px_rgba(37,211,102,0.36)] transition duration-300 hover:-translate-y-1 hover:bg-[#1fb85a] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]/35 sm:h-auto sm:w-auto sm:px-5 sm:py-4"
      href={whatsappLink}
    >
      <MessageCircle aria-hidden="true" size={24} />
      <span className="ml-2 hidden text-sm font-black sm:inline">
        Chat WhatsApp
      </span>
    </a>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white font-body text-slate-800 selection:bg-lime selection:text-ink">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProblemSolutionSection />
        <ProgramSection />
        <PricingSection />
        <WhySection />
        <TransformationSection />
        <TestimonialsSection />
        <FaqSection />
        <BookingSection />
      </main>
      <Footer />
      <StickyWhatsapp />
    </div>
  );
}
