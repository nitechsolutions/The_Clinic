"use client";

import { motion } from "framer-motion";
import {
  FaCapsules,
  FaSyringe,
  FaLeaf,
  FaStethoscope,
  FaPills,
  FaFlask,
  FaCheck,
} from "react-icons/fa";

const pharmacyFeatures = [
  "Wide range of allopathic and Ayurvedic medicines",
  "All branded & generic medicines available",
  "Prescription & OTC medications stocked",
  "Medical supplies, injections & dressing materials",
  "Competitive prices with quality assurance",
];

const pharmacyServices = [
  {
    title: "Tablets & Capsules",
    icon: FaCapsules,
  },
  {
    title: "Medical Devices",
    icon: FaStethoscope,
  },
  {
    title: "Ayurvedic Meds",
    icon: FaLeaf,
  },
  {
    title: "Injections",
    icon: FaSyringe,
  },
  {
    title: "Surgical Items",
    icon: FaPills,
  },
  {
    title: "Lab Supplies",
    icon: FaFlask,
  },
];

export default function Pharmacy() {
  return (
    <section
      id="pharmacy"
      className="relative overflow-hidden bg-[#0f5b45] py-12 text-white"
    >
      {/* Background Circle */}
      <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-white/5 rounded-full blur-sm translate-x-1/3 -translate-y-1/3" />

      <div className="container-custom relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          {/* Badge */}
          <div className="inline-flex items-center rounded-full border border-[#c89b1d]/30 bg-[#c89b1d]/10 px-5 py-2">
            <span className="text-sm font-semibold uppercase tracking-wide text-[#d6a623]">
              Our Pharmacy
            </span>
          </div>

          {/* Heading */}
          <h2 className="mt-7 font-heading text-4xl lg:text-5xl font-bold leading-tight">
            Satya Medico
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-xl  lg:text-lg leading-9 text-white/85">
            Satya Medico is our in-house pharmacy attached to Satya Clinic,
            ensuring that patients can access prescribed medicines immediately —
            conveniently, affordably, and without delays.
          </p>

          {/* Features */}
          <div className="mt-10 space-y-5">
            {pharmacyFeatures.map((item) => (
              <div key={item} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <FaCheck className="text-sm text-white" />
                </div>

                <p className="pt-2 text-base text-white/95">{item}</p>
              </div>
            ))}
          </div>

          {/* Button */}
          <a
            href="#contact"
            className="mt-10 inline-flex items-center justify-center rounded-2xl bg-[#d6a623] px-8 py-4 font-semibold text-white transition hover:opacity-90"
          >
            Visit Satya Medico
          </a>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-md">
            {/* Title */}
            <div className="text-center">
              <h3 className="font-heading text-4xl font-bold">
                Satya <span className="text-[#d6a623]">Medico</span>
              </h3>

              <p className="mt-3 text-white/75">
                Your Trusted Neighbourhood Pharmacy
              </p>

              <div className="mx-auto mt-5 h-[3px] w-20 rounded-full bg-[#d6a623]" />
            </div>

            {/* Services Grid */}
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {pharmacyServices.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition duration-300 hover:bg-white/10"
                  >
                    <Icon className="mx-auto text-3xl text-[#d6a623]" />

                    <h4 className="mt-5 text-lg font-medium">
                      {service.title}
                    </h4>
                  </div>
                );
              })}
            </div>

            {/* Hours */}
            <div className="mt-7 rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
              <p className="text-sm text-white/60">Pharmacy Hours</p>

              <div className="mt-3 space-y-1 font-semibold">
                <p>Mon – Sat: 9 AM – 9 PM</p>
                <p>Sunday: 10 AM – 2 PM</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}