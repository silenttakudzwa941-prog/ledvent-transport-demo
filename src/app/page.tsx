
"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Bus,
  ShieldCheck,
  MapPin,
  Clock,
  ArrowRight,
  Menu,
  X,
  GraduationCap,
  ChevronRight,
  Users,
Backpack,
CalendarDays,
CheckCircle2,
MessageCircle,
Phone,
Armchair,
Briefcase,
Route,
CheckCircle,
Church,
Heart,
Flower2,
BadgeCheck,
HeartHandshake,
Navigation,
Mail,
Globe,
Music2,
ArrowUp,
PartyPopper,
} from "lucide-react";
import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaTiktok,
} from "react-icons/fa6";
const navigation = [
  { name: "Home", href: "#home" },
  { name: "School Transport", href: "#school-transport" },
  { name: "Our Services", href: "#services" },
  { name: "Our Fleet", href: "#fleet" },
  { name: "About Us", href: "#about" },
  { name: "Contact", href: "#contact" },
];


const schoolServices = [
  {
    number: "01",
    icon: Backpack,
    title: "Daily School Runs",
    description:
      "Dependable morning pickups and afternoon drop-offs, making everyday school journeys easier for busy parents.",
    features: [
      "Morning school pickups",
      "Afternoon drop-offs",
      "Convenient transport arrangements",
    ],
  },
  {
    number: "02",
    icon: GraduationCap,
    title: "School Trips & Excursions",
    description:
      "Comfortable group transportation for educational excursions, sporting events and school activities.",
    features: [
      "Educational excursions",
      "Inter-school sporting events",
      "School group transportation",
    ],
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Safety & Peace of Mind",
    description:
      "A commitment to dependable transportation, passenger comfort and the safety of every learner.",
    features: [
      "GPS tracking",
      "Professional drivers",
      "Passenger comfort",
    ],
  },
];


const fleet = [
  {
    category: "DAILY SCHOOL TRANSPORT",
    title: "School Transport Vehicles",
    image: "/images/school-minibus.jpg",
    icon: Backpack,
    description:
      "Dependable transportation for everyday school journeys, morning pickups and afternoon drop-offs.",
    features: [
      "Daily school runs",
      "Comfortable seating",
      "Learner transportation",
    ],
  },
  {
    category: "SCHOOL & GROUP TRAVEL",
    title: "Group Transport Vehicles",
    image: "/images/group-bus.jpg",
    icon: Users,
    description:
      "Convenient group transportation for school excursions, sporting activities, church trips and special events.",
    features: [
      "School excursions",
      "Group transportation",
      "Long-distance travel",
    ],
  },
  {
    category: "PRIVATE & CORPORATE HIRE",
    title: "Executive Transport",
    image: "/images/executive-shuttle.jpg",
    icon: Briefcase,
    description:
      "Professional transport solutions for corporate clients, private functions and special occasions.",
    features: [
      "Corporate transportation",
      "Private vehicle hire",
      "Special occasions",
    ],
  },
];

const additionalServices = [
  {
    icon: Briefcase,
    title: "Corporate Hire",
    description:
      "Professional transportation for business meetings, conferences, corporate retreats and executive travel.",
  },
  {
    icon: Users,
    title: "Staff Transport",
    description:
      "Dependable employee transportation solutions designed around your organisation's operational requirements.",
  },
  {
    icon: Church,
    title: "Church Trips",
    description:
      "Comfortable group transportation for church conferences, retreats, gatherings and religious activities.",
  },
  {
    icon: Heart,
    title: "Wedding Transport",
    description:
      "Make your special day memorable with convenient transportation for wedding guests and bridal parties.",
  },
  {
    icon: PartyPopper,
    title: "Events & Private Functions",
    description:
      "Flexible transport arrangements for celebrations, family gatherings, private functions and special events.",
  },
  {
    icon: Flower2,
    title: "Funeral Transport",
    description:
      "Respectful and dependable transportation for families, relatives and communities during difficult times.",
  },
];

const company = {
  name: "Ledvent Schools & Transport",
  phone: "",
  whatsapp: "",
  email: "",
  location: "Zimbabwe",

  social: {
    facebook: "",
    instagram: "",
    tiktok: "",
  },

  developer: "Silent Programs",
  developerWebsite: "",
};

