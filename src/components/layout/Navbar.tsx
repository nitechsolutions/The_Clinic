"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

import {
  FaBars,
  FaTimes,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaUserMd,
  FaClock,
} from "react-icons/fa";

import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us" },
  { name: "Gallery", href: "/gallery" },
  { name: "Our Team", href: "/our-team" },
  { name: "Speciality", href: "/speciality" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [mobileMenu, setMobileMenu] = useState(false);
  const [appointmentPopup, setAppointmentPopup] =
    useState(false);

  const [scrolled, setScrolled] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    age: "",
    service: "OPD Consultation",
    date: "",
    time: "Morning (9AM – 2PM)",
    message: "",
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  // WHATSAPP SUBMIT
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const whatsappNumber = "917999999999";

    const text = `
*New Appointment Request*

👤 Name: ${form.name}
📱 Phone: ${form.phone}
🎂 Age: ${form.age}
🏥 Service: ${form.service}
📅 Date: ${form.date}
⏰ Time: ${form.time}

💬 Message:
${form.message}
    `;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      text,
    )}`;

    window.open(url, "_blank");

    setAppointmentPopup(false);
  };

  return (
    <>
      {/* TOPBAR */}
      <div className="bg-[#124733] text-white text-sm">
        <div className="container-custom flex h-10 items-center justify-between">
          <div className="hidden items-center gap-6 text-white/80 md:flex">
            <p>Trusted Healthcare Since 2010</p>
            <p>Mon - Sat: 9 AM - 9 PM</p>
          </div>

          <a
            href="tel:+917999999999"
            className="flex items-center gap-2 transition hover:text-[#e8f5ee]"
          >
            <FaPhoneAlt className="text-[10px]" />
            +91 79999 99999
          </a>
        </div>
      </div>

      {/* NAVBAR */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 shadow-lg backdrop-blur-md"
            : "bg-white"
        }`}
      >
        <nav className="container-custom flex h-18 items-center justify-between">
          {/* LOGO */}
          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1a6b4a] text-lg font-bold text-white shadow-lg">
              SC
            </div>

            <div>
              <h1 className="font-heading text-xl font-bold leading-none text-[#124733]">
                Satya Clinic
              </h1>

              <p className="mt-1 text-[11px] text-gray-500">
                Family Healthcare Center
              </p>
            </div>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden items-center gap-2 lg:flex">
            {navLinks.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-[#1a6b4a] text-white"
                      : "text-gray-700 hover:bg-[#e8f5ee] hover:text-[#1a6b4a]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            {/* APPOINTMENT BUTTON */}
            <button
              onClick={() =>
                setAppointmentPopup(true)
              }
              className="ml-3 rounded-xl bg-[#1a6b4a] px-5 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#124733]"
            >
              Book Appointment
            </button>
          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() =>
              setMobileMenu(!mobileMenu)
            }
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f5ee] text-[#1a6b4a] lg:hidden"
          >
            {mobileMenu ? (
              <FaTimes />
            ) : (
              <FaBars />
            )}
          </button>
        </nav>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="border-t bg-white shadow-xl lg:hidden"
            >
              <div className="container-custom flex flex-col gap-3 py-5">
                {navLinks.map((item) => {
                  const active =
                    pathname === item.href;

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() =>
                        setMobileMenu(false)
                      }
                      className={`rounded-xl px-4 py-3 text-sm font-medium transition ${
                        active
                          ? "bg-[#1a6b4a] text-white"
                          : "text-gray-700 hover:bg-[#e8f5ee] hover:text-[#1a6b4a]"
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}

                {/* MOBILE APPOINTMENT */}
                <button
                  onClick={() => {
                    setAppointmentPopup(true);
                    setMobileMenu(false);
                  }}
                  className="mt-2 rounded-xl bg-[#1a6b4a] px-5 py-3 text-center text-sm font-semibold text-white"
                >
                  Book Appointment
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* APPOINTMENT POPUP */}
      <AnimatePresence>
        {appointmentPopup && (
          <>
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() =>
                setAppointmentPopup(false)
              }
              className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm"
            />

            {/* POPUP */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.95,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.95,
                y: 20,
              }}
              transition={{ duration: 0.25 }}
              className="fixed left-1/2 top-1/2 z-[101] w-[95%] max-w-5xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[30px] bg-white shadow-2xl"
            >
              {/* CLOSE BUTTON */}
              <button
                onClick={() =>
                  setAppointmentPopup(false)
                }
                className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#f1f5f3] text-gray-700 transition hover:bg-[#e7f0eb]"
              >
                <FaTimes />
              </button>

              <div className="grid lg:grid-cols-2">
                {/* LEFT SIDE */}
                <div className="hidden lg:block bg-[#124733] p-8 text-white lg:p-10">
                  {/* Badge */}
                  <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1.5">
                    <span className="text-xs font-medium uppercase tracking-wide">
                      Appointment
                    </span>
                  </div>

                  {/* Heading */}
                  <h2 className="mt-5 font-heading text-3xl font-bold leading-tight">
                    Book Your Appointment
                  </h2>

                  {/* Description */}
                  <p className="mt-5 text-sm leading-7 text-white/75">
                    Schedule your consultation with
                    our healthcare experts quickly
                    and easily through WhatsApp.
                  </p>

                  {/* INFO */}
                  <div className="mt-10 space-y-6">
                    {/* Phone */}
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                        <FaPhoneAlt />
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-wide text-white/60">
                          Phone
                        </p>

                        <h3 className="mt-1 text-base font-medium">
                          +91 79999 99999
                        </h3>
                      </div>
                    </div>

                    {/* Address */}
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                        <FaMapMarkerAlt />
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-wide text-white/60">
                          Address
                        </p>

                        <h3 className="mt-1 text-sm leading-7">
                          Satya Clinic,
                          Main Road,
                          Madhya Pradesh
                        </h3>
                      </div>
                    </div>

                    {/* Doctor */}
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                        <FaUserMd />
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-wide text-white/60">
                          Doctor
                        </p>

                        <h3 className="mt-1 text-sm leading-7">
                          Dr. Gajendra Sahu
                        </h3>
                      </div>
                    </div>

                    {/* Timings */}
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                        <FaClock />
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-wide text-white/60">
                          OPD Timings
                        </p>

                        <h3 className="mt-1 text-sm leading-7">
                          Mon–Sat:
                          9AM–2PM & 5PM–9PM
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>

                {/* FORM */}
                <form
                  onSubmit={handleSubmit}
                  className="max-h-[90vh] overflow-y-auto bg-[#f8f9f7] p-8 lg:p-10"
                >
                  {/* Title */}
                  <h3 className="font-heading text-2xl font-bold text-[#124733]">
                    Request Appointment
                  </h3>

                  {/* GRID */}
                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    {/* Name */}
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-600">
                        Full Name
                      </label>

                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        className="h-11 w-full rounded-xl border border-[#d5ddd8] bg-white px-4 text-sm outline-none focus:border-[#1a6b4a]"
                        onChange={(e) =>
                          setForm({
                            ...form,
                            name: e.target.value,
                          })
                        }
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-600">
                        Phone Number
                      </label>

                      <input
                        type="tel"
                        required
                        placeholder="+91 XXXXX XXXXX"
                        className="h-11 w-full rounded-xl border border-[#d5ddd8] bg-white px-4 text-sm outline-none focus:border-[#1a6b4a]"
                        onChange={(e) =>
                          setForm({
                            ...form,
                            phone: e.target.value,
                          })
                        }
                      />
                    </div>

                    {/* Age */}
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-600">
                        Age
                      </label>

                      <input
                        type="number"
                        placeholder="Age"
                        className="h-11 w-full rounded-xl border border-[#d5ddd8] bg-white px-4 text-sm outline-none focus:border-[#1a6b4a]"
                        onChange={(e) =>
                          setForm({
                            ...form,
                            age: e.target.value,
                          })
                        }
                      />
                    </div>

                    {/* Service */}
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-600">
                        Service
                      </label>

                      <select
                        className="h-11 w-full rounded-xl border border-[#d5ddd8] bg-white px-4 text-sm outline-none focus:border-[#1a6b4a]"
                        onChange={(e) =>
                          setForm({
                            ...form,
                            service:
                              e.target.value,
                          })
                        }
                      >
                        <option>
                          OPD Consultation
                        </option>
                        <option>
                          Pathology Test
                        </option>
                        <option>
                          Health Checkup
                        </option>
                      </select>
                    </div>

                    {/* Date */}
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-600">
                        Preferred Date
                      </label>

                      <input
                        type="date"
                        className="h-11 w-full rounded-xl border border-[#d5ddd8] bg-white px-4 text-sm outline-none focus:border-[#1a6b4a]"
                        onChange={(e) =>
                          setForm({
                            ...form,
                            date: e.target.value,
                          })
                        }
                      />
                    </div>

                    {/* Time */}
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-600">
                        Preferred Time
                      </label>

                      <select
                        className="h-11 w-full rounded-xl border border-[#d5ddd8] bg-white px-4 text-sm outline-none focus:border-[#1a6b4a]"
                        onChange={(e) =>
                          setForm({
                            ...form,
                            time:
                              e.target.value,
                          })
                        }
                      >
                        <option>
                          Morning (9AM – 2PM)
                        </option>

                        <option>
                          Evening (5PM – 9PM)
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* MESSAGE */}
                  <div className="mt-5">
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-600">
                      Symptoms / Message
                    </label>

                    <textarea
                      rows={4}
                      placeholder="Describe symptoms..."
                      className="w-full rounded-xl border border-[#d5ddd8] bg-white px-4 py-3 text-sm outline-none focus:border-[#1a6b4a]"
                      onChange={(e) =>
                        setForm({
                          ...form,
                          message:
                            e.target.value,
                        })
                      }
                    />
                  </div>

                  {/* BUTTON */}
                  <button
                    type="submit"
                    className="mt-6 flex h-12 w-full items-center justify-center rounded-xl bg-[#1a6b4a] text-sm font-semibold text-white transition hover:bg-[#124733]"
                  >
                    Request Appointment →
                  </button>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}