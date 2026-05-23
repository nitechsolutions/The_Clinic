"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  FaCheckCircle,
  FaUserMd,
  FaClinicMedical,
  FaHeartbeat,
  FaAward,
  FaMedal,
} from "react-icons/fa";
import clinic from "@/assets/Skin-Hair-Clinic-Sign-Board..jpg";
import { FaCertificate } from "react-icons/fa6";
import certificate from "@/assets/certificate.jpg";
import award from "@/assets/trophy.webp";



const highlights = [
  "Experienced General Physician",
  "Modern Diagnostic Facilities",
  "Integrated Healthcare Support",
  "Trusted Family Healthcare",
];

const certificates = [
  {
    title: "Healthcare Service Certificate",
    image: certificate,
    icon: FaCertificate,
  },
  {
    title: "Medical Excellence Award",
    image: award,
    icon: FaAward,
  },
  {
    title: "Trusted Family Clinic Recognition",
    image: certificate,
    icon: FaMedal,
  },
  
];

const stats = [
  {
    number: "15+",
    label: "Years Experience",
  },
  {
    number: "10K+",
    label: "Patients Treated",
  },
  {
    number: "500+",
    label: "Monthly Consultations",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-white overflow-hidden">
      {/* HERO */}
      <section className="relative bg-[#f8f9f7] py-5 lg:py-8">
        <div className="container-custom">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              {/* Badge */}
              <div className="inline-flex rounded-full border border-[#1a6b4a]/20 bg-[#e7f0eb] px-4 py-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#1a6b4a]">
                  About Us
                </span>
              </div>

              {/* Heading */}
              <h1 className="mt-6 font-heading text-3xl font-bold leading-tight text-[#124733] lg:text-5xl">
                Trusted Healthcare
                <br />
                For Every Family
              </h1>

              {/* Description */}
              <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600">
                Satya Clinic is committed to delivering affordable,
                compassionate, and reliable healthcare services with modern
                treatment facilities, diagnostics, and pharmacy support under
                one roof.
              </p>

              {/* Features */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-[#dbe7df] bg-white px-5 py-4"
                  >
                    <FaCheckCircle className="text-[#1a6b4a]" />

                    <p className="text-sm font-medium text-gray-700">{item}</p>
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="rounded-2xl bg-[#1a6b4a] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#124733]"
                >
                  Book Appointment
                </a>

                <a
                  href="#services"
                  className="rounded-2xl border border-[#dbe7df] bg-white px-7 py-3 text-sm font-semibold text-[#124733] transition hover:bg-[#f3f5f4]"
                >
                  Explore Services
                </a>
              </div>
            </motion.div>

            {/* RIGHT */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative overflow-hidden   ">
                {/* Replace with clinic image */}
                <div className="flex h-full w-full items-center justify-center  ">
                  <div className="relative w-full h-[480px]">
                    <Image
                      src={clinic}
                      alt="Dr. Gajendra Sahu"
                      fill
                      priority
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

       {/* STATS */}
      <section className="bg-[#f8f9f7] pb-15 text-[#1a6b4a]">
        <div className="container-custom">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
                className="rounded-[28px] border border-black/20 bg-white p-5 text-center"
              >
                <h3 className="text-4xl font-bold text-[#d6a623]">
                  {item.number}
                </h3>

                <p className="mt-3 text-base text-[#1a6b4a]">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT DETAILS */}
      <section className="py-10">
        <div className="container-custom">
          <div className="grid gap-10 lg:grid-cols-3">
            {/* MISSION */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="rounded-[30px] border border-[#dbe7df] bg-[#f8f9f7] p-8"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e7f0eb] text-2xl text-[#1a6b4a]">
                <FaHeartbeat />
              </div>

              <h2 className="mt-6 font-heading text-3xl font-bold text-[#124733]">
                Our Mission
              </h2>

              <p className="mt-5 text-base leading-8 text-gray-600">
                Our mission is to provide quality healthcare that is affordable,
                accessible, and patient-focused. We believe in building
                long-term trust with families through compassionate treatment
                and modern medical care.
              </p>
            </motion.div>

            {/* VISION */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              viewport={{ once: true }}
              className="rounded-[30px] border border-[#dbe7df] bg-[#f8f9f7] p-8"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e7f0eb] text-2xl text-[#1a6b4a]">
                <FaUserMd />
              </div>

              <h2 className="mt-6 font-heading text-3xl font-bold text-[#124733]">
                Our Vision
              </h2>

              <p className="mt-5 text-base leading-8 text-gray-600">
                Our vision is to become the most trusted healthcare destination
                for families by combining compassionate care, advanced medical
                facilities, and affordable treatment under one roof.
              </p>
            </motion.div>

            {/* WHY CHOOSE US */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
              className="rounded-[30px] border border-[#dbe7df] bg-[#f8f9f7] p-8"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e7f0eb] text-2xl text-[#1a6b4a]">
                <FaClinicMedical />
              </div>

              <h2 className="mt-6 font-heading text-3xl font-bold text-[#124733]">
                Why Choose Us
              </h2>

              <div className="mt-6 space-y-5">
                {[
                  "Experienced and trusted doctor consultation",
                  "Fast pathology and diagnostic services",
                  "In-house pharmacy support",
                  "Clean and patient-friendly environment",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <FaCheckCircle className="mt-1 text-[#1a6b4a]" />

                    <p className="text-base  text-gray-600">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f9f7] py-10 overflow-hidden">
        <div className="container-custom">
          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            {/* Badge */}
            <div className="inline-flex rounded-full border border-[#1a6b4a]/20 bg-[#e7f0eb] px-5 py-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-[#1a6b4a]">
                Certificates & Awards
              </span>
            </div>

            {/* Heading */}
            <h2 className="mt-6 font-heading text-4xl font-bold leading-tight text-[#124733] lg:text-5xl">
              Recognition & Achievements
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600">
              Satya Clinic is proud to be recognized for quality healthcare,
              patient trust, and dedicated medical services in the community.
            </p>
          </motion.div>

          {/* GRID */}
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {certificates.map((item, index) => {

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                  }}
                  viewport={{ once: true }}
                  className="group overflow-hidden rounded-[30px] border border-[#dbe7df] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* IMAGE */}
                  <div className="relative h-[320px] overflow-hidden bg-[#eef4ef]">
                    {/* Replace with your certificate images */}
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className=" transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

    </main>
  );
}
