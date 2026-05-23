"use client";

import { motion } from "framer-motion";
import { FaCheckCircle, FaPhoneAlt } from "react-icons/fa";

export default function Doctor() {
  return (
    <section id="doctor" className="py-24 bg-white">
      <div className="container-custom grid lg:grid-cols-2 gap-20 items-center">
        {/* IMAGE / CARD */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="bg-[#e8f5ee]  rounded-[36px] p-10 text-white shadow-2xl">
            <div className="w-44 h-44 rounded-full bg-white/10 border-4 border-white/20 flex items-center justify-center text-7xl font-heading font-bold mx-auto">
              GS
            </div>

            <div className="text-center mt-8">
              <h3 className="font-heading text-4xl font-bold">
                Dr. Gajendra Sahu
              </h3>

              <p className="mt-3 text-xl text-white/80">
                BAMS · MBBS · MD
              </p>

              <div className="mt-6 inline-block bg-white/10 px-6 py-3 rounded-full text-sm">
                General & Family Physician
              </div>
            </div>
          </div>
        </motion.div>

        {/* CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-block bg-[#e8f5ee] text-[#1a6b4a] px-5 py-2 rounded-full font-semibold text-sm">
            Meet The Doctor
          </div>

          <h2 className="mt-6 font-heading text-5xl font-bold text-[#124733]">
            Experienced Family Healthcare Specialist
          </h2>

          <p className="mt-7 text-lg text-gray-600 leading-8">
            Dr. Gajendra Sahu is a highly experienced physician with expertise
            in general medicine, chronic disease treatment, family healthcare,
            and integrative medical approaches.
          </p>

          <div className="mt-10 space-y-5">
            {[
              "14+ years of medical experience",
              "Specialized in family healthcare",
              "Expert in chronic disease management",
              "Modern and holistic treatment approach",
              "Home visit consultation available",
            ].map((item) => (
              <div key={item} className="flex items-start gap-4">
                <FaCheckCircle className="text-[#1a6b4a] mt-1 text-xl" />

                <p className="text-gray-700 text-lg">{item}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-5 mt-12">
            <a
              href="#contact"
              className="bg-[#1a6b4a] hover:bg-[#124733] text-white px-8 py-4 rounded-2xl font-semibold transition"
            >
              Book Appointment
            </a>

            <a
              href="tel:+917999999999"
              className="border-2 border-[#1a6b4a] text-[#1a6b4a] hover:bg-[#1a6b4a] hover:text-white px-8 py-4 rounded-2xl font-semibold transition flex items-center gap-3"
            >
              <FaPhoneAlt />
              Call Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}