const socialLinks = [
  {
    name: "Facebook",
    icon: FaFacebookF,
    href: company.social.facebook,
    color: "#1877F2",
  },
  {
    name: "WhatsApp",
    icon: FaWhatsapp,
    href: company.whatsapp
      ? `https://wa.me/${company.whatsapp}`
      : "",
    color: "#25D366",
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    href: company.social.instagram,
    color: "#E1306C",
  },
  {
    name: "TikTok",
    icon: FaTiktok,
    href: company.social.tiktok,
    color: "#000000",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [registration, setRegistration] = useState({
    parentName: "",
    phone: "",
    school: "",
    suburb: "",
    learners: "1",
    transportType: "Morning and afternoon",
    startDate: "",
    notes: "",
  });

  const [enquiryPreview, setEnquiryPreview] = useState("");

  function updateRegistration(
    field: keyof typeof registration,
    value: string
  ) {
    setRegistration((previous) => ({
      ...previous,
      [field]: value,
    }));

    setEnquiryPreview("");
  }

  function handleRegistration(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = [
      "Hello Ledvent Schools & Transport.",
      "",
      "I would like to enquire about school transport.",
      "",
      `Parent/Guardian: ${registration.parentName}`,
      `Phone: ${registration.phone}`,
      `School: ${registration.school}`,
      `Residential suburb: ${registration.suburb}`,
      `Number of learners: ${registration.learners}`,
      `Transport required: ${registration.transportType}`,
      `Preferred start date: ${registration.startDate || "To be discussed"}`,
      `Additional requirements: ${registration.notes || "None"}`,
      "",
      "Please advise on availability and pricing.",
      "Thank you.",
    ].join("\n");

    setEnquiryPreview(message);
  }

  return (
    <main className="min-h-screen bg-white">
      {/* TOP BAR */}
      <div className="hidden bg-[#04152f] px-6 py-2.5 text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-[#d4af37]" />
            Serving Zimbabwe Nationwide
          </div>

          <div className="flex items-center gap-2">
            <ShieldCheck size={15} className="text-[#d4af37]" />
            Safe • Reliable • Professional
          </div>
        </div>
      </div>

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#082451] text-[#d4af37]">
              <Bus size={28} />
            </div>

            <div>
              <div className="text-2xl font-black tracking-tight text-[#082451]">
                LEDVENT
              </div>
              <div className="text-[9px] font-bold tracking-[0.2em] text-[#a67c20]">
                SCHOOLS & TRANSPORT
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-6 xl:flex">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-semibold text-slate-700 transition-colors hover:text-[#a67c20]"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <a
            href="#registration"
            className="gold-gradient hidden items-center gap-2 rounded-lg px-5 py-3 text-sm font-bold text-[#04152f] transition hover:shadow-lg xl:flex"
          >
            Register Now
            <ArrowRight size={17} />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="rounded-lg p-2 text-[#082451] xl:hidden"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-t border-slate-100 bg-white px-6 py-5 xl:hidden"
          >
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-slate-100 py-4 font-semibold text-[#082451]"
              >
                {item.name}
                <ChevronRight size={16} />
              </a>
            ))}

            <a
              href="#registration"
              onClick={() => setMenuOpen(false)}
              className="gold-gradient mt-5 block rounded-lg py-4 text-center font-bold text-[#04152f]"
            >
              Register for School Transport
            </a>
          </motion.nav>
        )}
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-[#04152f] lg:min-h-[760px]"
      >
        {/* BACKGROUND IMAGE */}
        <motion.div
  initial={{ scale: 1.08 }}
  animate={{ scale: 1 }}
  transition={{ duration: 2.5 }}
  className="absolute inset-0 -z-20"
>
  <Image
    src="/trans.jpg"
    alt="Ledvent Schools and Transport"
    fill
    preload
    sizes="100vw"
    className="object-cover object-center"
  />
</motion.div>

        {/* CINEMATIC OVERLAY */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#04152f] via-[#04152f]/85 to-[#04152f]/20" />

        <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-4 py-2 text-xs font-semibold tracking-wider text-[#f1d783]"
            >
              <GraduationCap size={18} />
              YOUR PARTNER IN SCHOOL TRANSPORT
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="text-5xl leading-[1.1] font-black tracking-tight text-white sm:text-6xl lg:text-8xl"
            >
              Safe Journeys.
              <span className="gold-text mt-2 block">
                Bright Futures.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-slate-200 lg:text-xl"
            >
              Giving parents peace of mind through safe, reliable
              and comfortable daily school transport. From morning
              pickups to afternoon drop-offs, every journey matters.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <a
                href="#registration"
                className="gold-gradient flex items-center justify-center gap-3 rounded-xl px-7 py-5 font-bold text-[#04152f] transition hover:-translate-y-1 hover:shadow-xl"
              >
                Register for School Transport
                <ArrowRight size={20} />
              </a>

              <a
                href="#services"
                className="flex items-center justify-center gap-3 rounded-xl border border-white/40 bg-white/5 px-7 py-5 font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
              >
                <Bus size={20} />
                Other Transport Services
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="mt-12 flex flex-wrap gap-6 border-t border-white/15 pt-8"
            >
              {[
                { icon: ShieldCheck, label: "Safety First" },
                { icon: MapPin, label: "GPS Tracking" },
                { icon: Clock, label: "Reliable School Runs" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 text-sm font-medium text-white"
                >
                  <Icon size={21} className="text-[#d4af37]" />
                  {label}
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="absolute right-0 bottom-0 left-0 h-1 gold-gradient" />
      </section>

      {/* SCHOOL TRANSPORT INTRODUCTION */}
      <section
        id="school-transport"
        className="bg-[#f5f7fb] px-6 py-20 lg:py-28"
      >
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="text-xs font-bold tracking-[0.25em] text-[#a67c20] uppercase">
            More than just transportation
          </span>

          <h2 className="mt-5 text-4xl font-black tracking-tight text-[#082451] md:text-5xl">
            Your Child&apos;s Journey.
            <span className="mt-2 block text-[#a67c20]">
              Our Responsibility.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
            We understand how important your child&apos;s daily
            journey is. Ledvent Schools & Transport is committed
            to providing dependable school transport that puts
            safety, comfort and reliability first.
          </p>
        </motion.div>
      </section>


      {/* SCHOOL TRANSPORT SERVICES */}
      <section className="relative overflow-hidden bg-[#f5f7fb] px-6 pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {schoolServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 45 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.15,
                  }}
                  whileHover={{ y: -8 }}
                  className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-2xl"
                >
                  <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-[#d4af37]/5 blur-3xl" />

                  <div className="relative p-8">
                    <div className="mb-8 flex items-center justify-between">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#082451] text-[#d4af37] transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                        <Icon size={30} />
                      </div>

                      <span className="text-5xl font-black text-slate-100">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="text-2xl font-black text-[#082451]">
                      {service.title}
                    </h3>

                    <p className="mt-4 min-h-[100px] leading-relaxed text-slate-600">
                      {service.description}
                    </p>

                    <div className="mt-6 space-y-4 border-t border-slate-100 pt-6">
                      {service.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-3 text-sm font-medium text-slate-700"
                        >
                          <CheckCircle2
                            size={19}
                            className="shrink-0 text-[#a67c20]"
                          />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <a
                      href="#registration"
                      className="mt-8 inline-flex items-center gap-2 font-bold text-[#082451] transition-colors hover:text-[#a67c20]"
                    >
                      Enquire Now
                      <ArrowRight
                        size={18}
                        className="transition-transform group-hover:translate-x-2"
                      />
                    </a>
                  </div>

                  <div className="h-1 origin-left scale-x-0 gold-gradient transition-transform duration-500 group-hover:scale-x-100" />
                </motion.article>
              );
            })}
          </div>

          {/* SCHOOL TRANSPORT CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="navy-gradient relative mt-14 overflow-hidden rounded-3xl p-8 text-white lg:p-12"
          >
            <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#d4af37]/10 blur-3xl" />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#d4af37]/30 bg-white/10 text-[#d4af37]">
                  <Users size={30} />
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold tracking-[0.2em] text-[#f1d783] uppercase">
                    Attention Parents & Guardians
                  </p>

                  <h3 className="text-2xl font-black lg:text-3xl">
                    Looking for reliable school transport?
                  </h3>

                  <p className="mt-3 text-slate-300">
                    Enquire about transport arrangements for your child today.
                  </p>
                </div>
              </div>

              <a
                href="#registration"
                className="gold-gradient inline-flex shrink-0 items-center justify-center gap-3 rounded-xl px-7 py-5 font-bold text-[#04152f] transition hover:-translate-y-1 hover:shadow-xl"
              >
                <CalendarDays size={20} />
                Register Your Interest
                <ArrowRight size={19} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>


      {/* SCHOOL TRANSPORT REGISTRATION */}
      <section
        id="registration"
        className="navy-gradient relative overflow-hidden px-6 py-24 lg:py-32"
      >
        <div className="pointer-events-none absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#d4af37]/10 blur-[120px]" />

        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-2 text-xs font-bold tracking-wider text-[#f1d783]">
              <GraduationCap size={18} />
              SCHOOL TRANSPORT ENQUIRIES
            </div>

            <h2 className="text-4xl leading-tight font-black tracking-tight text-white md:text-6xl">
              A brighter journey
              <span className="gold-text mt-2 block">
                starts here.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300">
              Give your child a dependable journey to and from
              school. Tell us about your transport requirements
              and let our team help you explore suitable arrangements.
            </p>

            <div className="mt-10 space-y-6">
              {[
                {
                  icon: Clock,
                  title: "Convenient Daily Transport",
                  description:
                    "Morning pickups and afternoon drop-offs.",
                },
                {
                  icon: ShieldCheck,
                  title: "Safety Comes First",
                  description:
                    "A commitment to responsible learner transportation.",
                },
                {
                  icon: MapPin,
                  title: "Transport Enquiries",
                  description:
                    "Enquire about coverage in your residential area.",
                },
                {
                  icon: Phone,
                  title: "Personalised Assistance",
                  description:
                    "Discuss your family's transport requirements with our team.",
                },
              ].map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl border border-[#d4af37]/20 bg-white/5 text-[#d4af37]">
                    <Icon size={24} />
                  </div>

                  <div>
                    <h3 className="font-bold text-white">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm font-semibold text-[#f1d783]">
                Every learner matters. Every journey counts.
              </p>

              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Making everyday school transportation simpler
                for parents and guardians.
              </p>
            </div>
          </motion.div>

          {/* REGISTRATION FORM */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="rounded-3xl bg-white p-7 shadow-2xl sm:p-10"
          >
            <div className="mb-8">
              <h3 className="text-3xl font-black text-[#082451]">
                Register Your Interest
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                Complete the form below to prepare your school
                transport enquiry.
              </p>
            </div>

            <form
              onSubmit={handleRegistration}
              className="space-y-5"
            >
              <div>
                <label
                  htmlFor="parentName"
                  className="transport-label"
                >
                  Parent / Guardian Name *
                </label>

                <input
                  id="parentName"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={registration.parentName}
                  onChange={(e) =>
                    updateRegistration("parentName", e.target.value)
                  }
                  className="transport-input"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className="transport-label"
                  >
                    Phone Number *
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+263 77..."
                    value={registration.phone}
                    onChange={(e) =>
                      updateRegistration("phone", e.target.value)
                    }
                    className="transport-input"
                  />
                </div>

                <div>
                  <label
                    htmlFor="learners"
                    className="transport-label"
                  >
                    Number of Learners *
                  </label>

                  <select
                    id="learners"
                    value={registration.learners}
                    onChange={(e) =>
                      updateRegistration("learners", e.target.value)
                    }
                    className="transport-input"
                  >
                    <option value="1">1 Learner</option>
                    <option value="2">2 Learners</option>
                    <option value="3">3 Learners</option>
                    <option value="4">4 Learners</option>
                    <option value="5+">5 or more</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="school"
                    className="transport-label"
                  >
                    School Name *
                  </label>

                  <input
                    id="school"
                    type="text"
                    required
                    placeholder="Enter school name"
                    value={registration.school}
                    onChange={(e) =>
                      updateRegistration("school", e.target.value)
                    }
                    className="transport-input"
                  />
                </div>

                <div>
                  <label
                    htmlFor="suburb"
                    className="transport-label"
                  >
                    Residential Suburb *
                  </label>

                  <input
                    id="suburb"
                    type="text"
                    required
                    placeholder="Enter your suburb"
                    value={registration.suburb}
                    onChange={(e) =>
                      updateRegistration("suburb", e.target.value)
                    }
                    className="transport-input"
                  />
                </div>
              </div>

              <fieldset>
                <legend className="transport-label">
                  Transport Requirements *
                </legend>

                <div className="space-y-3">
                  {[
                    "Morning pickup only",
                    "Afternoon drop-off only",
                    "Morning and afternoon",
                  ].map((option) => (
                    <label
                      key={option}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm font-medium transition ${
                        registration.transportType === option
                          ? "border-[#d4af37] bg-[#d4af37]/10 text-[#082451]"
                          : "border-slate-200 text-slate-600 hover:border-[#d4af37]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="transportType"
                        value={option}
                        checked={
                          registration.transportType === option
                        }
                        onChange={(e) =>
                          updateRegistration(
                            "transportType",
                            e.target.value
                          )
                        }
                        className="h-4 w-4 accent-[#a67c20]"
                      />

                      {option}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="startDate"
                  className="transport-label"
                >
                  Preferred Starting Date
                </label>

                <input
                  id="startDate"
                  type="date"
                  value={registration.startDate}
                  onChange={(e) =>
                    updateRegistration("startDate", e.target.value)
                  }
                  className="transport-input"
                />
              </div>

              <div>
                <label
                  htmlFor="notes"
                  className="transport-label"
                >
                  Additional Requirements
                </label>

                <textarea
                  id="notes"
                  rows={3}
                  placeholder="Tell us about any additional transport requirements..."
                  value={registration.notes}
                  onChange={(e) =>
                    updateRegistration("notes", e.target.value)
                  }
                  className="transport-input resize-y"
                />
              </div>

              <button
                type="submit"
                className="gold-gradient flex w-full items-center justify-center gap-3 rounded-xl px-5 py-5 font-bold text-[#04152f] transition hover:-translate-y-1 hover:shadow-lg"
              >
                <MessageCircle size={22} />
                Prepare Transport Enquiry
                <ArrowRight size={19} />
              </button>

              <p className="text-center text-xs leading-relaxed text-slate-500">
                This is a transport enquiry, not a confirmed booking.
                Availability and pricing will be confirmed by our team.
              </p>
            </form>

            {enquiryPreview && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5"
              >
                <div className="flex items-center gap-2 font-bold text-emerald-800">
                  <CheckCircle size={20} />
                  Your enquiry is ready!
                </div>

                <p className="mt-2 text-sm text-emerald-700">
                  Demo preview only. Your information has not been sent.
                </p>

                <pre className="mt-4 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-700">
                  {enquiryPreview}
                </pre>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* FLEET SHOWCASE */}
      <section
        id="fleet"
        className="relative overflow-hidden bg-white px-6 py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADING */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div className="max-w-3xl">
              <span className="text-xs font-bold tracking-[0.25em] text-[#a67c20] uppercase">
                Transportation for every journey
              </span>

              <h2 className="mt-5 text-4xl font-black tracking-tight text-[#082451] md:text-6xl">
                Built for comfort.
                <span className="mt-2 block text-[#a67c20]">
                  Driven by reliability.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-lg leading-relaxed text-slate-600">
              From everyday school runs to group excursions and
              corporate travel, discover transport solutions
              designed around your journey.
            </p>
          </motion.div>

          {/* FLEET CARDS */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {fleet.map((vehicle, index) => {
              const Icon = vehicle.icon;

              return (
                <motion.article
                  key={vehicle.title}
                  initial={{ opacity: 0, y: 45 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.15,
                  }}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition-shadow duration-500 hover:shadow-2xl"
                >
                  {/* VEHICLE IMAGE */}
                  <div className="relative h-72 overflow-hidden bg-[#082451]">

                    <Image
                      src={vehicle.image}
                      alt={`Illustrative ${vehicle.title.toLowerCase()}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#04152f]/80 via-transparent to-transparent" />

                    <div className="absolute top-5 left-5 rounded-full bg-[#04152f]/85 px-4 py-2 text-[10px] font-bold tracking-wider text-[#f1d783] backdrop-blur-md">
                      {vehicle.category}
                    </div>

                    <div className="absolute right-5 bottom-5 flex h-13 w-13 items-center justify-center rounded-xl bg-[#d4af37] text-[#04152f] shadow-xl">
                      <Icon size={25} />
                    </div>
                  </div>

                  {/* VEHICLE INFORMATION */}
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-2xl font-black text-[#082451]">
                      {vehicle.title}
                    </h3>

                    <p className="mt-4 leading-relaxed text-slate-600">
                      {vehicle.description}
                    </p>

                    <div className="mt-6 space-y-3 border-t border-slate-100 pt-6">
                      {vehicle.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-3 text-sm font-medium text-slate-700"
                        >
                          <CheckCircle2
                            size={18}
                            className="shrink-0 text-[#a67c20]"
                          />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <div className="mt-auto pt-8">
                      <a
                        href={
                          index === 0
                            ? "#registration"
                            : "#contact"
                        }
                        className="flex items-center justify-between rounded-xl border border-[#082451]/15 px-5 py-4 font-bold text-[#082451] transition-all duration-300 hover:border-[#082451] hover:bg-[#082451] hover:text-white"
                      >
                        Enquire About Transport
                        <ArrowRight size={19} />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* FLEET BENEFITS */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-14 grid gap-8 rounded-3xl bg-[#f5f7fb] p-8 sm:grid-cols-2 lg:grid-cols-4 lg:p-10"
          >
            {[
              {
                icon: ShieldCheck,
                title: "Safety Focused",
                description: "Responsible transportation",
              },
              {
                icon: Armchair,
                title: "Passenger Comfort",
                description: "Enjoyable travel experiences",
              },
              {
                icon: MapPin,
                title: "GPS Tracking",
                description: "Journey monitoring",
              },
              {
                icon: Route,
                title: "Nationwide Travel",
                description: "Connecting destinations",
              },
            ].map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex items-center gap-4"
              >
                <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-[#082451] text-[#d4af37]">
                  <Icon size={24} />
                </div>

                <div>
                  <h4 className="font-bold text-[#082451]">
                    {title}
                  </h4>

                  <p className="mt-1 text-xs text-slate-500">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

          <p className="mt-6 text-center text-xs text-slate-500">
            Illustrative vehicle photographs. Vehicle availability
            and specifications are subject to confirmation.
          </p>
        </div>
      </section>

      {/* ADDITIONAL TRANSPORT SERVICES */}
      <section
        id="services"
        className="relative isolate overflow-hidden bg-[#04152f] px-6 py-24 lg:py-32"
      >
        {/* DECORATIVE BACKGROUND */}
        <div className="pointer-events-none absolute -top-40 -right-40 -z-10 h-[600px] w-[600px] rounded-full bg-[#d4af37]/5 blur-[120px]" />

        <div className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="mx-auto max-w-7xl">
          {/* SECTION HEADING */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mx-auto mb-16 max-w-4xl text-center"
          >
            <span className="text-xs font-bold tracking-[0.3em] text-[#d4af37] uppercase">
              Beyond the school run
            </span>

            <h2 className="mt-6 text-4xl font-black tracking-tight text-white md:text-6xl">
              Every Journey.
              <span className="gold-text mt-2 block">
                Every Occasion.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-slate-300">
              Our commitment to dependable transportation
              extends beyond school runs. Discover professional
              transport solutions for businesses, families,
              organisations and special occasions.
            </p>
          </motion.div>

          {/* SERVICE CARDS */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {additionalServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.1,
                  }}
                  whileHover={{ y: -7 }}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm transition-colors duration-500 hover:border-[#d4af37]/50 hover:bg-white/[0.08]"
                >
                  {/* HOVER GLOW */}
                  <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[#d4af37]/0 blur-3xl transition-colors duration-500 group-hover:bg-[#d4af37]/10" />

                  <div className="relative mb-7 flex items-center justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d4af37]/25 bg-[#d4af37]/10 text-[#d4af37] transition-all duration-500 group-hover:rotate-6 group-hover:bg-[#d4af37] group-hover:text-[#04152f]">
                      <Icon size={30} />
                    </div>

                    <span className="text-5xl font-black text-white/[0.06]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="relative text-2xl font-black text-white">
                    {service.title}
                  </h3>

                  <p className="relative mt-4 flex-1 leading-relaxed text-slate-300">
                    {service.description}
                  </p>

                  <a
                    href="#contact"
                    className="relative mt-8 inline-flex items-center gap-3 border-t border-white/10 pt-6 text-sm font-bold text-[#d4af37] transition-colors hover:text-white"
                  >
                    Request a Quotation

                    <ArrowRight
                      size={19}
                      className="transition-transform duration-300 group-hover:translate-x-2"
                    />
                  </a>
                </motion.article>
              );
            })}
          </div>

          {/* NATIONWIDE TRANSPORT BANNER */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mt-16 overflow-hidden rounded-3xl border border-[#d4af37]/25 bg-gradient-to-r from-[#082451] to-[#123b70] p-8 lg:p-12"
          >
            <div className="pointer-events-none absolute -right-16 -bottom-20 text-white/[0.04]">
              <Bus size={300} strokeWidth={0.8} />
            </div>

            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[#d4af37]/30 bg-[#d4af37]/10 text-[#d4af37]">
                  <Route size={38} />
                </div>

                <div>
                  <span className="text-xs font-bold tracking-[0.2em] text-[#d4af37] uppercase">
                    Connecting destinations
                  </span>

                  <h3 className="mt-3 text-3xl font-black text-white">
                    Wherever life takes you.
                  </h3>

                  <p className="mt-3 max-w-xl leading-relaxed text-slate-300">
                    Planning a journey across Zimbabwe?
                    Speak to our team about your destination,
                    passenger requirements and travel arrangements.
                  </p>
                </div>
              </div>

              <a
                href="#contact"
                className="gold-gradient inline-flex shrink-0 items-center justify-center gap-3 rounded-xl px-7 py-5 font-bold text-[#04152f] transition hover:-translate-y-1 hover:shadow-xl"
              >
                Plan Your Journey
                <ArrowRight size={20} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>


      {/* ABOUT US & SAFETY */}
      <section
        id="about"
        className="overflow-hidden bg-[#f5f7fb] px-6 py-24 lg:py-32"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          {/* ABOUT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 h-32 w-32 rounded-3xl border-2 border-[#d4af37]" />

            <div className="relative min-h-[500px] overflow-hidden rounded-3xl bg-[#082451] shadow-2xl">
              <Image
                src="/trans.png"
                alt="Ledvent Schools and Transport"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#04152f]/90 via-transparent to-transparent" />

              <div className="absolute right-0 bottom-0 left-0 p-8">
                <p className="text-xs font-bold tracking-[0.25em] text-[#f1d783] uppercase">
                  Our commitment
                </p>

                <h3 className="mt-3 text-3xl font-black text-white">
                  Every child matters.
                  <span className="mt-1 block">
                    Every journey counts.
                  </span>
                </h3>
              </div>
            </div>

            <div className="absolute -right-3 -bottom-6 flex items-center gap-4 rounded-2xl bg-[#082451] p-5 text-white shadow-xl sm:right-5">
              <ShieldCheck
                size={38}
                className="text-[#d4af37]"
              />

              <div>
                <p className="font-black">Safety First</p>
                <p className="mt-1 text-xs text-slate-300">
                  Your peace of mind matters
                </p>
              </div>
            </div>
          </motion.div>

          {/* ABOUT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-bold tracking-[0.25em] text-[#a67c20] uppercase">
              About Ledvent Schools & Transport
            </span>

            <h2 className="mt-5 text-4xl leading-tight font-black tracking-tight text-[#082451] md:text-5xl">
              More than transport.
              <span className="mt-2 block text-[#a67c20]">
                A partner you can trust.
              </span>
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              At Ledvent Schools & Transport, we understand
              that transporting learners is an important
              responsibility. Our focus is on dependable,
              comfortable and responsible transportation
              for families, schools and organisations.
            </p>

            <p className="mt-4 leading-relaxed text-slate-600">
              From everyday school runs to educational
              excursions and nationwide private hire,
              we are committed to making every journey
              a positive experience.
            </p>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {[
                {
                  icon: ShieldCheck,
                  title: "Safety Focused",
                  description:
                    "Learner safety at the heart of every journey.",
                },
                {
                  icon: Navigation,
                  title: "GPS Tracking",
                  description:
                    "Technology supporting journey monitoring.",
                },
                {
                  icon: BadgeCheck,
                  title: "Professional Service",
                  description:
                    "Responsible and dependable transportation.",
                },
                {
                  icon: HeartHandshake,
                  title: "Parent Focused",
                  description:
                    "Transport arrangements built around families.",
                },
              ].map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-lg"
                >
                  <Icon
                    size={28}
                    className="mb-4 text-[#a67c20]"
                  />

                  <h3 className="font-black text-[#082451]">
                    {title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {description}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#registration"
              className="gold-gradient mt-9 inline-flex items-center justify-center gap-3 rounded-xl px-7 py-5 font-bold text-[#04152f] transition hover:-translate-y-1 hover:shadow-xl"
            >
              Register for School Transport
              <ArrowRight size={20} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="bg-white px-6 py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mx-auto mb-14 max-w-3xl text-center"
          >
            <span className="text-xs font-bold tracking-[0.25em] text-[#a67c20] uppercase">
              Get in touch
            </span>

            <h2 className="mt-5 text-4xl font-black tracking-tight text-[#082451] md:text-6xl">
              Let&apos;s plan your
              <span className="mt-2 block text-[#a67c20]">
                next journey.
              </span>
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Whether you are looking for daily school
              transport, planning a school trip or organising
              a private function, we would love to hear from you.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Phone,
                title: "Call Us",
                description:
                  company.phone || "Contact number coming soon",
                href: company.phone
                  ? `tel:${company.phone}`
                  : "",
              },
              {
                icon: MessageCircle,
                title: "WhatsApp",
                description: "Chat with our transport team",
                href: company.whatsapp
                  ? `https://wa.me/${company.whatsapp}`
                  : "",
              },
              {
                icon: Mail,
                title: "Email Us",
                description:
                  company.email || "Email address coming soon",
                href: company.email
                  ? `mailto:${company.email}`
                  : "",
              },
              {
                icon: MapPin,
                title: "Our Coverage",
                description: "Serving Zimbabwe nationwide",
                href: "",
              },
            ].map(({ icon: Icon, title, description, href }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="group rounded-3xl border border-slate-100 bg-[#f5f7fb] p-7 text-center transition-all hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#082451] text-[#d4af37] transition-transform group-hover:scale-110">
                  <Icon size={28} />
                </div>

                <h3 className="mt-5 text-xl font-black text-[#082451]">
                  {title}
                </h3>

                {href ? (
                  <a
                    href={href}
                    className="mt-3 block break-words text-sm text-slate-600 hover:text-[#a67c20]"
                  >
                    {description}
                  </a>
                ) : (
                  <p className="mt-3 break-words text-sm text-slate-600">
                    {description}
                  </p>
                )}
              </motion.div>
            ))}
          </div>

          <div className="navy-gradient mt-12 rounded-3xl p-9 text-center text-white lg:p-14">
            <GraduationCap
              size={42}
              className="mx-auto text-[#d4af37]"
            />

            <h3 className="mt-5 text-3xl font-black">
              Your child&apos;s next journey starts with us.
            </h3>

            <p className="mx-auto mt-4 max-w-xl text-slate-300">
              Register your interest in our school transport
              services and discuss your requirements with our team.
            </p>

            <a
              href="#registration"
              className="gold-gradient mt-7 inline-flex items-center gap-3 rounded-xl px-7 py-5 font-bold text-[#04152f] transition hover:-translate-y-1"
            >
              Register Your Interest
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative overflow-hidden bg-[#04152f] text-white">
        <div className="gold-gradient h-1" />

        <div className="mx-auto max-w-7xl px-6 pt-16 pb-12 lg:px-8">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">

            {/* BRAND */}
            <div>
              <a
                href="#home"
                className="inline-flex items-center gap-3"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#d4af37]/30 bg-white/5 text-[#d4af37]">
                  <Bus size={30} />
                </div>

                <div>
                  <p className="text-2xl font-black tracking-tight">
                    LEDVENT
                  </p>

                  <p className="text-[9px] font-bold tracking-[0.2em] text-[#d4af37]">
                    SCHOOLS & TRANSPORT
                  </p>
                </div>
              </a>

              <p className="mt-6 text-sm leading-relaxed text-slate-400">
                Safe journeys. Bright futures. Your dependable
                partner in school transport, private vehicle
                hire and nationwide travel.
              </p>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#d4af37]">
                <ShieldCheck size={18} />
                Safety. Reliability. Comfort.
              </div>
            </div>

            {/* QUICK LINKS */}
            <div>
              <h3 className="mb-6 text-lg font-black">
                Quick Links
              </h3>

              <div className="space-y-4">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-[#d4af37]"
                  >
                    <ChevronRight
                      size={14}
                      className="text-[#d4af37]"
                    />
                    {item.name}
                  </a>
                ))}
              </div>
            </div>

            {/* SERVICES */}
            <div>
              <h3 className="mb-6 text-lg font-black">
                Our Services
              </h3>

              <div className="space-y-4">
                {[
                  {
                    name: "Daily School Runs",
                    href: "#school-transport",
                  },
                  {
                    name: "School Trips & Excursions",
                    href: "#school-transport",
                  },
                  {
                    name: "Corporate Hire",
                    href: "#services",
                  },
                  {
                    name: "Staff Transport",
                    href: "#services",
                  },
                  {
                    name: "Church Trips",
                    href: "#services",
                  },
                  {
                    name: "Private Functions",
                    href: "#services",
                  },
                ].map((service) => (
                  <a
                    key={service.name}
                    href={service.href}
                    className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-[#d4af37]"
                  >
                    <ChevronRight
                      size={14}
                      className="text-[#d4af37]"
                    />
                    {service.name}
                  </a>
                ))}
              </div>
            </div>

            {/* CONTACT & SOCIAL MEDIA */}
            <div>
              <h3 className="mb-6 text-lg font-black">
                Connect With Us
              </h3>

              <div className="space-y-5 text-sm text-slate-400">
                <div className="flex items-start gap-3">
                  <MapPin
                    size={19}
                    className="shrink-0 text-[#d4af37]"
                  />
                  <span>Serving Zimbabwe Nationwide</span>
                </div>

                {company.phone && (
                  <a
                    href={`tel:${company.phone}`}
                    className="flex items-center gap-3 hover:text-[#d4af37]"
                  >
                    <Phone
                      size={19}
                      className="text-[#d4af37]"
                    />
                    {company.phone}
                  </a>
                )}

                {company.email && (
                  <a
                    href={`mailto:${company.email}`}
                    className="flex items-center gap-3 break-all hover:text-[#d4af37]"
                  >
                    <Mail
                      size={19}
                      className="shrink-0 text-[#d4af37]"
                    />
                    {company.email}
                  </a>
                )}
              </div>

              <p className="mt-8 mb-4 text-xs font-bold tracking-widest text-[#d4af37] uppercase">
                Follow us on social media
              </p>

              <div className="flex flex-wrap gap-3">
                {socialLinks.map(({ name, icon: Icon, href, color }) =>
                  href ? (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      title={name}
                      style={{ backgroundColor: color }}
                      className="flex h-11 w-11 items-center justify-center rounded-xl text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <Icon size={21} />
                    </a>
                  ) : (
                    <span
                      key={name}
                      title={`${name} — link coming soon`}
                      aria-label={`${name} — link coming soon`}
                      style={{ backgroundColor: color }}
                      className="flex h-11 w-11 items-center justify-center rounded-xl text-white opacity-70"
                    >
                      <Icon size={21} />
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* COPYRIGHT & DEVELOPER SIGNATURE */}
        <div className="border-t border-white/10 bg-black/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-6 text-center md:flex-row lg:px-8">
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} Ledvent Schools
              & Transport. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
              <span className="text-slate-400">
                Designed & Developed by
              </span>

              {company.developerWebsite ? (
                <a
                  href={company.developerWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-black tracking-wide text-[#d4af37] transition-colors hover:text-white"
                >
                  <Globe size={15} />
                  {company.developer}
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 font-black tracking-wide text-[#d4af37]">
                  <Globe size={15} />
                  {company.developer}
                </span>
              )}
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      {company.whatsapp && (
        <motion.a
          href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
            "Hello Ledvent Schools & Transport. I would like to enquire about your transport services."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Ledvent on WhatsApp"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="fixed right-5 bottom-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-2xl"
        >
          <FaWhatsapp size={30} />
        </motion.a>
      )}

      {/* BACK TO TOP */}
      <a
        href="#home"
        aria-label="Back to top"
        className="fixed bottom-24 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-xl border border-[#d4af37]/30 bg-[#082451] text-[#d4af37] shadow-lg transition hover:bg-[#d4af37] hover:text-[#082451]"
      >
        <ArrowUp size={21} />
      </a>

    </main>
  );
}
