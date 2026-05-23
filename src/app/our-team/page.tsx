"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  FaUserMd,
  FaFlask,
  FaUserNurse,
  FaCapsules,
} from "react-icons/fa";

import doc from "@/assets/doc14.png"

const teamMembers = [
  {
    name: "Dr. Gajendra Sahu",
    role: "General Physician",
    qualification: "BAMS, MBBS, MD",
    image: doc,
    icon: FaUserMd,
    description:
      "Experienced physician providing trusted consultation and family healthcare services.",
  },
  {
    name: "Priya Sharma",
    role: "Receptionist",
    qualification: "Patient Coordination",
    image: doc,
    icon: FaUserNurse,
    description:
      "Ensures smooth appointment scheduling and patient assistance at the clinic.",
  },
  {
    name: "Rakesh Verma",
    role: "Lab Technician",
    qualification: "DMLT Certified",
    image: doc,
    icon: FaFlask,
    description:
      "Handles pathology sample collection and diagnostic testing with accuracy.",
  },
  {
    name: "Amit Sahu",
    role: "Medical Helper",
    qualification: "Patient Support Staff",
    image: doc,
    icon: FaCapsules,
    description:
      "Supports patients with medicines, injections, and healthcare assistance.",
  },
];

export default function TeamPage() {
  return (
    <main className="overflow-hidden bg-[#f8f9f7]">
      {/* HERO */}
      <section className="bg-[#0f5b45] py-12 text-white">
        <div className="container-custom text-center">
          {/* Badge */}
          <div className="inline-flex rounded-full border border-white/15 bg-white/10 px-5 py-2">
            <span className="text-sm font-semibold uppercase tracking-wide">
              Our Team
            </span>
          </div>

          {/* Heading */}
          <h1 className="mt-7 font-heading text-5xl font-bold leading-tight lg:text-6xl">
            Meet Our Healthcare Team
          </h1>

          {/* Description */}
          <p className="mx-auto mt-7 max-w-3xl text-lg leading-9 text-white/75">
            Our dedicated team works together to provide compassionate,
            reliable, and patient-focused healthcare services for every
            family visiting Satya Clinic.
          </p>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member, index) => {
              const Icon = member.icon;

              return (
                <motion.div
                  key={member.name}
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
                  <div className="relative h-[320px] overflow-hidden bg-[#e7f0eb]">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />

                    {/* Icon */}
                    <div className="absolute left-5 top-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/90 text-xl text-[#1a6b4a] shadow-lg backdrop-blur-md">
                      <Icon />
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="p-7">
                    <h2 className="text-2xl font-bold text-[#124733]">
                      {member.name}
                    </h2>

                    <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-[#1a6b4a]">
                      {member.role}
                    </p>

                    <p className="mt-3 text-sm text-gray-500">
                      {member.qualification}
                    </p>

                    <p className="mt-5 text-base leading-7 text-gray-600">
                      {member.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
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
              Caring Team, Better Healthcare
            </h2>

            <p className="mt-7 text-lg leading-9 text-white/75">
              Every member of our team is dedicated to ensuring patients
              receive comfortable, respectful, and high-quality medical
              care at Satya Clinic.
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