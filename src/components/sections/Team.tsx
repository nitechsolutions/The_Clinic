"use client";

import { motion } from "framer-motion";
import { FaUserMd, FaUserNurse, FaClipboardCheck } from "react-icons/fa";
import doctor1 from "@/assets/doc14.png";
import Image from "next/image";

export const team = [
  {
    name: "Dr. Gajendra Sahu",
    qualification: "BAMS · MBBS · MD",
    designation: "Chief Physician",
    desc: "Expert in family healthcare and chronic disease management.",
    image: doctor1,
  },
  {
    name: "Dr. Priya Sharma",
    qualification: "MBBS · DGO",
    designation: "Gynecologist",
    desc: "Specialized in women healthcare and preventive treatment.",
    image: doctor1,
  },
  {
    name: "Dr. Rahul Verma",
    qualification: "MBBS · MD",
    designation: "General Physician",
    desc: "Experienced in diagnostics, emergency and internal medicine.",
    image: doctor1,
  },
];

export default function Team() {
  return (
    <section id="team" className="py-12 bg-white ">
      <div className="container-custom">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-block bg-[#e8f5ee] text-[#1a6b4a] border border-[#1a6b4a] px-5 py-2 rounded-full text-sm font-semibold">
            Our Team
          </div>

          <h2 className="mt-6 font-heading text-4xl lg:text-5xl font-bold text-[#124733]">
            Dedicated Healthcare Professionals
          </h2>

          <p className="mt-7 text-lg text-gray-600 leading-8">
            Our experienced staff works together to provide compassionate and
            professional patient care.
          </p>
        </motion.div>
        {/* TEAM GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="
        group
        relative
        overflow-hidden
        rounded-md
        bg-white
        border border-[#1a6b4a]/10
        shadow-sm
        hover:shadow-2xl
        transition-all
        duration-500
      "
            >
              {/* TOP GRADIENT */}
              <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#e8f5ee] to-transparent" />

              {/* IMAGE */}
              <div className="relative z-10 flex justify-center ">
                <div
                  className="
            relative
            w-full
            h-[320px]
            rounded-md
            overflow-hidden
            bg-[#e8f5ee]
          "
                >
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>

              {/* CONTENT */}
              <div className="relative z-10 px-8 py-2 text-center">
                {/* NAME */}
                <h3
                  className="
            font-heading
            text-3xl
            font-bold
            text-[#124733]
            leading-tight
          "
                >
                  {member.name}
                </h3>

                {/* QUALIFICATION */}
                <p
                  className="
            mt-3
            text-[#1a6b4a]
            font-medium
            tracking-wide
            text-lg
          "
                >
                  {member.qualification}
                </p>

                {/* DESIGNATION */}
                <div className="inline-flex items-center gap-2 mt-3 px-5 py-3 rounded-full bg-[#e8f5ee] text-[#124733] text-sm font-semibold border border-[#1a6b4a]/10">
                  {member.designation}
                </div>
              </div>

              {/* HOVER GLOW */}
              <div className=" absolute -bottom-20 left-1/2 -translate-x-1/2 w-[220px] h-[220px] bg-[#1a6b4a]/10 blur-3xl opacity-0 group-hover:opacity-100 transition duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
