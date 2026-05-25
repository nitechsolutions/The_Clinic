"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaPhoneAlt, FaHeartbeat, FaClinicMedical } from "react-icons/fa";
import doc from "../../assets/doc14.png";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#e8f5ee] py-4 lg:py-2">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#1a6b4a]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10 grid lg:grid-cols-2  items-center">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 bg-white px-5 py-2 rounded-full border border-[#1a6b4a]/20 text-[#1a6b4a] font-semibold text-sm">
            <FaHeartbeat />
            Trusted Family Healthcare
          </div>

          <h1 className="mt-2 font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-[#124733] leading-tight">
            Your Health,
            <br />
            Our Priority
          </h1>

          <p className="mt-7 text-sm lg:text-lg text-gray-700 leading-8 max-w-xl">
            Expert healthcare services by Dr. Gajendra Sahu with modern
            treatment, pathology, pharmacy, and compassionate patient care — all
            under one roof.
          </p>

          <div className="flex flex-wrap gap-5 mt-5 lg:mt-10">
            <a
              href="#contact"
              className="bg-[#1a6b4a] hover:bg-[#124733] text-white px-2 py-1 lg:px-8 lg:py-4 rounded-2xl font-semibold shadow-xl transition-all duration-300"
            >
              Book Appointment
            </a>

            <a
              href="tel:+917999999999"
              className="border lg:border-2 border-[#1a6b4a] text-[#1a6b4a] hover:bg-[#1a6b4a] hover:text-white px-2 py-1 lg:px-8 lg:py-4 rounded-2xl font-semibold transition-all duration-300 flex items-center gap-3"
            >
              <FaPhoneAlt />
              Call Now
            </a>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-6 mt-10">
            <div>
              <h3 className="font-heading text-4xl font-bold text-[#1a6b4a]">
                14+
              </h3>
              <p className="text-gray-500 mt-2">Years Experience</p>
            </div>

            <div>
              <h3 className="font-heading text-4xl font-bold text-[#1a6b4a]">
                10K+
              </h3>
              <p className="text-gray-500 mt-2">Patients Treated</p>
            </div>

            <div>
              <h3 className="font-heading text-4xl font-bold text-[#1a6b4a]">
                24/7
              </h3>
              <p className="text-gray-500 mt-2">Emergency Help</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative flex justify-center items-center mt-8"
        >
          <div className="relative w-full max-w-[720px] lg:min-h-[620px] h-[520px] overflow-hidden">
            {/* GRADIENT GLOW */}
            <div className="absolute top-0 right-0 w-[420px] h-[420px] rounded-full" />

            <div className="absolute bottom-0 left-0 w-[300px] h-[300px]  rounded-full" />

            {/* BIG TYPOGRAPHY */}
            <div className="absolute top-1 right-0 z-10 leading-none">
              <h2
                className="
          text-6xl
          lg:text-[96px]
          font-black
          tracking-[-4px]
          leading-[0.9]
          bg-gradient-to-b
          from-[#124733]
          to-[#1a6b4a]/60
          bg-clip-text
          text-transparent pb-3
        "
              >
                Dr. Gajendra
              </h2>

              <h2
                className="F
          text-6xl
          lg:text-[96px]
          font-black
          tracking-[-4px]
          leading-[0.9]
          bg-gradient-to-b
          from-[#124733]
          to-[#1a6b4a]/60
          bg-clip-text
          text-transparent
        "
              >
                Sahu
              </h2>
            </div>

            {/* IMAGE */}
            <div className="absolute bottom-10 left-0 w-[460px] h-[580px] z-20">
              <Image
                src={doc}
                alt="Dr. Gajendra Sahu"
                fill
                priority
                className="
          object-contain
          object-bottom
          drop-shadow-[0_25px_60px_rgba(0,0,0,0.25)]
        "
              />
            </div>

            {/* RIGHT CONTENT */}
            <div className="absolute right-4 bottom-10 z-30 max-w-[330px]">
              {/* DEGREES */}
              <div className="inline-flex items-center gap-3 lg:px-5 lg:py-3 px-2  rounded-full bg-white/70 backdrop-blur-xl border border-[#1a6b4a]/10 shadow-lg">
                <p className="text-[#124733] lg:text-lg tracking-wide font-medium">
                  BAMS · MBBS · MD
                </p>
              </div>

              {/* SPECIALITY */}
              <div className="mt-5 inline-flex items-center gap-3 bg-gradient-to-r from-[#1a6b4a] to-[#124733] lg:px-6 lg:py-4 py-1 px-2 rounded-full text-white text-sm shadow-xl">
                <FaClinicMedical className="text-base" />
                General & Family Physician
              </div>

              {/* QUOTE CARD */}
              <div
                className="
          mt-8
          bg-white/60
          backdrop-blur-2xl
          border border-white/40
          rounded-[32px]
          lg:px-7
          lg:py-6
          shadow-[0_15px_40px_rgba(0,0,0,0.08)]
        "
              >
                <p className="text-[#124733] lg:text-[20px] italic leading-9 font-medium">
                  “Trusted healthcare with compassion, commitment and modern
                  medical care.”
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
