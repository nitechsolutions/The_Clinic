"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  FaHeartbeat,
  FaUserMd,
  FaCapsules,
  FaFlask,
  FaStethoscope,
  FaClinicMedical,
  FaAmbulance,
  FaCheckCircle,
} from "react-icons/fa";

import general from "@/assets/general-medicine.png"
import health_care from "@/assets/health-care.jpg"
import pathology from "@/assets/pathology.jpg"
import pharmacy from "@/assets/satya-medicos.png"
import emergency from "@/assets/emergancy.jpg"
import Preventive from "@/assets/Preventive-Healthcare.jpg"
import hospital from "@/assets/Skin-Hair-Clinic-Sign-Board..jpg"




const specialities = [
  {
    title: "General Medicine",
    icon: FaUserMd,
    image: general,
    description:
      "Comprehensive diagnosis and treatment for fever, infections, weakness, blood pressure, diabetes, and common illnesses.",
  },
  {
    title: "Family Healthcare",
    icon: FaHeartbeat,
    image: health_care,
    description:
      "Personalized healthcare support for children, adults, and senior citizens with preventive and long-term care.",
  },
  {
    title: "Pathology Services",
    icon: FaFlask,
    image: pathology,
    description:
      "Fast and accurate pathology tests with reliable reports and modern diagnostic support.",
  },
  {
    title: "Pharmacy Support",
    icon: FaCapsules,
    image: pharmacy,
    description:
      "In-house pharmacy providing genuine medicines, injections, and healthcare products.",
  },
  {
    title: "Emergency Consultation",
    icon: FaAmbulance,
    image: emergency,
    description:
      "Immediate medical attention and consultation guidance for urgent healthcare situations.",
  },
  {
    title: "Preventive Health Checkups",
    icon: FaStethoscope,
    image: Preventive,
    description:
      "Routine health checkups and screening services for early disease detection and wellness monitoring.",
  },
];

const features = [
  "Affordable healthcare services",
  "Experienced medical consultation",
  "Modern diagnostic support",
  "Clean & patient-friendly environment",
  "Same day pathology reports",
  "Integrated pharmacy services",
];

export default function SpecialityPage() {
  return (
    <main className="overflow-hidden bg-[#f8f9f7]">
      {/* HERO */}
      <section className="relative bg-[#0f5b45] py-12 text-white overflow-hidden">
        {/* Background Circle */}
        <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-white/5 blur-3xl" />

        <div className="container-custom relative z-10 text-center">
          {/* Badge */}
          <div className="inline-flex rounded-full border border-white/15 bg-white/10 px-5 py-2">
            <span className="text-sm font-semibold uppercase tracking-wide">
              Our Specialities
            </span>
          </div>

          {/* Heading */}
          <h1 className="mt-7 font-heading text-5xl font-bold leading-tight lg:text-6xl">
            Specialized Healthcare
            <br />
            Services Under One Roof
          </h1>

          {/* Description */}
          <p className="mx-auto mt-7 max-w-3xl text-lg leading-9 text-white/75">
            Satya Clinic provides comprehensive healthcare services
            including general medicine, diagnostics, pathology,
            pharmacy support, and preventive care for every patient.
          </p>
        </div>
      </section>

      {/* SPECIALITIES GRID */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {specialities.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.06,
                  }}
                  viewport={{ once: true }}
                  className="group overflow-hidden rounded-[30px] border border-[#dbe7df] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* IMAGE */}
                  <div className="relative h-[260px] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    {/* Icon */}
                    <div className="absolute left-5 top-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/90 text-xl text-[#1a6b4a] shadow-lg">
                      <Icon />
                    </div>

                    {/* Title */}
                    <div className="absolute bottom-6 left-6">
                      <h2 className="text-3xl font-bold text-white">
                        {item.title}
                      </h2>
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="p-7">
                    <p className="text-base leading-8 text-gray-600">
                      {item.description}
                    </p>

                    <button className="mt-6 text-sm font-semibold uppercase tracking-wide text-[#1a6b4a] transition hover:text-[#124733]">
                      Learn More →
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              {/* Badge */}
              <div className="inline-flex rounded-full border border-[#1a6b4a]/20 bg-[#e7f0eb] px-5 py-2">
                <span className="text-sm font-semibold uppercase tracking-wide text-[#1a6b4a]">
                  Why Choose Us
                </span>
              </div>

              {/* Heading */}
              <h2 className="mt-7 font-heading text-4xl font-bold leading-tight text-[#124733] lg:text-5xl">
                Quality Healthcare
                <br />
                With Compassion
              </h2>

              {/* Description */}
              <p className="mt-7 text-base leading-8 text-gray-600">
                We are committed to providing trusted and affordable
                healthcare with modern facilities, accurate diagnostics,
                and personalized patient care.
              </p>

              {/* Features */}
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {features.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3"
                  >
                    <FaCheckCircle className="mt-1 text-[#1a6b4a]" />

                    <p className="text-base text-gray-700">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="overflow-hidden rounded-[36px] bg-[#e7f0eb] ">
                <div className="relative h-[500px] overflow-hidden ">
                  <Image
                    src= {hospital}
                    alt="Hospital"
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Floating Card */}
                <div className="absolute bottom-10 left-10 rounded-2xl bg-white p-5 shadow-xl">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e7f0eb] text-[#1a6b4a]">
                      <FaClinicMedical />
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-[#124733]">
                        Satya Clinic
                      </h3>

                      <p className="text-sm text-gray-500">
                        Trusted Family Healthcare
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#124733] py-20 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="mx-auto max-w-4xl text-center"
          >
            <h2 className="font-heading text-4xl font-bold leading-tight lg:text-5xl">
              Better Care Starts Here
            </h2>

            <p className="mt-7 text-lg leading-9 text-white/75">
              Book your consultation today and experience trusted
              healthcare services with modern medical support.
            </p>

            <a
              href="#contact"
              className="mt-10 inline-flex rounded-2xl bg-[#d6a623] px-8 py-4 font-semibold text-white transition hover:opacity-90"
            >
              Book Appointment
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}